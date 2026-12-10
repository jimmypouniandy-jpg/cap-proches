// Cap Proches : serveur de l'espace famille (Cloudflare Worker + D1 + R2)
// Rôle : relier le téléphone du parent et ceux des proches, garder le fil de la famille,
// le check du matin, les rappels, et envoyer les notifications (Web Push).
// Aucune clé dans ce fichier : les clés d'alerte (VAPID) sont créées au premier lancement et gardées dans la base.

const json = (data, status = 200, h = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...h } });
const uid = (n = 16) => b64u(crypto.getRandomValues(new Uint8Array(n)));
const now = () => Date.now();
const CODE_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sans 0/O/1/I/L pour éviter les confusions
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => CODE_ABC[b % CODE_ABC.length]).join('');

// Traducteur : 40 phrases par minute et par adresse (protège le quota gratuit du jour)
const RATE = new Map();
function rateOk(ip) { const m = Math.floor(Date.now() / 60000), k = ip + ':' + m, n = (RATE.get(k) || 0) + 1; RATE.set(k, n); if (RATE.size > 5000) RATE.clear(); return n <= 40; }
const LNAME = { en: 'english', fr: 'french', es: 'spanish', pt: 'portuguese', de: 'german', it: 'italian', nl: 'dutch', pl: 'polish', ru: 'russian', tr: 'turkish', ar: 'arabic', zh: 'chinese', ja: 'japanese', ko: 'korean', th: 'thai', vi: 'vietnamese', hi: 'hindi', mg: 'malagasy', ta: 'tamil', uk: 'ukrainian', el: 'greek', ro: 'romanian', sv: 'swedish', id: 'indonesian', ms: 'malay', sw: 'swahili', he: 'hebrew', fa: 'persian', bn: 'bengali', ur: 'urdu', cs: 'czech', hu: 'hungarian', ht: 'haitian creole' };

// Messages urgents (mêmes mots que l'appli)
const URG = /\b(urgent|urgence|au secours|hopital|accident|tombe|tombee|malaise|pompiers|samu|appelle[- ]?moi vite|rappelle[- ]?moi vite|vite|emergency|help|asap|urgente|socorro|ajuda)\b/;

function cors(req, env) {
  const o = req.headers.get('origin') || '';
  const ok = o === env.APP_ORIGIN || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
  return ok ? { 'access-control-allow-origin': o, 'access-control-allow-headers': 'authorization, content-type',
    'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS', 'access-control-max-age': '86400', vary: 'origin' } : {};
}

// Heure locale de la famille (fuseau stocké, La Réunion par défaut)
function local(tz, t = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Indian/Reunion', year: 'numeric',
    month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(t).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hm: `${p.hour}:${p.minute}` };
}

async function auth(req, env, url) {
  const h = req.headers.get('authorization') || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7) : url.searchParams.get('t');
  if (!tok) return null;
  return env.DB.prepare('SELECT m.*, f.parent_name, f.code, f.tz, f.check_time, f.alert_time FROM members m JOIN families f ON f.id = m.family_id WHERE m.token = ?')
    .bind(tok).first();
}


// ---------- Démarrage automatique : tables et clés d'alerte créées toutes seules ----------
const SCHEMA = ["CREATE TABLE IF NOT EXISTS families ( id TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, parent_name TEXT, tz TEXT DEFAULT 'Indian/Reunion', check_time TEXT DEFAULT '08:00', alert_time TEXT DEFAULT '10:00', created INTEGER )", 'CREATE TABLE IF NOT EXISTS members ( id TEXT PRIMARY KEY, family_id TEXT NOT NULL, name TEXT, role TEXT NOT NULL, token TEXT UNIQUE NOT NULL, push TEXT, created INTEGER )',
  'CREATE TABLE IF NOT EXISTS posts ( id TEXT PRIMARY KEY, family_id TEXT NOT NULL, author_id TEXT, kind TEXT, text TEXT, media_key TEXT, media_type TEXT, created INTEGER )',
  'CREATE INDEX IF NOT EXISTS posts_fam ON posts(family_id, created)',
  'CREATE TABLE IF NOT EXISTS checks ( family_id TEXT NOT NULL, day TEXT NOT NULL, at INTEGER, alerted INTEGER DEFAULT 0, PRIMARY KEY (family_id, day) )',
  'CREATE TABLE IF NOT EXISTS reminders ( id TEXT PRIMARY KEY, family_id TEXT NOT NULL, author_id TEXT, title TEXT, at INTEGER, done_at INTEGER, notified INTEGER DEFAULT 0, repeat TEXT, created INTEGER )',
  'CREATE INDEX IF NOT EXISTS rem_fam ON reminders(family_id, at)',
  'CREATE TABLE IF NOT EXISTS config (k TEXT PRIMARY KEY, v TEXT)',
  'CREATE TABLE IF NOT EXISTS tresors ( id TEXT PRIMARY KEY, family_id TEXT NOT NULL, author_id TEXT, kind TEXT, title TEXT, to_name TEXT, open_at INTEGER, event TEXT, text TEXT, media_key TEXT, media_type TEXT, opened INTEGER DEFAULT 0, created INTEGER )'];
// Ajouts de colonnes (ignorés s'ils existent déjà)
const MIGR = ['ALTER TABLE tresors ADD COLUMN data TEXT', 'ALTER TABLE tresors ADD COLUMN parent_id TEXT', 'CREATE INDEX IF NOT EXISTS tr_fam ON tresors(family_id, created)'];
let ready = null, V = null;
function setup(env) {
  if (!ready) ready = (async () => {
    await env.DB.batch(SCHEMA.map(q => env.DB.prepare(q)));
    for (const q of MIGR) { try { await env.DB.prepare(q).run(); } catch (e) { /* colonne déjà là */ } }
    if (env.VAPID_PRIVATE && env.VAPID_PUBLIC) { V = { pub: env.VAPID_PUBLIC, priv: env.VAPID_PRIVATE }; return; }
    const row = await env.DB.prepare("SELECT v FROM config WHERE k='vapid'").first();
    if (row) { V = JSON.parse(row.v); return; }
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
    const raw = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
    const nv = { pub: b64u(raw), priv: jwk.d };
    await env.DB.prepare("INSERT OR IGNORE INTO config (k, v) VALUES ('vapid', ?)").bind(JSON.stringify(nv)).run();
    V = JSON.parse((await env.DB.prepare("SELECT v FROM config WHERE k='vapid'").first()).v);
  })().catch(e => { ready = null; throw e; });
  return ready;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), c = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: c });
    try {
      await setup(env);
      const r = await route(req, env, ctx, url);
      for (const [k, v] of Object.entries(c)) r.headers.set(k, v);
      return r;
    } catch (e) {
      return json({ error: 'erreur', detail: String(e && e.message || e) }, 500, c);
    }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(setup(env).then(() => tick(env))); }
};

async function route(req, env, ctx, url) {
  const p = url.pathname.replace(/\/+$/, ''), M = req.method;
  if (p === '/api' || p === '') return json({ ok: true, app: 'cap-proches', vapid: V && V.pub || null });

  // Traducteur : moteur gratuit Cloudflare Workers AI (m2m100). Le texte n'est ni gardé ni lié à un compte.
  if (p === '/api/translate' && M === 'POST') {
    if (!cors(req, env)['access-control-allow-origin']) return json({ error: 'origin' }, 403);
    if (!env.AI) return json({ error: 'ai' }, 503);
    if (!rateOk(req.headers.get('cf-connecting-ip') || '?')) return json({ error: 'limit' }, 429);
    const b = await req.json().catch(() => ({}));
    const text = String(b.text || '').trim().slice(0, 600), from = String(b.from || ''), to = String(b.to || '');
    if (!text || !/^[a-z]{2,3}$/.test(from) || !/^[a-z]{2,3}$/.test(to)) return json({ error: 'bad' }, 400);
    if (from === to) return json({ text });
    for (const [s, t] of [[from, to], [LNAME[from], LNAME[to]]]) {
      if (!s || !t) continue;
      try { const r = await env.AI.run('@cf/meta/m2m100-1.2b', { text, source_lang: s, target_lang: t }); if (r && r.translated_text) return json({ text: r.translated_text }); } catch (e) {}
    }
    return json({ error: 'busy' }, 503);
  }

  // Le parent crée l'espace famille
  if (p === '/api/family' && M === 'POST') {
    const b = await req.json().catch(() => ({}));
    const fid = uid(), mid = uid(), token = uid(24);
    let code = newCode();
    for (let i = 0; i < 5 && await env.DB.prepare('SELECT 1 FROM families WHERE code=?').bind(code).first(); i++) code = newCode();
    const name = String(b.parentName || 'Maman').slice(0, 40);
    await env.DB.batch([
      env.DB.prepare('INSERT INTO families (id, code, parent_name, tz, created) VALUES (?,?,?,?,?)').bind(fid, code, name, String(b.tz || 'Indian/Reunion').slice(0, 50), now()),
      env.DB.prepare('INSERT INTO members (id, family_id, name, role, token, created) VALUES (?,?,?,?,?,?)').bind(mid, fid, name, 'parent', token, now())
    ]);
    return json({ token, code, role: 'parent', memberId: mid });
  }

  // Un proche rejoint avec le code
  if (p === '/api/join' && M === 'POST') {
    const b = await req.json().catch(() => ({}));
    const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const f = code.length === 8 && await env.DB.prepare('SELECT * FROM families WHERE code=?').bind(code).first();
    if (!f) return json({ error: 'code' }, 404);
    const mid = uid(), token = uid(24), name = String(b.name || 'Proche').slice(0, 40);
    await env.DB.prepare('INSERT INTO members (id, family_id, name, role, token, created) VALUES (?,?,?,?,?,?)').bind(mid, f.id, name, 'proche', token, now()).run();
    await notify(env, f.id, `${name} a rejoint la famille`, 'Ses nouvelles arriveront sur votre écran.', { role: 'parent' });
    return json({ token, role: 'proche', parentName: f.parent_name, memberId: mid });
  }

  const me = await auth(req, env, url);
  if (!me) return json({ error: 'auth' }, 401);
  const fam = me.family_id;

  if (p === '/api/me' && M === 'GET') {
    const members = (await env.DB.prepare('SELECT id, name, role, (push IS NOT NULL) AS notif FROM members WHERE family_id=? ORDER BY created').bind(fam).all()).results;
    const today = local(me.tz).day;
    const check = await env.DB.prepare('SELECT at FROM checks WHERE family_id=? AND day=?').bind(fam, today).first();
    return json({ me: { id: me.id, name: me.name, role: me.role }, family: { parentName: me.parent_name, code: me.role === 'parent' ? me.code : me.code,
      tz: me.tz, checkTime: me.check_time, alertTime: me.alert_time }, members, today: { day: today, checkAt: check && check.at || null }, vapid: V && V.pub || null });
  }

  if (p === '/api/settings' && M === 'PUT') {
    const b = await req.json().catch(() => ({}));
    const hm = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v || '') ? v : null;
    let tz = null;
    try { if (b.tz) { new Intl.DateTimeFormat('fr', { timeZone: b.tz }); tz = String(b.tz).slice(0, 60); } } catch (e) {}
    await env.DB.prepare('UPDATE families SET check_time=COALESCE(?,check_time), alert_time=COALESCE(?,alert_time), parent_name=COALESCE(?,parent_name), tz=COALESCE(?,tz) WHERE id=?')
      .bind(hm(b.checkTime), hm(b.alertTime), b.parentName ? String(b.parentName).slice(0, 40) : null, tz, fam).run();
    return json({ ok: true });
  }

  // Droit à l'effacement (RGPD) : le parent supprime tout l'espace famille, un proche peut quitter la famille
  if (p === '/api/family' && M === 'DELETE') {
    if (me.role !== 'parent') return json({ error: 'interdit' }, 403);
    await env.DB.batch(['posts', 'checks', 'reminders', 'tresors', 'members'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE family_id=?`).bind(fam))
      .concat([env.DB.prepare('DELETE FROM families WHERE id=?').bind(fam),
        env.DB.prepare('INSERT OR REPLACE INTO config (k, v) VALUES (?, ?)').bind('purge:' + fam, String(now()))]));
    ctx.waitUntil(purgeMedia(env, fam));
    return json({ ok: true });
  }
  if (p === '/api/me' && M === 'DELETE') {
    if (me.role === 'parent') return json({ error: 'parent' }, 400);
    const mine = (await env.DB.prepare('SELECT media_key FROM posts WHERE author_id=? AND family_id=?').bind(me.id, fam).all()).results;
    for (const x of mine) if (x.media_key) await (env.MEDIA || env.KV).delete(x.media_key);
    ctx.waitUntil(purgeMedia(env, `${fam}/bk/${me.id}`));
    await env.DB.batch([env.DB.prepare('DELETE FROM posts WHERE author_id=? AND family_id=?').bind(me.id, fam),
      env.DB.prepare('DELETE FROM members WHERE id=?').bind(me.id)]);
    return json({ ok: true });
  }

  if (p === '/api/name' && M === 'PUT') {
    const b = await req.json().catch(() => ({}));
    await env.DB.prepare('UPDATE members SET name=? WHERE id=?').bind(String(b.name || me.name).slice(0, 40), me.id).run();
    return json({ ok: true });
  }

  if (p === '/api/push' && M === 'POST') {
    const b = await req.json().catch(() => ({}));
    if (!b || !b.endpoint || !b.keys || !b.keys.p256dh || !b.keys.auth) return json({ error: 'abonnement' }, 400);
    await env.DB.prepare('UPDATE members SET push=? WHERE id=?').bind(JSON.stringify({ endpoint: b.endpoint, keys: b.keys }), me.id).run();
    return json({ ok: true });
  }

  // Fil de la famille
  if (p === '/api/feed' && M === 'GET') {
    const lim = Math.min(60, +url.searchParams.get('limit') || 30);
    const rows = (await env.DB.prepare('SELECT p.id, p.kind, p.text, p.media_type, p.created, p.author_id, m.name AS author FROM posts p LEFT JOIN members m ON m.id=p.author_id WHERE p.family_id=? ORDER BY p.created DESC LIMIT ?').bind(fam, lim).all()).results;
    return json({ posts: rows.map(r => ({ ...r, media: r.media_type ? `/api/media/${r.id}` : null, mine: r.author_id === me.id })) });
  }

  if (p === '/api/posts' && M === 'POST') {
    const fd = await req.formData();
    const text = String(fd.get('text') || '').slice(0, 2000), file = fd.get('file');
    const id = uid();
    let mtype = null, kind = 'texte';
    if (file && typeof file === 'object' && file.size) {
      if (file.size > (env.MEDIA ? 80e6 : 25e6)) return json({ error: 'trop gros' }, 413);
      mtype = file.type || 'application/octet-stream';
      kind = mtype.startsWith('video') ? 'video' : mtype.startsWith('audio') ? 'voix' : mtype === 'text/html' ? 'livre' : 'photo';
      if (env.MEDIA) await env.MEDIA.put(`${fam}/${id}`, file.stream(), { httpMetadata: { contentType: mtype } });
      else await env.KV.put(`${fam}/${id}`, await file.arrayBuffer(), { metadata: { type: mtype } }); // KV gratuit, sans carte : 25 Mo max
    }
    if (!text && !mtype) return json({ error: 'vide' }, 400);
    const urgent = fd.get('urgent') === '1' || URG.test(text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
    if (urgent && kind === 'texte') kind = 'urgent';
    await env.DB.prepare('INSERT INTO posts (id, family_id, author_id, kind, text, media_key, media_type, created) VALUES (?,?,?,?,?,?,?,?)')
      .bind(id, fam, me.id, kind, text, mtype ? `${fam}/${id}` : null, mtype, now()).run();
    const what = kind === 'photo' ? 'une photo' : kind === 'video' ? 'une vidéo' : kind === 'voix' ? 'un message vocal' : kind === 'livre' ? 'un livre' : 'un message';
    if (urgent) ctx.waitUntil(notify(env, fam, `🚨 Urgent : ${me.name}`, text || 'Ouvrez Cap Proches tout de suite.', { except: me.id, tag: 'urgent-' + id, urgent: true }));
    else ctx.waitUntil(notify(env, fam, `${me.name} vous envoie ${what}`, text || 'Ouvrez Cap Proches pour la voir.', { except: me.id, tag: 'post' }));
    return json({ ok: true, id });
  }

  let m;
  if ((m = p.match(/^\/api\/posts\/([\w-]+)$/)) && M === 'DELETE') {
    const post = await env.DB.prepare('SELECT * FROM posts WHERE id=? AND family_id=?').bind(m[1], fam).first();
    if (!post) return json({ error: 'introuvable' }, 404);
    if (post.author_id !== me.id && me.role !== 'parent') return json({ error: 'interdit' }, 403);
    if (post.media_key) await (env.MEDIA || env.KV).delete(post.media_key);
    await env.DB.prepare('DELETE FROM posts WHERE id=?').bind(m[1]).run();
    return json({ ok: true });
  }

  if ((m = p.match(/^\/api\/media\/([\w-]+)$/)) && M === 'GET') {
    const post = await env.DB.prepare('SELECT media_key FROM posts WHERE id=? AND family_id=?').bind(m[1], fam).first();
    if (!post || !post.media_key) return new Response('introuvable', { status: 404 });
    return sendMedia(env, post.media_key, req);
  }

  // Sauvegarde automatique : le téléphone envoie ses données DÉJÀ CHIFFRÉES (clé gardée sur le téléphone et dans le code de secours).
  // Le serveur ne peut pas les lire. Rangées sous famille/bk/membre/ : effacées avec la famille (purgeMedia) ou quand le membre part.
  const bkStore = env.MEDIA || env.KV, bkPre = `${fam}/bk/${me.id}/`;
  if (p === '/api/backup' && M === 'GET') {
    const items = []; let cursor;
    do {
      const r = await bkStore.list({ prefix: bkPre, limit: 1000, cursor });
      if (env.MEDIA) { for (const o of r.objects) items.push({ name: o.key.slice(bkPre.length), size: o.size, t: +(o.customMetadata && o.customMetadata.t || 0) }); cursor = r.truncated ? r.cursor : null; }
      else { for (const k of r.keys) items.push({ name: k.name.slice(bkPre.length), size: (k.metadata && k.metadata.n) || 0, t: (k.metadata && k.metadata.t) || 0 }); cursor = r.list_complete ? null : r.cursor; }
    } while (cursor);
    return json({ items });
  }
  if ((m = p.match(/^\/api\/backup\/([\w.-]{1,120})$/))) {
    const key = bkPre + m[1];
    if (M === 'PUT') {
      const buf = await req.arrayBuffer();
      if (!buf.byteLength) return json({ error: 'vide' }, 400);
      if (buf.byteLength > (env.MEDIA ? 80e6 : 25e6)) return json({ error: 'trop gros' }, 413);
      if (env.MEDIA) await env.MEDIA.put(key, buf, { httpMetadata: { contentType: 'application/octet-stream' }, customMetadata: { t: String(now()) } });
      else await env.KV.put(key, buf, { metadata: { type: 'application/octet-stream', n: buf.byteLength, t: now() } });
      return json({ ok: true });
    }
    if (M === 'GET') return sendMedia(env, key, req);
    if (M === 'DELETE') { await bkStore.delete(key); return json({ ok: true }); }
  }

  // Trésors de la famille, tous rangés au même endroit :
  // capsule (message du futur), histoire (voix du soir), lieu (carte de vie), objet (boîte à objets),
  // savoir (transmissions), dimanche (rituel du dimanche), volonte (coffre des volontés), piece (photo, voix ou texte ajouté à un lieu ou un objet)
  const KINDS = ['capsule', 'histoire', 'lieu', 'objet', 'savoir', 'dimanche', 'volonte', 'piece', 'mot', 'portrait', 'chanson', 'mois', 'lettre'];
  const dataOf = t => { try { return JSON.parse(t.data || '{}') || {}; } catch (e) { return {}; } };
  const isLocked = (t) => (t.kind === 'capsule' && !t.opened && !(t.open_at && t.open_at <= now())) || (t.kind === 'volonte' && !t.opened && !!dataOf(t).sealed);
  const getTr = id => env.DB.prepare('SELECT * FROM tresors WHERE id=? AND family_id=?').bind(id, fam).first();
  const putFile = async (file, key) => {
    if (env.MEDIA) await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: file.type || 'application/octet-stream' } });
    else await env.KV.put(key, await file.arrayBuffer(), { metadata: { type: file.type || 'application/octet-stream' } }); // KV gratuit : 25 Mo max
  };
  if (p === '/api/tresors' && M === 'GET') {
    const kind = url.searchParams.get('kind');
    const rows = (await env.DB.prepare('SELECT t.*, m.name AS author FROM tresors t LEFT JOIN members m ON m.id=t.author_id WHERE t.family_id=? ORDER BY t.created DESC').bind(fam).all()).results;
    const byId = Object.fromEntries(rows.map(t => [t.id, t]));
    const out = [];
    for (const t of rows) {
      const par = t.parent_id && byId[t.parent_id];
      if (kind && t.kind !== kind && !(par && par.kind === kind)) continue;
      const mine = t.author_id === me.id, locked = isLocked(t) || !!(par && isLocked(par) && par.author_id !== me.id), hide = locked && !mine;
      const d = dataOf(t); const keys = Array.isArray(d.keys) ? d.keys : []; delete d.keys;
      out.push({ id: t.id, kind: t.kind, parent: t.parent_id || null, title: t.title, to: t.to_name, openAt: t.open_at, event: t.event, author: t.author, authorId: t.author_id, created: t.created, mine, locked,
        data: d, keys: keys.length, askedByMe: keys.includes(me.id), text: hide ? null : t.text, media: hide || !t.media_type ? null : `/api/tresor-media/${t.id}`, media_type: hide ? null : t.media_type });
    }
    return json({ tresors: out });
  }
  if (p === '/api/tresors' && M === 'POST') {
    const fd = await req.formData();
    const kind = KINDS.includes(fd.get('kind')) ? fd.get('kind') : 'capsule', id = uid(), file = fd.get('file');
    const title = String(fd.get('title') || '').trim().slice(0, 120), text = String(fd.get('text') || '').slice(0, 8000);
    const to = String(fd.get('to') || '').slice(0, 60), event = String(fd.get('event') || '').slice(0, 120), openAt = +fd.get('openAt') || null;
    let data = null; try { const d = JSON.parse(String(fd.get('data') || 'null')); if (d && typeof d === 'object') { delete d.keys; data = JSON.stringify(d).slice(0, 4000); } } catch (e) {}
    let parent = null;
    if (kind === 'piece') { parent = await getTr(String(fd.get('parent') || '')); if (!parent || parent.kind === 'piece') return json({ error: 'parent' }, 400); }
    let mtype = null, key = null;
    if (file && typeof file === 'object' && file.size) {
      if (file.size > (env.MEDIA ? 80e6 : 25e6)) return json({ error: 'trop gros' }, 413);
      mtype = file.type || 'application/octet-stream'; key = `${fam}/t-${id}`;
      await putFile(file, key);
    }
    const needBody = ['capsule', 'histoire', 'savoir', 'dimanche', 'volonte', 'piece', 'portrait', 'chanson', 'lettre'].includes(kind);
    if ((kind !== 'piece' && kind !== 'dimanche' && !title) || (needBody && !text && !mtype)) return json({ error: 'vide' }, 400);
    await env.DB.prepare('INSERT INTO tresors (id, family_id, author_id, kind, title, to_name, open_at, event, text, media_key, media_type, opened, created, data, parent_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,0,?,?,?)')
      .bind(id, fam, me.id, kind, title, to, openAt, event, text, key, mtype, now(), data, parent ? parent.id : null).run();
    const N = {
      histoire: [`🌙 Nouvelle histoire de ${me.name}`, title],
      capsule: [`📬 ${me.name} a scellé un message du futur`, to ? `Pour ${to}` : 'Il s\'ouvrira le moment venu.'],
      lieu: [`🗺️ ${me.name} a ajouté un lieu à la carte de vie`, title],
      objet: [`🎁 ${me.name} a raconté un objet`, title + (to ? ` · pour ${to}` : '')],
      savoir: [`🤲 Nouvelle transmission de ${me.name}`, title],
      dimanche: [`☀️ La semaine de ${me.name}`, text || 'Sa photo du dimanche est arrivée.'],
      volonte: [`🗝️ ${me.name} a rangé quelque chose dans son coffre`, 'Il sera ouvert le moment venu, en douceur.'],
      mot: [`🗣️ Nouveau mot de la famille`, title + (text ? ' : ' + text : '')],
      portrait: [`❓ ${me.name} a ajouté une photo au jeu « Qui est-ce ? »`, 'À vous de deviner !'],
      chanson: [`🎵 ${me.name} a ajouté une chanson de la famille`, title],
      mois: [`⭐ Le portrait du mois : ${title}`, 'Laissez-lui un mot, une voix ou une photo.'],
      lettre: [`💌 ${me.name} a mis une lettre dans la boîte`, to ? `Pour ${to}` : 'Venez la voir !'],
      piece: parent ? (parent.kind === 'lettre' ? [`💌 ${me.name} a répondu à une lettre`, 'Venez écouter !'] : parent.kind === 'chanson' ? [`🎵 ${me.name} a chanté « ${parent.title} »`, 'Une voix de plus dans le chœur'] : parent.kind === 'mois' ? [`⭐ ${me.name} a laissé un mot pour ${parent.title}`, 'Le portrait du mois'] : [`✨ ${me.name} a ajouté un souvenir`, parent.title]) : null };
    if (N[kind]) ctx.waitUntil(notify(env, fam, N[kind][0], N[kind][1], { except: me.id, tag: kind }));
    return json({ ok: true, id });
  }
  if ((m = p.match(/^\/api\/tresors\/([\w-]+)$/)) && M === 'PATCH') {
    const t = await getTr(m[1]);
    if (!t) return json({ error: 'introuvable' }, 404);
    if (t.author_id !== me.id && me.role !== 'parent') return json({ error: 'interdit' }, 403);
    const b = await req.json().catch(() => ({}));
    let data = t.data;
    if (b.data && typeof b.data === 'object') { const keep = dataOf(t).keys; const d = { ...b.data }; if (keep) d.keys = keep; data = JSON.stringify(d).slice(0, 4000); }
    await env.DB.prepare('UPDATE tresors SET title=?, text=?, to_name=?, data=? WHERE id=?').bind(
      b.title != null ? String(b.title).trim().slice(0, 120) || t.title : t.title, b.text != null ? String(b.text).slice(0, 8000) : t.text,
      b.to != null ? String(b.to).slice(0, 60) : t.to_name, data, t.id).run();
    return json({ ok: true });
  }
  if ((m = p.match(/^\/api\/tresors\/([\w-]+)\/open$/)) && M === 'POST') {
    const t = await getTr(m[1]);
    if (!t) return json({ error: 'introuvable' }, 404);
    if (t.kind === 'volonte') { // coffre : s'ouvre si l'auteur le décide, ou quand deux proches différents le demandent
      if (t.opened) return json({ ok: true, opened: true });
      if (t.author_id === me.id) { await env.DB.prepare('UPDATE tresors SET opened=1 WHERE id=?').bind(t.id).run(); return json({ ok: true, opened: true }); }
      const d = dataOf(t); const keys = Array.isArray(d.keys) ? d.keys : [];
      if (!keys.includes(me.id)) keys.push(me.id);
      d.keys = keys; const open = keys.length >= 2;
      await env.DB.prepare('UPDATE tresors SET data=?, opened=? WHERE id=?').bind(JSON.stringify(d), open ? 1 : 0, t.id).run();
      if (open) ctx.waitUntil(notify(env, fam, '🗝️ Le coffre est ouvert', t.title, { tag: 'coffre-' + t.id }));
      else ctx.waitUntil(notify(env, fam, `🗝️ ${me.name} demande à ouvrir « ${t.title} »`, 'Il faut l\'accord d\'un deuxième proche. L\'auteur est prévenu aussi.', { except: me.id, tag: 'coffre-' + t.id }));
      return json({ ok: true, opened: open, keys: keys.length });
    }
    if (t.open_at && t.open_at > now()) return json({ error: 'pas encore' }, 403);
    await env.DB.prepare('UPDATE tresors SET opened=1 WHERE id=?').bind(t.id).run();
    ctx.waitUntil(notify(env, fam, `📬 Un message du futur est ouvert`, `${t.title}${t.to_name ? ' · pour ' + t.to_name : ''}`, { tag: 'capsule-' + t.id }));
    return json({ ok: true });
  }
  if ((m = p.match(/^\/api\/tresors\/([\w-]+)$/)) && M === 'DELETE') {
    const t = await getTr(m[1]);
    if (!t) return json({ error: 'introuvable' }, 404);
    if (t.author_id !== me.id && me.role !== 'parent') return json({ error: 'interdit' }, 403);
    const kids = (await env.DB.prepare('SELECT id, media_key FROM tresors WHERE parent_id=? AND family_id=?').bind(t.id, fam).all()).results;
    for (const x of [t, ...kids]) if (x.media_key) await (env.MEDIA || env.KV).delete(x.media_key);
    await env.DB.batch([env.DB.prepare('DELETE FROM tresors WHERE parent_id=? AND family_id=?').bind(t.id, fam), env.DB.prepare('DELETE FROM tresors WHERE id=?').bind(t.id)]);
    return json({ ok: true });
  }
  if ((m = p.match(/^\/api\/tresor-media\/([\w-]+)$/)) && M === 'GET') {
    const t = await getTr(m[1]);
    if (!t || !t.media_key) return new Response('introuvable', { status: 404 });
    const par = t.parent_id && await getTr(t.parent_id);
    if ((isLocked(t) && t.author_id !== me.id) || (par && isLocked(par) && par.author_id !== me.id)) return new Response('pas encore', { status: 403 });
    return sendMedia(env, t.media_key, req);
  }

  // Ce jour-là : ce que la famille a partagé le même jour, les années passées
  if (p === '/api/cejour' && M === 'GET') {
    const md = /^\d\d-\d\d$/.test(url.searchParams.get('md') || '') ? url.searchParams.get('md') : local(me.tz).day.slice(5);
    const yr = local(me.tz).day.slice(0, 4);
    const q = (tbl, extra) => env.DB.prepare(`SELECT x.*, m.name AS author FROM ${tbl} x LEFT JOIN members m ON m.id=x.author_id WHERE x.family_id=? AND strftime('%m-%d', x.created/1000, 'unixepoch') = ? AND strftime('%Y', x.created/1000, 'unixepoch') < ? ${extra} ORDER BY x.created DESC LIMIT 30`).bind(fam, md, yr).all();
    const posts = (await q('posts', '')).results.map(r => ({ id: r.id, kind: r.kind, text: r.text, author: r.author, created: r.created, media_type: r.media_type, media: r.media_type ? `/api/media/${r.id}` : null }));
    const tr = (await q('tresors', "AND x.kind IN ('lieu','objet','savoir','dimanche','histoire','piece')")).results.map(t => ({ id: t.id, kind: t.kind, parent: t.parent_id, title: t.title, text: t.text, author: t.author, created: t.created, media_type: t.media_type, media: t.media_type ? `/api/tresor-media/${t.id}` : null }));
    return json({ md, posts, tresors: tr });
  }


  // Check du matin
  if (p === '/api/check' && M === 'POST') {
    if (me.role !== 'parent') return json({ error: 'parent seulement' }, 403);
    const t = local(me.tz), at = now();
    const already = await env.DB.prepare('SELECT at FROM checks WHERE family_id=? AND day=?').bind(fam, t.day).first();
    if (already && already.at) return json({ ok: true, at: already.at, already: true });
    await env.DB.prepare('INSERT INTO checks (family_id, day, at) VALUES (?,?,?) ON CONFLICT(family_id, day) DO UPDATE SET at=excluded.at').bind(fam, t.day, at).run();
    ctx.waitUntil(notify(env, fam, `✅ ${me.parent_name} va bien`, `Check du matin fait à ${t.hm.replace(':', ' h ')}.`, { role: 'proche', tag: 'check' }));
    return json({ ok: true, at });
  }
  if (p === '/api/checks' && M === 'GET') {
    const rows = (await env.DB.prepare('SELECT day, at FROM checks WHERE family_id=? ORDER BY day DESC LIMIT 14').bind(fam).all()).results;
    return json({ checks: rows, today: local(me.tz).day });
  }

  // Rappels envoyés par les proches
  if (p === '/api/reminders' && M === 'GET') {
    const rows = (await env.DB.prepare('SELECT r.*, m.name AS author FROM reminders r LEFT JOIN members m ON m.id=r.author_id WHERE r.family_id=? AND (r.done_at IS NULL OR r.done_at > ?) ORDER BY r.at LIMIT 100')
      .bind(fam, now() - 7 * 864e5).all()).results;
    return json({ reminders: rows });
  }
  if (p === '/api/reminders' && M === 'POST') {
    const b = await req.json().catch(() => ({}));
    const title = String(b.title || '').trim().slice(0, 200), at = +b.at;
    if (!title || !at) return json({ error: 'titre et heure' }, 400);
    const id = uid();
    const repeat = b.repeat === 'day' ? 'day' : null;
    await env.DB.prepare('INSERT INTO reminders (id, family_id, author_id, title, at, repeat, created) VALUES (?,?,?,?,?,?,?)').bind(id, fam, me.id, title, at, repeat, now()).run();
    return json({ ok: true, id });
  }
  if ((m = p.match(/^\/api\/reminders\/([\w-]+)\/done$/)) && M === 'POST') {
    const r = await env.DB.prepare('SELECT * FROM reminders WHERE id=? AND family_id=?').bind(m[1], fam).first();
    if (!r) return json({ error: 'introuvable' }, 404);
    await env.DB.prepare('UPDATE reminders SET done_at=? WHERE id=?').bind(now(), r.id).run();
    if (r.repeat === 'day') { // rappel de tous les jours : on prépare le suivant
      let next = r.at + 864e5; while (next < now()) next += 864e5;
      await env.DB.prepare('INSERT INTO reminders (id, family_id, author_id, title, at, repeat, created) VALUES (?,?,?,?,?,?,?)').bind(uid(), fam, r.author_id, r.title, next, 'day', now()).run();
    }
    ctx.waitUntil(notify(env, fam, `✅ ${me.parent_name} a fait : ${r.title}`, '', { only: r.author_id, tag: 'done' }));
    return json({ ok: true });
  }
  if ((m = p.match(/^\/api\/reminders\/([\w-]+)$/)) && M === 'DELETE') {
    await env.DB.prepare('DELETE FROM reminders WHERE id=? AND family_id=?').bind(m[1], fam).run();
    return json({ ok: true });
  }

  return json({ error: 'route' }, 404);
}

// Toutes les 10 minutes : question du matin, alerte aux proches, rappels à l'heure
async function tick(env) {
  const purges = (await env.DB.prepare("SELECT k FROM config WHERE k LIKE 'purge:%' LIMIT 2").all()).results;
  for (const x of purges) await purgeMedia(env, x.k.slice(6)).catch(() => {});
  const fams = (await env.DB.prepare('SELECT * FROM families').all()).results;
  for (const f of fams) {
    const t = local(f.tz);
    const c = await env.DB.prepare('SELECT * FROM checks WHERE family_id=? AND day=?').bind(f.id, t.day).first();
    const done = c && c.at;
    if (!done && t.hm >= f.check_time && t.hm < f.alert_time && !(c && c.alerted >= 1)) {
      await env.DB.prepare('INSERT INTO checks (family_id, day, alerted) VALUES (?,?,1) ON CONFLICT(family_id, day) DO UPDATE SET alerted=1').bind(f.id, t.day).run();
      await notify(env, f.id, `Bonjour ${f.parent_name} !`, 'Tout va bien ? Touchez pour le dire à la famille.', { role: 'parent', tag: 'check', urgent: true });
    }
    if (!done && t.hm >= f.alert_time && !(c && c.alerted >= 2)) {
      await env.DB.prepare('INSERT INTO checks (family_id, day, alerted) VALUES (?,?,2) ON CONFLICT(family_id, day) DO UPDATE SET alerted=2').bind(f.id, t.day).run();
      await notify(env, f.id, `Pas encore de nouvelles de ${f.parent_name}`, `Le check du matin n'a pas été fait. Un petit appel ?`, { role: 'proche', tag: 'alerte', urgent: true });
    }
  }
  // Rituel du dimanche : 10 h, on invite chacun à envoyer la photo de sa semaine ; 18 h, le film est prêt
  for (const f of fams) {
    const t = local(f.tz);
    if (new Date(t.day + 'T12:00:00Z').getUTCDay() !== 0) continue;
    for (const [hm, tag, title, body, need] of [['10:00', 'am', '☀️ Rituel du dimanche', 'Envoyez la photo de votre semaine à la famille.', 0], ['18:00', 'pm', '🎬 Le film de la semaine est prêt', 'Les photos du dimanche de toute la famille, en petit film.', 2]]) {
      if (t.hm < hm || t.hm >= (tag === 'am' ? '13:00' : '21:00')) continue;
      const k = `dim-${f.id}-${t.day}-${tag}`;
      if (await env.DB.prepare('SELECT 1 FROM config WHERE k=?').bind(k).first()) continue;
      await env.DB.prepare('INSERT OR IGNORE INTO config (k, v) VALUES (?, ?)').bind(k, '1').run();
      if (need) { const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM tresors WHERE family_id=? AND kind='dimanche' AND created > ?").bind(f.id, now() - 7 * 864e5).first(); if (!n || n.n < need) continue; }
      await notify(env, f.id, title, body, { tag: 'dimanche' });
    }
  }
  const caps = (await env.DB.prepare('SELECT * FROM tresors WHERE kind=\'capsule\' AND opened=0 AND open_at IS NOT NULL AND open_at <= ?').bind(now()).all()).results;
  for (const t of caps) {
    await env.DB.prepare('UPDATE tresors SET opened=1 WHERE id=?').bind(t.id).run();
    await notify(env, t.family_id, `📬 Un message du futur s'ouvre aujourd'hui`, `${t.title}${t.to_name ? ' · pour ' + t.to_name : ''}`, { tag: 'capsule-' + t.id, urgent: true });
  }
  const due = (await env.DB.prepare('SELECT * FROM reminders WHERE notified=0 AND done_at IS NULL AND at <= ?').bind(now() + 60e3).all()).results;
  for (const r of due) {
    await env.DB.prepare('UPDATE reminders SET notified=1 WHERE id=?').bind(r.id).run();
    await notify(env, r.family_id, `⏰ ${r.title}`, 'Touchez « C\'est fait » quand c\'est fait.', { role: 'parent', tag: 'rappel-' + r.id, urgent: true });
  }
}

// Efface les photos, voix et vidéos d'une famille supprimée (par lots ; le cron reprend s'il en reste)
async function purgeMedia(env, fam) {
  const store = env.MEDIA || env.KV; let n = 0, cursor;
  do {
    const r = await store.list({ prefix: fam + '/', limit: 200, cursor });
    const keys = env.MEDIA ? r.objects.map(o => o.key) : r.keys.map(k => k.name);
    for (const k of keys) { await store.delete(k); n++; }
    cursor = env.MEDIA ? (r.truncated ? r.cursor : null) : (r.list_complete ? null : r.cursor);
  } while (cursor && n < 600);
  if (!cursor) await env.DB.prepare('DELETE FROM config WHERE k=?').bind('purge:' + fam).run();
}

async function sendMedia(env, key, req) {
    const range = req.headers.get('range');
    if (!env.MEDIA) { // stockage KV
      const { value, metadata } = await env.KV.getWithMetadata(key, 'arrayBuffer');
      if (!value) return new Response('introuvable', { status: 404 });
      const h = new Headers({ 'content-type': (metadata && metadata.type) || 'application/octet-stream', 'cache-control': 'private, max-age=31536000, immutable', 'accept-ranges': 'bytes' });
      const size = value.byteLength, mr = range && range.match(/bytes=(\d*)-(\d*)/);
      if (mr) {
        let a = mr[1] === '' ? size - +mr[2] : +mr[1], b = mr[1] !== '' && mr[2] !== '' ? +mr[2] : size - 1;
        a = Math.max(0, a); b = Math.min(size - 1, b);
        h.set('content-range', `bytes ${a}-${b}/${size}`); h.set('content-length', String(b - a + 1));
        return new Response(value.slice(a, b + 1), { status: 206, headers: h });
      }
      h.set('content-length', String(size));
      if (/html/.test(h.get('content-type') || '')) h.set('content-security-policy', "sandbox; default-src 'none'; img-src data:; media-src data:; style-src 'unsafe-inline'");
      return new Response(value, { headers: h });
    }
    const obj = await env.MEDIA.get(key, range ? { range: req.headers } : {});
    if (!obj) return new Response('introuvable', { status: 404 });
    const h = new Headers({ 'cache-control': 'private, max-age=31536000, immutable', 'accept-ranges': 'bytes' });
    obj.writeHttpMetadata(h);
    if (/html/.test(h.get('content-type') || '')) h.set('content-security-policy', "sandbox; default-src 'none'; img-src data:; media-src data:; style-src 'unsafe-inline'");
    if (range && obj.range) {
      const s = obj.range.offset || 0, l = obj.range.length ?? (obj.size - s);
      h.set('content-range', `bytes ${s}-${s + l - 1}/${obj.size}`); h.set('content-length', String(l));
      return new Response(obj.body, { status: 206, headers: h });
    }
    return new Response(obj.body, { headers: h });
}

// ---------- Notifications Web Push (RFC 8291 + VAPID RFC 8292), sans librairie ----------
async function notify(env, fam, title, body, opt = {}) {
  if (!V) return;
  let q = 'SELECT id, push FROM members WHERE family_id=? AND push IS NOT NULL', args = [fam];
  if (opt.role) { q += ' AND role=?'; args.push(opt.role); }
  if (opt.only) { q += ' AND id=?'; args.push(opt.only); }
  if (opt.except) { q += ' AND id<>?'; args.push(opt.except); }
  const rows = (await env.DB.prepare(q).bind(...args).all()).results;
  const payload = JSON.stringify({ title, body, tag: opt.tag || 'cap', urgent: !!opt.urgent });
  await Promise.all(rows.map(async r => {
    try {
      const res = await sendPush(env, JSON.parse(r.push), payload, opt.urgent);
      if (res.status === 404 || res.status === 410) await env.DB.prepare('UPDATE members SET push=NULL WHERE id=?').bind(r.id).run();
    } catch (e) { /* une notification ratée ne doit rien bloquer */ }
  }));
}

function b64u(buf) { let s = ''; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function ub64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const te = new TextEncoder();
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}

async function vapidJWT(env, aud) {
  const pub = ub64(V.pub);
  const jwk = { kty: 'EC', crv: 'P-256', d: V.priv, x: b64u(pub.slice(1, 33)), y: b64u(pub.slice(33, 65)) };
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = b64u(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = b64u(te.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.APP_ORIGIN + '/cap-proches/' })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, te.encode(`${head}.${claims}`));
  return `${head}.${claims}.${b64u(sig)}`;
}

async function sendPush(env, sub, payload, urgent) {
  const uaPub = ub64(sub.keys.p256dh), authSecret = ub64(sub.keys.auth);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(authSecret, shared, cat(te.encode('WebPush: info\0'), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(te.encode(payload), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);
  const body = cat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
  const aud = new URL(sub.endpoint).origin;
  return fetch(sub.endpoint, { method: 'POST', body, headers: {
    'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: '86400',
    urgency: urgent ? 'high' : 'normal', authorization: `vapid t=${await vapidJWT(env, aud)}, k=${V.pub}` } });
}

// Exporté pour les tests locaux uniquement
export { sendPush, local };
