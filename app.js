// Cap Proches : tout le code de l'appli. Fichier séparé pour que le téléphone le garde déjà compilé : démarrage plus rapide.
{
/* ---------- Icônes ---------- */
const I={
pot:'<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20"/><path d="M9 7c0-1 1-1 1-2s-1-1-1-2M14 7c0-1 1-1 1-2s-1-1-1-2"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 photo:'<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
 scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 aide:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 back:'<path d="M15 18l-6-6 6-6"/>',
 sos:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
 wa:'<path d="M3 21l1.7-4.9A9 9 0 1 1 8 19.4z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.3-2.3l.8-1-1-2z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 cam:'<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
 share:'<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 16.5c.8-1.6 2-2.4 3.5-2.4s2.7.8 3.5 2.4M15 10h3M15 13h3"/>',
 heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
 plane:'<path d="M2 16l20-8-20-4 4 6z"/><path d="M6 10v8"/>',
 bank:'<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/>',
 home:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 box:'<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
 play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
 bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 trad:'<path d="M3 5h8M7 3v2M5 5c0 4 3 7 6 8M9 5c0 3-2 6-6 8"/><path d="M12 21l4-9 4 9M13.5 18h5"/>',
 sign:'<path d="M3 17c3-6 5-9 6-8s-2 7 0 8 4-6 5-5-1 4 1 4 3-2 4-2"/><path d="M3 21h18"/>',
 check:'<path d="M5 12l5 5L20 7"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
 brush:'<path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12c-2 0-3 1.5-3 3.5S2 20 2 20s3 .5 5-1 1.5-3 1.5-3"/>',
 wave:'<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 11v2"/>',
 book:'<path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M4 16a4 4 0 0 1 4-4h10"/>',
 music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.5"/>',
 prev:'<path d="M15 18l-6-6 6-6"/>',
 next:'<path d="M9 18l6-6-6-6"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="1"/>',
 film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/><path d="M10.5 9.5v5l4-2.5z"/>',
 pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 rot:'<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>'
};
const svg=(n,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${I[n]}</svg>`;

/* ---------- Données ---------- */
const SKINS=[['lagon','Lagon','#0b6e6a','#e6f3f1'],['corail','Corail','#b9432a','#fdeee8'],['vanille','Vanille','#7a5200','#fbf3df'],['lavande','Lavande','#5a3ea6','#efeafb'],['foret','Forêt','#2d6a29','#e8f1e4'],['nuit','Nuit','#5cc8c0','#0f1716'],['contraste','Contraste fort','#ffe600','#000']];
const FOLDERS=[['identite','Identité','Passeport, carte, permis','id','#2f5d9e'],['sante','Santé','Ordonnances, mutuelle','heart','#b23a48'],['voyage','Voyage','Billets, hôtel','plane','#0b6e6a'],['banque','Banque','Relevés, impôts','bank','#6b5a12'],['maison','Maison','Factures, assurance','home','#7a4a2a'],['divers','Divers','Tout le reste','box','#555c66']];
const TILES=[['appeler','Appeler','Mes proches','phone'],['journee','Ma journée','Le résumé du jour','soleil'],['famille','Nouvelles','Photos et mots de la famille','heart'],['discussion','Discussion','Écrire à la famille','send'],['memoire','Ma vie','Racontez vos souvenirs','book'],['recettes','Mes recettes','Le livre de cuisine','pot'],['histoires','Histoires du soir','La voix de Mamie et Papy','nuit'],['futur','Messages du futur','À ouvrir plus tard','lettre'],['fetes','Fêtes et dates','Ce qui compte pour nous','bougie'],['carte','Carte de vie','Où la vie nous a menés','monde'],['objets','Boîte à objets','Leur histoire, à qui les donner','cadeau'],['savoir','Transmissions','Nos savoir-faire en vidéo','mains'],['dimanche','Rituel du dimanche','La photo de la semaine','soleil'],['coffre','Coffre des volontés','Souhaits et mots, en douceur','coffre'],['cejour','Ce jour-là','Souvenirs du même jour','horloge'],['mots','Les mots de la famille','Langues et dictons, avec la voix','bulle'],['quatremains','Cuisine à quatre mains','Mamie et les petits, en vidéo','pot'],['quiz','Qui est-ce ?','Le jeu des photos de famille','sourire'],['langues','Apprendre une langue','5 minutes par jour, en images','monde'],['traduire','Traducteur','Parler avec tout le monde','trad'],['demarches','Mes démarches','Remplir, signer, joindre','sign'],['chansons','Chansons de la famille','Les paroles et nos voix','music'],['portraitmois','Le portrait du mois','Quelqu\'un à l\'honneur','etoile'],['lettres','Boîte aux lettres','Les dessins des petits','lettre'],['album','Mon album','Photos et vidéos','photo'],['musique','Musique','Dites un nom, ça joue','music'],['oubli',"J'ai oublié",'Posez votre question','help'],['pensebete','Pense-bête','Ce que je dois retenir','pen'],['scanner','Scanner','Un papier en photo','scan'],['papiers','Mes papiers','Rangés par dossier','folder'],['moments','Mes moments','Vidéo souvenir du mois','film'],['idees','Mes idées','Parler, écrire, dessiner','bulb'],['regarder','Regarder','Lire, traduire avec Gemini','eye'],['agenda','Agenda','Rendez-vous','cal']];
const DEFAULTS={name:'',skin:'lagon',size:'normal',bg:'theme',tiles:{appeler:true,journee:true,famille:true,discussion:true,histoires:true,futur:true,fetes:true,carte:true,objets:true,savoir:true,dimanche:true,coffre:true,cejour:true,mots:true,quatremains:true,langues:true,traduire:true,demarches:true,quiz:true,chansons:true,portraitmois:true,lettres:true,memoire:true,recettes:true,album:true,musique:true,oubli:true,pensebete:true,scanner:true,papiers:true,moments:true,idees:true,regarder:true,agenda:true},contacts:[],help:{name:'',tel:''},code:'1234',calUrl:'',music:'ytmusic',musicFav:[],musicRecent:[],setup:false};
let S=structuredClone(DEFAULTS), bgURL='', bgLum=.5;

let dbp=null;
function db(){if(!dbp)dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('capproches',5);r.onupgradeneeded=()=>{const d=r.result,has=n=>d.objectStoreNames.contains(n);if(!has('kv'))d.createObjectStore('kv');for(const n of ['media','docs','carnets','notes','songs','souvenirs','recettes','demarches'])if(!has(n))d.createObjectStore(n,{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});return dbp}
async function tx(store,mode,fn){const d=await db();return new Promise((res,rej)=>{const t=d.transaction(store,mode);const s=t.objectStore(store);let out;const r=fn(s);if(r)r.onsuccess=()=>out=r.result;t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
const kvGet=k=>tx('kv','readonly',s=>s.get(k)).catch(()=>undefined);
const kvSet=(k,v)=>tx('kv','readwrite',s=>s.put(v,k)).catch(()=>{toast("Impossible d'enregistrer sur ce téléphone")});
const all=st=>tx(st,'readonly',s=>s.getAll()).catch(()=>[]);
const put=(st,v)=>tx(st,'readwrite',s=>s.put(v));
const del=(st,id)=>tx(st,'readwrite',s=>s.delete(id));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function save(){await kvSet('settings',S);apply()}

/* ---------- Apparence ---------- */
function apply(){
 const r=document.documentElement;r.dataset.skin=S.skin;r.dataset.style=new URLSearchParams(location.search).get('style')||S.style||'sanctuaire';r.dataset.size=S.size;r.dataset.font=S.font||'auto';r.dataset.bold=S.bold?'1':'0';loadFont(S.font);r.dataset.look=S.look||'cadres';
 const sk=SKINS.find(x=>x[0]===S.skin)||SKINS[0];
 document.querySelector('meta[name=theme-color]').content=sk[3];
 const photo=S.bg==='photo'&&bgURL;
 document.body.classList.toggle('photo',!!photo);
 document.body.style.setProperty('--op',(S.op??86)+'%');document.body.dataset.ink=inkMode();document.body.style.setProperty('--photo',photo?`url("${bgURL}")`:'none');
}
async function loadBg(){if(bgURL)URL.revokeObjectURL(bgURL);bgURL='';const b=await kvGet('bg');if(b instanceof Blob){bgURL=URL.createObjectURL(b)}}
// clarté moyenne de la photo de fond (0 = noire, 1 = blanche) : sert à choisir un texte lisible
function lumOf(u){return new Promise(r=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.drawImage(im,0,0,24,24);const d=x.getImageData(0,0,24,24).data;let t=0;for(let i=0;i<d.length;i+=4)t+=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/255;r(t/(d.length/4))}catch(e){r(.5)}};im.onerror=()=>r(.5);im.src=u})}
function inkMode(){if(!(S.bg==='photo'&&bgURL))return'';const k=S.ink||'auto';if(k!=='auto')return k;return ''}

/* ---------- Outils ---------- */
let toastT;function toast(m){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>t.remove(),3200)}
function modal(html,onMount){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;m.addEventListener('click',e=>{if(e.target===m)m.remove()});document.body.append(m);onMount&&onMount(m.firstChild,()=>m.remove());return m}
function ask(title,text,yes,danger){return new Promise(res=>{modal(`<h2>${esc(title)}</h2><p>${esc(text)}</p><button class="btn ${danger?'danger':''}" data-y>${esc(yes)}</button><button class="btn ghost" data-n>Non, annuler</button>`,(el,close)=>{el.querySelector('[data-y]').onclick=()=>{close();res(true)};el.querySelector('[data-n]').onclick=()=>{close();res(false)}})})}
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function waNum(t){let d=String(t||'').replace(/[^\d+]/g,'');if(d.startsWith('+'))return d.slice(1);if(d.startsWith('00'))return d.slice(2);if(/^0(692|693|262)/.test(d))return '262'+d.slice(1);if(d.startsWith('0'))return '33'+d.slice(1);return d}
const telHref=t=>'tel:'+String(t||'').replace(/[^\d+]/g,'');
const initial=n=>esc((n||'?').trim().charAt(0).toUpperCase());
const avatar=c=>c.photo?`<div class="av" style="background-image:url('${c.photo}')" aria-hidden="true"></div>`:`<div class="av" aria-hidden="true">${initial(c.name)}</div>`;
function readFile(input){return new Promise(res=>{input.value='';input.onchange=()=>res([...input.files]);input.click()})}
function loadImg(blob){return new Promise((res,rej)=>{const u=URL.createObjectURL(blob);const im=new Image();im.onload=()=>{res(im)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('image'))};im.src=u})}
function fit(im,max){const s=Math.min(1,max/Math.max(im.naturalWidth||im.width,im.naturalHeight||im.height));const c=document.createElement('canvas');c.width=Math.round((im.naturalWidth||im.width)*s);c.height=Math.round((im.naturalHeight||im.height)*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
const toBlob=(c,q=.85)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
const toData=(c,q=.8)=>c.toDataURL('image/jpeg',q);
const today=()=>{const d=new Date();return d.toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long'})};

const GEM=/Android/i.test(navigator.userAgent)?'intent:#Intent;action=android.intent.action.VOICE_COMMAND;S.browser_fallback_url='+encodeURIComponent('https://gemini.google.com/app')+';end':'https://gemini.google.com/app';
/* ---------- Navigation ---------- */
const app=document.getElementById('app');
let view='accueil',param=null,unlocked=false;
// on garde la position de chaque écran : en revenant en arrière, on retrouve l'endroit où l'on était
const NAV=[],SCR={};let backTap=false,lastDos=null;const navKey=()=>view+'|'+(param??'');
function go(v,p){SCR[navKey()]=scrollY;param=p??null;if(location.hash!=='#'+v)location.hash=v;else render()}
window.addEventListener('hashchange',()=>{const prev=view;view=(location.hash.slice(1)||'accueil');if(view==='reglages'&&!unlocked&&S.setup){view='accueil';history.replaceState(null,'','#accueil')}
 const back=backTap||(NAV.length>1&&NAV[NAV.length-2]===view);backTap=false;
 if(back){while(NAV.length&&NAV[NAV.length-1]!==view)NAV.pop()}else if(NAV[NAV.length-1]!==view)NAV.push(view);if(NAV.length>30)NAV.shift();
 render(back)});
const backBtn=(to='accueil')=>`<button class="back" data-go="${to}">${svg('back')}Retour</button>`;
const bar=(title,to)=>`<div class="bar panel glass">${backBtn(to)}<h1>${esc(title)}</h1><button class="icon-btn qh" data-qhelp aria-label="Aide">${svg('aide')}</button></div>`;
app.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.preventDefault();if(g.classList.contains('back')){backTap=true;if(g.dataset.go==='accueil'&&NAV[NAV.length-2]==='groupe'&&lastDos){go('groupe',lastDos);return}}go(g.dataset.go,g.dataset.p)}});

async function render(back){
 if(view==='groupe')lastDos=param;
 apply();clearInterval(render.tick);app.dataset.view=view;const y0=back===true?(SCR[navKey()]||0):0;
 const v=VIEWS[view]||VIEWS.accueil;
 try{await v()}catch(err){console.error(err);app.innerHTML=`<div class="panel empty"><b>Petit souci</b>Cet écran n'a pas pu s'ouvrir.<br><br><button class="btn" data-go="accueil">Revenir à l'accueil</button></div>`}
 window.scrollTo(0,y0);
 const nk=view+':'+(param||'');if(!RM&&app.animate&&nk!==render.last)app.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:170,easing:'cubic-bezier(.2,.7,.3,1)'});render.last=nk;
}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Écrans ---------- */
const VIEWS={};
VIEWS.accueil=async()=>{
 if(F&&F.role==='proche'){go('proche');return}
 if(!S.setup){go(apiBase()&&!S.mode?'bienvenue':'reglages');return}
 const tiles=homeItems().map(x=>x.dos?dosTile(x):tileHTML(x.id)).join('');
 const faces=S.contacts.slice(0,4).map(c=>`<a class="face" href="${telHref(c.tel)}">${avatar(c)}<span>${esc(c.name)}</span></a>`).join('');
 app.innerHTML=`
 <div class="hero"><div class="top panel glass"><div>${S.custom&&S.custom._emblem?(()=>{const f=face('_emblem');return `<div class="famhead">${f.icon}<span>${esc(f.name)}</span></div>`})():''}<div class="clock" id="clk"></div><div class="date" id="dt"></div><div class="hello">Bonjour${S.name?' '+esc(S.name):''}</div></div>
  <button class="icon-btn" id="guideb" aria-label="Aide à l'utilisation">${svg('aide')}</button><button class="icon-btn" id="gear" aria-label="Réglages">${svg('gear')}</button></div>
 <div class="askw">${S.help.tel?`<button class="help" id="help">${svg('sos')}<span>Aide<small>Prévenir ${esc(S.help.name||'un proche')} ou appeler</small></span></button>`:''}${askBar()}</div></div>
 ${instBtn()}${guideBan()}${famCard()}${feteBanner()}<div id="hx"></div>
 <div class="tiles">${tiles}</div>
 ${faces?`<div class="label">Appeler en un appui</div><div class="faces panel glass">${faces}</div>`:''}`;
 const tick=()=>{const d=new Date();const c=document.getElementById('clk');if(!c)return;c.textContent=d.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'});document.getElementById('dt').textContent=today()};
 tick();render.tick=setInterval(tick,15000);
 journeeBan();document.getElementById('gear').onclick=lock;document.getElementById('guideb').onclick=()=>{gStep=0;go('guide')};
 const h=document.getElementById('help');if(h)h.onclick=helpSheet;
 askWire();instWire();homeExtras();
};

/* ---------- L'assistant de l'accueil : on dit ce qu'on veut faire, l'appli s'occupe du reste ---------- */
const has=(t,re)=>re.test(t);
function askBar(){return `<div class="ask panel glass" data-nomic><input id="askq" placeholder="Que voulez-vous faire ?" autocomplete="off" enterkeyhint="go"><button class="askmic" id="askm" aria-label="Parler">${svg('mic')}</button></div>
 <p class="askex">${['« Appelle mon fils »','« On cuisine ensemble »','« Un jeu »','« Mets de la musique »','« Dis à la famille que… »'].map(x=>`<span>${x}</span>`).join(' ')}</p>`}
function askWire(){const q=document.getElementById('askq'),m=document.getElementById('askm');if(!q)return;
 q.onkeydown=e=>{if(e.key==='Enter'&&q.value.trim()){e.preventDefault();const t=q.value;q.value='';q.blur();doAsk(t)}};
 m.onclick=()=>{if(!SRC){q.focus();toast('Touchez le micro du clavier pour parler');return}
  if(m.classList.contains('on')){try{m._r.stop()}catch(e){}return}
  const r=new SRC();r.lang=VLANG();r.interimResults=true;m._r=r;let fin='';
  r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal)fin=t}q.value=t};
  r.onerror=e=>{if(e.error==='not-allowed')toast('Autorisez le micro pour parler')};
  r.onend=()=>{m.classList.remove('on');const t=(fin||q.value).trim();if(t){q.value='';doAsk(t)}};
  try{r.start();m.classList.add('on');q.value='';q.placeholder=trS('Je vous écoute…')}catch(e){toast('La dictée ne marche pas ici')}}}
// le prénom d'un proche cité dans la phrase
function whoIn(t){const n=norm(t);return S.contacts.find(c=>c.name&&new RegExp('\\b'+norm(c.name).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(n))}
function afterWord(raw,words){const m=raw.match(new RegExp('\\b(?:'+words+')\\s+(.+)$','i'));return m?m[1].replace(/[.!?]+$/,'').trim():''}
async function doAsk(raw){
 const t=norm(raw).replace(/[’']/g,' ');toast('« '+raw+' »');
 const goTo=(v,p)=>{go(v,p)};
 if(has(t,/\b(au secours|urgence|aide[ -]moi|j ai besoin d aide|help|ayuda|socorro)\b/)){if(S.help.tel)helpSheet();else goTo('appeler');return}
 // appeler
 if(has(t,/\b(appel+e?r?|appelle|telephone[rz]? a|call|llama|liga)\b/)&&!has(t,/\b(message|ecri)/)){const c=whoIn(raw);
  if(c){modal(`<h2>Appeler ${esc(c.name)} ?</h2><a class="btn" href="${telHref(c.tel)}">${svg('phone')}Appeler</a>${c.wa?`<a class="btn ghost" href="https://wa.me/${waNum(c.tel)}" target="_blank" rel="noopener">${svg('wa')}WhatsApp</a>`:''}<button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setTimeout(close,300)))});say('Appeler '+c.name+' ?')}
  else goTo('appeler');return}
 // écrire un message
 if(has(t,/\b(message|ecri[sret]+|dis a|dites a|envoie[rz]? a|previen[st]?|text|tell|escrib|mensaje|mensagem|escreve)/)){const c=whoIn(raw);
  let body=afterWord(raw,'que|qu\'|that|que|:')||'';
  if(!body){body=raw.replace(/^.*?\b(?:message|écris|écrire|dis|dites|envoie|envoyer|préviens)\b\s*(?:un message\s*)?(?:à|a|pour)?\s*/i,'');if(c)body=body.replace(new RegExp('^'+c.name+'\\s*[,:]?\\s*','i'),'')}
  return msgSheet(body.charAt(0).toUpperCase()+body.slice(1),c)}
 // cuisine à plusieurs
 const avec=afterWord(raw,'avec|with|con|com');
 const platDit=regionPlats().find(p=>t.includes(norm(p)));
 if(platDit||has(t,/\b(cuisin|recette|plat|gateau|prepar|a manger|cook|recipe|receta|receita|cocinar|cozinhar)/)){
  if(avec||has(t,/\b(ensemble|plusieurs|quatre mains|petit|enfant|together|juntos)/)){go('quatremains');const plat=regionPlats().find(p=>t.includes(norm(p)))||'';setTimeout(()=>duoSheet({plat,duo:avec?`${S.name||trS('Mamie')} & ${avec}`:''}),500);return}
  const rs=await all('recettes');const r=rs.find(x=>t.includes(norm(x.title)));if(r){go('recettes');setTimeout(()=>recView(r),400);return}
  if(has(t,/\b(nouvelle|ajoute|ecri|dicte|note|new|add)/)){go('recettes');setTimeout(()=>recEdit({}),400);return}
  goTo('recettes');return}
 if(has(t,/\b(jeu|jouer|joue[rz]? a|qui est ce|devin|game|play a|juego|jogo|jugar|jogar)\b/)&&!has(t,/\b(musique|chanson|song)/))return goTo('quiz');
 if(has(t,/\b(chanson[s]? de la famille|on chante|chanter|berceuse|sing)/))return goTo('chansons');
 if(has(t,/\b(tradui|traduct|translat|traduc)/))return goTo('traduire');
 if(has(t,/\b(ma journee|programme du jour|a faire|courrier|todo)/))return goTo('journee');
 if(has(t,/\b(mot de passe|mots de passe|identifiant|organisme|caf\b|ameli|impots|banque|franceconnect)/))return goTo('organismes');
 if(has(t,/\b(rib|piece d.identite|carte d.identite|justificatif|mes pieces)/))return goTo('pieces');
 if(has(t,/\b(demarche|formulaire|cerfa|remplir|signer|signature|parapher)/))return goTo('demarches');
 if(has(t,/\b(apprendre (une langue|l'anglais|l'espagnol|le portugais|le creole)|langue|lecon d'|anglais|espagnol|portugais|learn english|aprender)/))return goTo('langues');
 if(has(t,/\b(musique|ecouter|mets|met|joue|chanson|music|song|musica|play|pon|poe)\b/)){const q=raw.replace(/^.*?\b(?:mets|met|joue|écouter|écoute|musique|play|pon|toca)\b\s*(?:de la|du|des|moi|la|le|les|un peu de)?\s*/i,'').replace(/\bmusique\b/i,'').trim();if(q&&!/^(de la )?musique$/i.test(q)){playMusic(q);return}return goTo('musique')}
 if(has(t,/\b(retien[st]?|rappelle[ -]moi|n oublie|pense[ -]bete|note[rz]? que|remember|recuerda|lembra)/)){const x=afterWord(raw,'que|qu\'|that')||raw.replace(/^.*?\b(?:retiens|retient|rappelle-moi|rappelle moi|note|noter)\b\s*/i,'');const b=await penseBete(true);await put('notes',{id:uid(),nb:b.id,type:'texte',text:x,date:Date.now()});toast(trS('Noté dans le Pense-bête'));say(trS('C\'est noté.'));return goTo('pensebete')}
 const R=[[/\b(lettre|dessin|boite aux lettres|letter|drawing|carta|dibujo|desenho)/,'lettres'],[/\b(portrait du mois|a l honneur)/,'portraitmois'],[/\b(souvenir|raconte|ma vie|memoire|memory|recuerdo|lembranca)/,'memoire'],
  [/\b(histoire|conte|story|cuento|historia)/,'histoires'],[/\b(photo|album|foto)/,'album'],[/\b(video souvenir|mes moments|film)/,'moments'],[/\b(carte|voyage|lieu|map|mapa)/,'carte'],
  [/\b(fete|anniversaire|birthday|cumple|aniversario)/,'fetes'],[/\b(scanne|scanner|scan)/,'scanner'],[/\b(papier|document|passeport|ordonnance)/,'papiers'],[/\b(idee|carnet|dessine)/,'idees'],
  [/\b(nouvelles|news|noticias)/,'famille'],[/\b(discussion|chat|conversation)/,'discussion'],[/\b(coffre|volonte)/,'coffre'],[/\b(objet)/,'objets'],[/\b(savoir[ -]faire|transmission)/,'savoir'],
  [/\b(mot de la famille|mots|dicton|creole|expression)/,'mots'],[/\b(dimanche|sunday|domingo)/,'dimanche'],[/\b(ce jour la|autres annees)/,'cejour'],[/\b(futur)/,'futur'],[/\b(appel|contacts?)\b/,'appeler']];
 for(const [re,v] of R)if(has(t,re))return goTo(v);
 if(has(t,/\b(agenda|rendez[ -]vous|calendrier|calendar)/)){window.open(S.calUrl||'https://calendar.google.com/calendar/r','_blank');return}
 lastQ=raw;goTo('oubli');
}
function msgSheet(body,c){
 modal(`<h2>${c?esc(trS('Message pour')+' '+c.name):'Un message'}</h2>
 <label class="field">Le message<textarea id="mb" rows="4">${esc(body)}</textarea></label>
 <button class="btn ghost" id="rd">${svg('play')}Me le relire</button>
 ${F?`<button class="btn" id="sf">${svg('send')}Envoyer à la famille</button>`:''}
 ${c&&c.tel?`<a class="btn ${F?'ghost':''}" id="ss" href="#">${svg('send')}Par SMS à ${esc(c.name)}</a>${c.wa?`<a class="btn ghost" id="sw" href="#">${svg('wa')}WhatsApp à ${esc(c.name)}</a>`:''}`:''}
 ${!F&&!(c&&c.tel)?`<p class="hint">Dites à qui l'envoyer, ou créez l'espace famille dans les réglages.</p>`:''}
 <button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const v=()=>el.querySelector('#mb').value.trim();
  if(body)say(trS('Votre message :')+' '+body);
  el.querySelector('#rd').onclick=()=>say(v());el.querySelector('#cx').onclick=close;
  const sf=el.querySelector('#sf');if(sf)sf.onclick=async()=>{if(!v()){toast('Dites ou écrivez le message');return}sf.disabled=true;if(await chatSend((c?c.name+', ':'')+v())){close();toast('Envoyé !');say(trS('Message envoyé.'))}else sf.disabled=false};
  const ss=el.querySelector('#ss');if(ss)ss.onclick=e=>{e.preventDefault();location.href=`sms:${c.tel.replace(/[^\d+]/g,'')}${isIOS?'&':'?'}body=${encodeURIComponent(v())}`;close()};
  const sw=el.querySelector('#sw');if(sw)sw.onclick=e=>{e.preventDefault();window.open(`https://wa.me/${waNum(c.tel)}?text=${encodeURIComponent(v())}`,'_blank');close()};
 });
}

/* Tuiles et dossiers de l'accueil */
const activeIds=()=>tileOrder().filter(id=>S.tiles[id]&&TILES.find(t=>t[0]===id)&&(!['famille','discussion'].includes(id)||F));
function tileHTML(id){const f=face(id),inner=`${f.icon}<b>${esc(f.name)}</b><small>${esc(f.sub)}</small>`;
 if(id==='regarder')return `<a class="tile" href="https://gemini.google.com/app" target="_blank" rel="noopener">${inner}</a>`;
 if(id==='agenda')return `<a class="tile" href="${esc(S.calUrl||'https://calendar.google.com/calendar/r')}" target="_blank" rel="noopener">${inner}</a>`;
 return `<button class="tile" data-go="${id}">${inner}</button>`}
// dossiers : les activités proches sont rangées ensemble, l'accueil reste léger
const DOSSIERS=[['cuisine','Cuisine','Recettes et plats en famille','pot',['recettes','quatremains']],
 ['memoire','Mémoire de famille','Souvenirs, lieux, objets, messages','livre',['memoire','histoires','futur','coffre','cejour','carte','objets','savoir','chansons','mots']],
 ['ensemble','En famille','Jeux, lettres, rituels, fêtes','heart',['lettres','portraitmois','dimanche','quiz','langues','fetes']],
 ['photos','Photos et vidéos','Album et films souvenirs','photo',['album','moments']],
 ['notes','Mes notes','Idées, pense-bête, questions','pen',['idees','pensebete','oubli']],
 ['pratique','Papiers et pratique','Scanner, ranger, lire','folder',['demarches','scanner','papiers','regarder','traduire']]];
function homeItems(){const ids=activeIds();if(S.folders===false)return ids.map(id=>({id}));const out=[],done=new Set();
 ids.forEach(id=>{if(done.has(id))return;const d=DOSSIERS.find(x=>x[4].includes(id));const ins=d?ids.filter(x=>d[4].includes(x)):[];
  if(d&&ins.length>1){ins.forEach(x=>done.add(x));out.push({dos:d,ids:ins})}else{done.add(id);out.push({id})}});return out}
const dosTile=x=>`<button class="tile dos" data-go="groupe" data-p="${x.dos[0]}"><span class="dmini">${x.ids.slice(0,4).map(id=>`<i>${svg(tileInfo(id).ic)}</i>`).join('')}</span><b>${esc(x.dos[1])}</b><small>${x.ids.length} activités</small></button>`;
VIEWS.groupe=async()=>{const x=homeItems().find(i=>i.dos&&i.dos[0]===param);if(!x){go('accueil');return}
 app.innerHTML=`${bar(x.dos[1])}<p class="hint" style="margin:0 4px 12px">${esc(x.dos[2])}</p><div class="tiles">${x.ids.map(tileHTML).join('')}</div>`};

VIEWS.appeler=async()=>{
 const list=S.contacts.map(c=>`<div class="person panel glass">${avatar(c)}<h2>${esc(c.name)}</h2>
  <div class="row"><a class="btn" href="${telHref(c.tel)}">${svg('phone')}Appeler</a>${c.wa?`<a class="btn ghost" href="https://wa.me/${waNum(c.tel)}" target="_blank" rel="noopener">${svg('wa')}WhatsApp</a>`:''}</div></div>`).join('');
 app.innerHTML=bar('Appeler')+`<div class="stackv">${list||`<div class="panel empty"><b>Personne pour l'instant</b>Les proches s'ajoutent dans les réglages.</div>`}
 <a class="btn danger" href="tel:112">${svg('phone')}Urgences 112</a></div>
 <p class="note">WhatsApp ouvre la conversation : appuyez ensuite sur la caméra pour un appel vidéo.</p>`;
};

/* Album */
let mediaCache=null;
async function media(){if(!mediaCache){mediaCache=(await all('media')).sort((a,b)=>(b.taken||b.date)-(a.taken||a.date))}return mediaCache}
VIEWS.album=async()=>{
 const items=await media();
 app.innerHTML=bar('Mon album')+`<div class="row" style="margin-bottom:10px"><button class="btn" id="take">${svg('cam')}Photo</button><button class="btn" id="film">${svg('film')}Vidéo</button></div><button class="btn ghost" id="add" style="margin-bottom:12px">${svg('plus')}Importer depuis mon téléphone</button>
 ${items.length?`<div class="row" style="margin-bottom:12px"><button class="btn ghost" id="show">${svg('play')}Diaporama</button><button class="btn ghost" data-go="moments">${svg('film')}Vidéo souvenir</button></div>${(()=>{let out='',cur='';items.forEach((m,i)=>{const d=new Date(m.taken||m.date),k=MOIS[d.getMonth()]+' '+d.getFullYear();if(k!==cur){if(cur)out+='</div>';cur=k;out+=`<div class="label">${cap(k)}</div><div class="grid3 panel glass">`}out+=`<button class="thumb" data-i="${i}" style="background-image:url('${m.thumb}')" aria-label="${m.type==='video'?'Vidéo':'Photo'} ${i+1}">${m.type==='video'?`<span class="play">${svg('play','width="16" height="16"')}</span>`:''}</button>`});return out+(cur?'</div>':'')})()}`
 :`<div class="panel empty"><b>L'album est vide</b>Prenez une photo, ou ajoutez celles déjà dans le téléphone.</div>`}`;
 document.getElementById('take').onclick=async()=>addMedia(await readFile(document.getElementById('fileCam')));
 document.getElementById('film').onclick=async()=>addMedia(await readFile(document.getElementById('fileVid')));
 document.getElementById('add').onclick=async()=>addMedia(await readFile(document.getElementById('fileAlbum')));
 const sh=document.getElementById('show');if(sh)sh.onclick=()=>viewer(0,true);
 app.querySelectorAll('.thumb').forEach(b=>b.onclick=()=>viewer(+b.dataset.i));
};
async function videoThumb(blob){return new Promise(res=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='metadata';const u=URL.createObjectURL(blob);let done=false;const fin=x=>{if(done)return;done=true;URL.revokeObjectURL(u);res(x)};v.onloadeddata=()=>{try{v.currentTime=Math.min(1,(v.duration||2)/2)}catch(e){fin(null)}};v.onseeked=()=>{try{fin(toData(fit(v,360),.7))}catch(e){fin(null)}};v.onerror=()=>fin(null);setTimeout(()=>fin(null),6000);v.src=u})}
const VIDTHUMB='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#333"/></svg>');
async function addMedia(files){
 if(!files.length)return;toast(files.length>1?`Import de ${files.length} éléments…`:'Ajout…');let n=0;
 const audio=files.filter(f=>f.type.startsWith('audio')||/\.(mp3|m4a|aac|ogg|wav|flac)$/i.test(f.name));files=files.filter(f=>!audio.includes(f));let ns=0;for(const f of audio){const t=songName(f);await put('songs',{id:uid(),title:t.title,artist:t.artist,blob:f,date:Date.now()});ns++}
 for(const f of files){try{
  if(f.type.startsWith('video')){await put('media',{id:uid(),type:'video',blob:f,thumb:(await videoThumb(f))||VIDTHUMB,date:Date.now(),taken:f.lastModified||Date.now()});n++}
  else{const im=await loadImg(f);const big=fit(im,2000);const blob=await toBlob(big,.88);await put('media',{id:uid(),type:'image',blob,thumb:toData(fit(im,360),.75),date:Date.now(),taken:f.lastModified||Date.now()});URL.revokeObjectURL(im.src);n++}
 }catch(e){console.error(e)}}
 mediaCache=null;toast([n?`${n} dans l'album`:'',ns?`${ns} musique${ns>1?'s':''} dans Ma musique`:''].filter(Boolean).join(' et ')||"Rien n'a pu être ajouté");render();
}
async function viewer(start,auto){
 const items=await media();if(!items.length)return;
 const urls=items.map(m=>URL.createObjectURL(m.blob));
 const v=document.createElement('div');v.className='viewer';
 v.innerHTML=`<div class="vtop"><span id="vc"></span><button id="vx">Fermer</button></div><div class="stage" id="st">${items.map((m,i)=>`<div class="slide">${m.type==='video'?`<video src="${urls[i]}" controls playsinline preload="metadata"></video>`:`<img loading="lazy" decoding="async" src="${urls[i]}" alt="Photo ${i+1}" loading="lazy">`}</div>`).join('')}</div>
 <div class="vbar"><button id="vp" aria-label="Précédente">${svg('prev')}</button><button id="va" aria-label="Diaporama">${svg(auto?'pause':'film')}</button><button id="vs" aria-label="Envoyer">${svg('share')}</button><button id="vd" aria-label="Supprimer">${svg('trash')}</button><button id="vn" aria-label="Suivante">${svg('next')}</button></div>`;
 document.body.append(v);const st=v.querySelector('#st');let cur=start,timer=null;
 const goto=i=>{cur=(i+items.length)%items.length;st.children[cur].scrollIntoView({behavior:'instant',inline:'center',block:'nearest'});label()};
 const label=()=>{v.querySelector('#vc').textContent=`${cur+1} sur ${items.length}`;v.querySelectorAll('video').forEach((x,i)=>{if(i!==cur)x.pause()})};
 st.addEventListener('scroll',()=>{const i=Math.round(st.scrollLeft/st.clientWidth);if(i!==cur){cur=i;label()}},{passive:true});
 const play=on=>{clearInterval(timer);timer=null;v.querySelector('#va').innerHTML=svg(on?'pause':'film');v.querySelector('#va').setAttribute('aria-label',on?'Pause':'Diaporama');if(on)timer=setInterval(()=>{if(items[cur].type==='video'&&!st.children[cur].querySelector('video').paused)return;goto(cur+1)},5000)};
 const close=()=>{play(false);v.remove();urls.forEach(u=>URL.revokeObjectURL(u));document.removeEventListener('keydown',key)};
 const key=e=>{if(e.key==='ArrowRight')goto(cur+1);if(e.key==='ArrowLeft')goto(cur-1);if(e.key==='Escape')close()};
 document.addEventListener('keydown',key);
 v.querySelector('#vx').onclick=close;v.querySelector('#vp').onclick=()=>goto(cur-1);v.querySelector('#vn').onclick=()=>goto(cur+1);
 v.querySelector('#va').onclick=()=>play(!timer);
 v.querySelector('#vs').onclick=()=>{const m=items[cur];shareFile(new File([m.blob],(m.type==='video'?'video-':'photo-')+new Date(m.date).toISOString().slice(0,10)+(m.type==='video'?'.mp4':'.jpg'),{type:m.blob.type||'image/jpeg'}))};
 v.querySelector('#vd').onclick=async()=>{play(false);if(await ask('Supprimer ?','Cette photo ou vidéo sera retirée de l\'album.','Oui, supprimer',true)){await del('media',items[cur].id);mediaCache=null;close();render();toast('Supprimé')}};
 requestAnimationFrame(()=>{goto(start);if(auto)play(true)});
}
async function shareFile(file){
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:file.name});return}}catch(e){if(e.name==='AbortError')return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Fichier enregistré dans Téléchargements')}catch(e){toast("L'envoi n'est pas possible ici")}
}

/* Mes moments : vidéo souvenir automatique avec musique */
const TUNES=[['douce','Douce'],['joyeuse','Joyeuse'],['rythmee','Rythmée'],['perso','Ma musique'],['aucune','Sans musique']];
let mom={period:'mois',tune:'douce',title:'',file:null,busy:false,result:null};
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function momPick(items){
 const now=new Date(),y=now.getFullYear(),m=now.getMonth();
 const inMonth=(d,yy,mm)=>{const x=new Date(d);return x.getFullYear()===yy&&x.getMonth()===mm};
 let list=items.filter(i=>i.type==='image');
 if(mom.period==='mois')list=list.filter(i=>inMonth(i.date,y,m));
 if(mom.period==='dernier'){const pm=m?m-1:11,py=m?y:y-1;list=list.filter(i=>inMonth(i.date,py,pm))}
 list=list.sort((a,b)=>a.date-b.date);
 if(list.length>20){const step=list.length/20;list=Array.from({length:20},(_,k)=>list[Math.floor(k*step)])}
 return list;
}
function momTitle(){const now=new Date();if(mom.period==='mois')return cap(MOIS[now.getMonth()])+' '+now.getFullYear();if(mom.period==='dernier'){const d=new Date(now.getFullYear(),now.getMonth()-1,1);return cap(MOIS[d.getMonth()])+' '+d.getFullYear()}return 'Nos beaux moments'}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
VIEWS.moments=async()=>{
 const items=await media();const pick=momPick(items);
 if(mom.result){return momResult()}
 app.innerHTML=bar('Mes moments')+`<div class="stackv">
 <div class="panel glass sec" style="margin:0"><h2>Quelles photos ?</h2><p class="hint">L'appli choisit jusqu'à 20 photos et en fait une petite vidéo avec musique.</p>
 <div class="seg">${[['mois','Ce mois-ci'],['dernier','Le mois dernier'],['tout','Toutes']].map(p=>`<button data-per="${p[0]}" aria-pressed="${mom.period===p[0]}">${p[1]}</button>`).join('')}</div>
 <p class="note" style="margin-top:10px"><b>${pick.length} photo${pick.length>1?'s':''}</b> ${pick.length?'dans la vidéo':'pour cette période'}</p>
 ${pick.length?`<div class="pages" style="margin-top:8px">${pick.slice(0,8).map(p=>`<div class="page"><img loading="lazy" decoding="async" src="${p.thumb}" alt="" style="height:80px"></div>`).join('')}</div>`:''}</div>
 <div class="panel glass sec" style="margin:0"><h2>Musique</h2><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))">${TUNES.map(t=>`<button data-tune="${t[0]}" aria-pressed="${mom.tune===t[0]}">${t[1]}${t[0]==='perso'&&mom.file?' ✓':''}</button>`).join('')}</div>
 ${['douce','joyeuse','rythmee'].includes(mom.tune)?`<button class="mini" id="listen" style="margin-top:10px">▶ Écouter un extrait</button>`:''}</div>
 <div class="panel glass sec" style="margin:0"><label class="field">Titre de la vidéo<input id="mt" value="${esc(mom.title||momTitle())}" autocomplete="off"></label></div>
 <button class="btn" id="make"${pick.length?'':' disabled style="opacity:.5"'}>${svg('film')}Créer la vidéo</button>
 ${pick.length?'':`<button class="btn ghost" data-go="album">${svg('photo')}Ajouter des photos à l'album</button>`}
 </div>`;
 app.querySelectorAll('[data-per]').forEach(b=>b.onclick=()=>{mom.period=b.dataset.per;mom.title='';render()});
 app.querySelectorAll('[data-tune]').forEach(b=>b.onclick=async()=>{mom.title=document.getElementById('mt').value;
  if(b.dataset.tune==='perso'){const f=await readFile(document.getElementById('fileAudio'));if(!f.length)return;mom.file=f[0]}
  mom.tune=b.dataset.tune;render()});
 const ls=document.getElementById('listen');if(ls)ls.onclick=()=>{try{const ac=new (window.AudioContext||window.webkitAudioContext)();music(ac,ac.destination,mom.tune,8);setTimeout(()=>ac.close(),8500)}catch(e){toast('Le son ne marche pas ici')}};
 document.getElementById('make').onclick=()=>{if(!pick.length)return;mom.title=document.getElementById('mt').value.trim()||momTitle();makeVideo(pick)};
};
/* Musique fabriquée par l'appli (libre de droits) */
function music(ac,dest,style,dur){
 const T={douce:{bpm:72,prog:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],wave:'sine',arp:'triangle'},joyeuse:{bpm:108,prog:[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],wave:'triangle',arp:'square'},rythmee:{bpm:118,prog:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],wave:'triangle',arp:'triangle'}}[style];
 if(!T)return;
 const out=ac.createGain();out.gain.value=0.0001;out.connect(dest);const t0=ac.currentTime+.05;
 out.gain.exponentialRampToValueAtTime(2,t0+1.2);out.gain.setValueAtTime(2,Math.max(t0+1.3,t0+dur-2.5));out.gain.linearRampToValueAtTime(0,t0+dur);
 const hz=n=>440*Math.pow(2,(n-69)/12),beat=60/T.bpm,bar=beat*4;
 const note=(n,start,len,type,vol)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=hz(n);g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(vol,start+Math.min(.04,len/4));g.gain.exponentialRampToValueAtTime(.001,start+len);o.connect(g);g.connect(out);o.start(start);o.stop(start+len+.05)};
 let noise=null;if(style==='rythmee'){noise=ac.createBuffer(1,ac.sampleRate*.08,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)}
 for(let b=0,s=t0;s<t0+dur;b++,s+=bar){const ch=T.prog[b%4];
  ch.forEach(n=>note(n-12,s,bar*.98,T.wave,style==='douce'?.07:.05));
  note(ch[0]-24,s,beat*1.8,'sine',.16);note(ch[0]-24,s+beat*2,beat*1.8,'sine',.12);
  const pat=style==='douce'?[0,1,2,1,0,1,2,1]:[0,2,1,2,0,2,1,2];
  for(let k=0;k<8;k++){const st=s+k*beat/2;if(st>t0+dur)break;if(style!=='douce'||k%2===0)note(ch[pat[k]]+12,st,beat*(style==='douce'?1.2:.4),T.arp,style==='joyeuse'?.025:.04)}
  if(noise)for(let k=0;k<12;k++){const st=s+k*bar/12;const src=ac.createBufferSource(),g=ac.createGain();src.buffer=noise;g.gain.value=k%3===0?.12:.05;src.connect(g);g.connect(out);src.start(st)}
 }
}
async function makeVideo(pick){
 if(mom.busy)return;
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){toast("Ce téléphone ne sait pas fabriquer de vidéo");return}
 mom.busy=true;const W=720,H=1280,PER=3.2,FADE=.7,INTRO=3,OUTRO=2.5;
 app.innerHTML=bar('Création de la vidéo','moments')+`<div class="stackv"><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-height:58vh;object-fit:contain;border-radius:16px;background:#000"></canvas>
 <div class="panel glass" style="padding:14px"><b id="pr">Préparation…</b><div style="height:14px;border-radius:99px;background:var(--soft);margin-top:10px;overflow:hidden"><i id="pb" style="display:block;height:100%;width:0;background:var(--accent)"></i></div><p class="note">Gardez l'écran allumé et l'appli ouverte pendant la création.</p></div>
 <button class="btn danger" id="stop">Arrêter</button></div>`;
 const cv=document.getElementById('cv'),x=cv.getContext('2d');let stopped=false;document.getElementById('stop').onclick=()=>{stopped=true};
 const bmps=[];for(const p of pick){try{bmps.push({img:await loadImg(p.blob),date:p.date})}catch(e){}}
 if(!bmps.length){mom.busy=false;toast("Les photos n'ont pas pu être lues");render();return}
 const total=INTRO+bmps.length*PER+OUTRO;
 const css=getComputedStyle(document.documentElement),accent=css.getPropertyValue('--accent').trim()||'#0b6e6a',ink=css.getPropertyValue('--accent-ink').trim()||'#fff';
 const AC=window.AudioContext||window.webkitAudioContext;let ac=null,adest=null;
 try{if(AC&&mom.tune!=='aucune'){ac=new AC();await ac.resume();adest=ac.createMediaStreamDestination();
  if(mom.tune==='perso'&&mom.file){const buf=await ac.decodeAudioData(await mom.file.arrayBuffer());const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;s.loop=true;g.gain.setValueAtTime(1,ac.currentTime);g.gain.setValueAtTime(1,ac.currentTime+total-2.5);g.gain.linearRampToValueAtTime(0,ac.currentTime+total);s.connect(g);g.connect(adest);s.start()}
  else music(ac,adest,mom.tune,total)}}catch(e){console.error(e)}
 const stream=cv.captureStream(30);if(adest)adest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
 const types=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
 const mime=types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';
 const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:4e6}:{});const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 const finished=new Promise(r=>rec.onstop=r);
 const wrap=(txt,max,font)=>{x.font=font;const w=txt.split(' ');const lines=[];let l='';for(const s of w){const t=l?l+' '+s:s;if(x.measureText(t).width>max&&l){lines.push(l);l=s}else l=t}if(l)lines.push(l);return lines};
 const card=(title,sub)=>{x.fillStyle=accent;x.fillRect(0,0,W,H);x.fillStyle=ink;x.textAlign='center';const f='700 84px "Atkinson Hyperlegible",sans-serif';const ls=wrap(title,W-120,f);x.font=f;ls.forEach((l,i)=>x.fillText(l,W/2,H/2-((ls.length-1)*50)+i*100));x.font='400 40px "Atkinson Hyperlegible",sans-serif';x.globalAlpha=.85;x.fillText(sub,W/2,H/2+ls.length*60+40);x.globalAlpha=1};
 const photo=(b,k,i)=>{const im=b.img,iw=im.naturalWidth,ih=im.naturalHeight;
  const cs=Math.max(W/iw,H/ih)*1.1;x.save();x.filter='blur(28px) brightness(.6)';x.drawImage(im,(W-iw*cs)/2,(H-ih*cs)/2,iw*cs,ih*cs);x.restore();
  if(!('filter' in x)||x.filter==='none'){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H)}
  const z=1+.08*k,s=Math.min((W-40)/iw,(H-200)/ih)*z,dx=(i%2?-1:1)*20*k;
  x.drawImage(im,(W-iw*s)/2+dx,(H-ih*s)/2-30,iw*s,ih*s);
  x.fillStyle='#fff';x.textAlign='center';x.font='700 38px "Atkinson Hyperlegible",sans-serif';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=12;
  x.fillText(new Date(b.date).toLocaleDateString(LOC(),{day:'numeric',month:'long'}),W/2,H-70);x.shadowBlur=0};
 const frame=t=>{
  if(t<INTRO){card(mom.title,`${bmps.length} souvenirs${S.name?' · '+S.name:''}`);if(t>INTRO-FADE){x.globalAlpha=(t-(INTRO-FADE))/FADE;photo(bmps[0],0,0);x.globalAlpha=1}return}
  const u=t-INTRO,i=Math.floor(u/PER);
  if(i>=bmps.length){card('Avec tout notre amour','Fait avec Cap Proches');return}
  const k=(u-i*PER)/PER;photo(bmps[i],k,i);
  const left=PER-(u-i*PER);if(left<FADE){x.globalAlpha=1-left/FADE;if(i+1<bmps.length)photo(bmps[i+1],0,i+1);else card('Avec tout notre amour','Fait avec Cap Proches');x.globalAlpha=1}
 };
 try{await document.fonts.ready}catch(e){}
 frame(0);rec.start(1000);const t0=performance.now();
 await new Promise(res=>{const step=()=>{const t=(performance.now()-t0)/1000;if(stopped||t>=total){res();return}frame(t);
  const pr=document.getElementById('pr');if(pr){pr.textContent=`Création… ${Math.round(t/total*100)} %`;document.getElementById('pb').style.width=(t/total*100)+'%'}
  requestAnimationFrame(step)};requestAnimationFrame(step)});
 rec.stop();await finished;stream.getTracks().forEach(t=>t.stop());if(ac)ac.close().catch(()=>{});
 bmps.forEach(b=>URL.revokeObjectURL(b.img.src));mom.busy=false;
 if(stopped){toast('Création arrêtée');render();return}
 const type=(rec.mimeType||mime||'video/webm').split(';')[0];
 mom.result={blob:new Blob(chunks,{type}),ext:type.includes('mp4')?'mp4':'webm',thumb:toData(fit(cv,360),.7)};render();
}
function momResult(){
 const r=mom.result,url=URL.createObjectURL(r.blob);
 app.innerHTML=bar('Votre vidéo',mom.back||'moments')+`<div class="stackv"><video src="${url}" controls playsinline style="width:100%;max-height:60vh;border-radius:16px;background:#000"></video>
 <button class="btn" id="vs">${svg('share')}Envoyer (WhatsApp, Facebook…)</button>
 <button class="btn ghost" id="vk">${svg('photo')}Garder dans mon album</button>
 <button class="btn ghost" id="vr">Refaire une vidéo</button></div>`;
 const name=fileName(mom.title).replace(/\.pdf$/,'.'+r.ext);
 document.getElementById('vs').onclick=()=>shareFile(new File([r.blob],name,{type:r.blob.type}));
 document.getElementById('vk').onclick=async()=>{await put('media',{id:uid(),type:'video',blob:r.blob,thumb:r.thumb,date:Date.now()});mediaCache=null;toast('Gardée dans l\'album')};
 document.getElementById('vr').onclick=()=>{URL.revokeObjectURL(url);mom.result=null;render()};
 app.querySelector('.back').addEventListener('click',()=>{URL.revokeObjectURL(url);mom.result=null;mom.back=null},true);
}

/* Mes idées : carnets où l'on parle, écrit, dessine, s'enregistre */
const NBCOL=['#0b6e6a','#b9432a','#5a3ea6','#2d6a29','#7a5200','#2f5d9e'];
let ideeURLs=[];
const freeURLs=()=>{ideeURLs.forEach(u=>URL.revokeObjectURL(u));ideeURLs=[]};
const objURL=b=>{const u=URL.createObjectURL(b);ideeURLs.push(u);return u};
const ACTIONS=[['parler','Parler','mic','Je parle, ça s\'écrit'],['ecrire','Écrire','pen','Au clavier'],['dessiner','Dessiner','brush','Au doigt'],['voix','M\'enregistrer','wave','Garder ma voix'],['photo','Photo','cam','Une image']];
const actionBtns=()=>`<div class="tiles">${ACTIONS.map(a=>`<button class="tile" data-act="${a[0]}" style="min-height:112px"><span class="ic">${svg(a[2])}</span><b>${a[1]}</b><small>${a[3]}</small></button>`).join('')}</div>`;
function bindActions(nb){app.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>startAction(b.dataset.act,nb))}
VIEWS.idees=async()=>{
 freeURLs();const nbs=(await all('carnets')).sort((a,b)=>b.date-a.date),notes=await all('notes');
 const cnt=id=>notes.filter(n=>n.nb===id).length;
 app.innerHTML=bar('Mes idées')+`${actionBtns()}
 <div class="label">Mes carnets</div>
 <div class="stackv">${nbs.map(n=>`<button class="doc" data-go="carnet" data-p="${n.id}"><span class="dot" style="width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:${n.color};color:#fff;flex:none">${svg('book','width="30" height="30"')}</span><span><b>${esc(n.name)}</b><small>${cnt(n.id)} élément${cnt(n.id)>1?'s':''} · ${new Date(n.date).toLocaleDateString(LOC())}</small></span></button>`).join('')||`<div class="panel empty"><b>Pas encore de carnet</b>Touchez « Parler », « Dessiner »… Au moment de garder, vous donnerez un nom et ça fera un carnet.</div>`}
 <button class="btn ghost" id="newnb">${svg('plus')}Nouveau carnet</button></div>`;
 bindActions(null);
 document.getElementById('newnb').onclick=()=>nbNameSheet(null,async n=>{go('carnet',n.id)});
};
VIEWS.carnet=async()=>{
 freeURLs();const nb=(await all('carnets')).find(n=>n.id===param);if(!nb){go('idees');return}
 const notes=(await all('notes')).filter(n=>n.nb===nb.id).sort((a,b)=>a.date-b.date);
 const card=n=>{const d=new Date(n.date).toLocaleDateString(LOC(),{day:'numeric',month:'long'})+' à '+new Date(n.date).toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'});
  let body='';
  if(n.type==='texte')body=`<p style="margin:0;white-space:pre-wrap;font-size:1.05rem">${esc(n.text)}</p>`;
  if(n.type==='dessin'||n.type==='photo')body=`<img loading="lazy" decoding="async" src="${objURL(n.blob)}" alt="${n.type==='dessin'?'Dessin':'Photo'}" style="width:100%;border-radius:12px;background:#fff;display:block">`;
  if(n.type==='voix')body=`<audio controls src="${objURL(n.blob)}" style="width:100%"></audio>`;
  return `<div class="panel glass" style="padding:14px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><small style="color:var(--muted)">${d}</small><button class="mini" data-it="${n.id}">Options</button></div>${body}</div>`};
 app.innerHTML=`<div class="bar panel glass">${backBtn('idees')}<h1>${esc(nb.name)}</h1></div>
 <div class="stackv">${notes.map(card).join('')||`<div class="panel empty"><b>Carnet vide</b>Ajoutez une idée avec les boutons ci-dessous.</div>`}</div>
 <div class="label">Ajouter dans ce carnet</div>${actionBtns()}
 <div class="row" style="margin-top:14px"><button class="btn ghost" id="ren">Renommer</button><button class="btn danger" id="dnb">${svg('trash')}Supprimer</button></div>`;
 bindActions(nb.id);
 document.getElementById('ren').onclick=()=>nbNameSheet(nb,()=>render());
 document.getElementById('dnb').onclick=async()=>{if(await ask('Supprimer « '+nb.name+' » ?',`Le carnet et ses ${notes.length} élément(s) seront effacés.`,'Oui, supprimer',true)){for(const n of notes)await del('notes',n.id);await del('carnets',nb.id);toast('Carnet supprimé');go('idees')}};
 app.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>itemSheet(notes.find(n=>n.id===b.dataset.it),nb));
};
function nbNameSheet(nb,done){
 modal(`<h2>${nb?'Renommer le carnet':'Nouveau carnet'}</h2><label class="field">Son nom<input id="nbn" value="${esc(nb?nb.name:'')}" placeholder="Mes recettes, Voyage au Japon…" autocomplete="off"></label><button class="btn" id="ok">${nb?'Renommer':'Créer'}</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const i=el.querySelector('#nbn');setTimeout(()=>i.focus(),50);el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{const name=i.value.trim();if(!name){toast('Donnez-lui un nom');return}
   const n=nb||{id:uid(),date:Date.now(),color:NBCOL[Math.floor(Math.random()*NBCOL.length)]};n.name=name;await put('carnets',n);close();done(n)};
 });
}
/* Ranger une nouvelle idée : dans le carnet ouvert, sinon on choisit ou on crée */
async function fileIdea(item,nb){
 item.id=uid();item.date=Date.now();
 if(nb){item.nb=nb;await put('notes',item);toast('Ajouté au carnet');render();return}
 const nbs=(await all('carnets')).sort((a,b)=>b.date-a.date);
 modal(`<h2>Où ranger cette idée ?</h2><label class="field">Dans un nouveau carnet, nommé<input id="nbn" placeholder="Mes idées de jardin…" autocomplete="off"></label><button class="btn" id="nw">${svg('plus')}Créer ce carnet et ranger</button>
 ${nbs.length?`<p>Ou dans un carnet existant :</p><div class="stackv">${nbs.map(n=>`<button class="doc" data-nb="${n.id}"><span style="width:40px;height:40px;border-radius:12px;background:${n.color};flex:none"></span><b>${esc(n.name)}</b></button>`).join('')}</div>`:''}
 <button class="btn ghost" id="cx">Ne pas garder</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#nw').onclick=async()=>{const name=el.querySelector('#nbn').value.trim();if(!name){toast('Donnez un nom au carnet');el.querySelector('#nbn').focus();return}
   const n={id:uid(),date:Date.now(),color:NBCOL[Math.floor(Math.random()*NBCOL.length)],name};await put('carnets',n);item.nb=n.id;await put('notes',item);close();toast('Rangé dans « '+name+' »');go('carnet',n.id)};
  el.querySelectorAll('[data-nb]').forEach(b=>b.onclick=async()=>{item.nb=b.dataset.nb;const n=nbs.find(x=>x.id===item.nb);n.date=Date.now();await put('carnets',n);await put('notes',item);close();toast('Rangé dans « '+n.name+' »');go('carnet',n.id)});
 });
}
function itemSheet(n,nb){
 modal(`<h2>Cette idée</h2>${n.type==='texte'?`<button class="btn ghost" id="ed">${svg('pen')}Modifier le texte</button>`:''}
 <button class="btn ghost" id="sh">${svg('share')}Envoyer à un proche</button>
 <button class="btn ghost" id="mv">${svg('book')}Mettre dans un autre carnet</button>
 <button class="btn danger" id="rm">${svg('trash')}Supprimer</button><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  const ed=el.querySelector('#ed');if(ed)ed.onclick=()=>{close();textSheet(n.text,false,async t=>{n.text=t;await put('notes',n);render()})};
  el.querySelector('#sh').onclick=async()=>{close();if(n.type==='texte'){try{if(navigator.share){await navigator.share({title:nb.name,text:n.text});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(n.text);toast('Texte copié : collez-le dans un message')}catch(e){toast("L'envoi n'est pas possible ici")}return}
   const ext={dessin:'png',photo:'jpg',voix:(n.blob.type.includes('mp4')?'m4a':n.blob.type.includes('ogg')?'ogg':'webm')}[n.type];shareFile(new File([n.blob],fileName(nb.name).replace(/\.pdf$/,'.'+ext),{type:n.blob.type}))};
  el.querySelector('#mv').onclick=async()=>{close();await del('notes',n.id);const copy={...n};delete copy.nb;fileIdea(copy,null)};
  el.querySelector('#rm').onclick=async()=>{close();if(await ask('Supprimer ?','Cette idée sera effacée.','Oui, supprimer',true)){await del('notes',n.id);render()}};
 });
}
function startAction(a,nb){
 if(a==='parler')return textSheet('',true,t=>fileIdea({type:'texte',text:t},nb));
 if(a==='ecrire')return textSheet('',false,t=>fileIdea({type:'texte',text:t},nb));
 if(a==='dessiner')return drawPad(b=>fileIdea({type:'dessin',blob:b},nb));
 if(a==='voix')return voiceSheet(b=>fileIdea({type:'voix',blob:b},nb));
 if(a==='photo')return readFile(document.getElementById('fileCam')).then(async f=>{if(!f.length)return;try{const im=await loadImg(f[0]);const b=await toBlob(fit(im,1800),.85);URL.revokeObjectURL(im.src);fileIdea({type:'photo',blob:b},nb)}catch(e){toast("Cette photo n'a pas pu être ouverte")}});
}
/* Écrire, ou parler et ça s'écrit */
function textSheet(init,listen,done){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,on=false,base='';
 modal(`<h2>${listen?'Parlez, ça s\'écrit':'Écrire'}</h2>
 <textarea id="tx" rows="7" style="font:inherit;font-size:18px;padding:14px;border-radius:16px;border:2px solid var(--line);background:var(--bg);color:var(--ink);width:100%;resize:vertical" placeholder="${listen?'Touchez le micro et parlez…':'Écrivez ici…'}">${esc(init)}</textarea>
 <button class="btn ${listen?'':'ghost'}" id="mic">${svg('mic')}<span id="ml">${listen?'Parler':'Dicter à la voix'}</span></button>
 <div class="row"><button class="btn ghost" id="cx">Annuler</button><button class="btn" id="ok">Garder</button></div>`,(el,close)=>{
  const tx=el.querySelector('#tx'),ml=el.querySelector('#ml'),mb=el.querySelector('#mic');
  const stop=()=>{on=false;try{rec&&rec.stop()}catch(e){}ml.textContent='Parler encore';mb.classList.remove('danger')};
  const startRec=()=>{if(!SR){toast('Utilisez le micro du clavier pour dicter');tx.focus();return}
   rec=new SR();rec.lang=VLANG();rec.continuous=true;rec.interimResults=true;base=tx.value?tx.value.replace(/\s*$/,' '):'';
   rec.onresult=e=>{let fin='',tmp='';for(let i=0;i<e.results.length;i++){const r=e.results[i];(r.isFinal?(fin+=r[0].transcript):(tmp+=r[0].transcript))}const t=(fin+tmp).trim();tx.value=base+(t?t.charAt(0).toUpperCase()+t.slice(1):'')};
   rec.onerror=e=>{if(e.error==='not-allowed')toast('Autorisez le micro pour dicter');stop()};rec.onend=()=>{if(on)stop()};
   try{rec.start();on=true;ml.textContent='J\'écoute… toucher pour arrêter';mb.classList.add('danger')}catch(e){toast('La dictée ne marche pas ici')}};
  mb.onclick=()=>on?stop():startRec();
  el.querySelector('#cx').onclick=()=>{stop();close()};
  el.querySelector('#ok').onclick=()=>{stop();const t=tx.value.trim();if(!t){toast('Rien à garder pour l\'instant');return}close();done(t)};
  if(listen)setTimeout(startRec,250);
 });
}
/* Dessiner au doigt */
function drawPad(done){
 const cols=['#1b1b1b','#c8402a','#2f5d9e','#2d6a29','#e0a800','#7b3fa6'];
 const v=document.createElement('div');v.className='viewer';v.style.background='var(--bg)';
 v.innerHTML=`<div class="vtop" style="color:var(--ink)"><b style="font-size:1.2rem">Dessiner</b><span style="display:flex;gap:8px"><button id="un" style="background:var(--card);color:var(--ink);border-color:var(--line)">Annuler le trait</button></span></div>
 <canvas id="pad" style="flex:1;background:#fff;touch-action:none;margin:0 10px;border-radius:16px;border:2px solid var(--line)"></canvas>
 <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:10px">${cols.map((c,i)=>`<button data-c="${c}" aria-label="Couleur ${i+1}" style="width:44px;height:44px;flex:none;border-radius:50%;background:${c};border:4px solid ${i?'transparent':'var(--ink)'}"></button>`).join('')}<button data-w="1" style="min-width:58px;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-weight:700">Gros</button></div>
 <div class="vbar" style="background:var(--bg)"><button id="cx" style="background:var(--card);color:var(--ink);border-color:var(--line)">Annuler</button><button id="cl" style="background:var(--card);color:var(--ink);border-color:var(--line)">Tout effacer</button><button id="ok" style="background:var(--accent);color:var(--accent-ink);border-color:var(--accent)">Garder</button></div>`;
 document.body.append(v);
 const cv=v.querySelector('#pad'),x=cv.getContext('2d');let strokes=[],cur=null,col=cols[0],wide=false;
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;x.setTransform(d,0,0,d,0,0);paint()};
 const paint=()=>{x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.lineCap=x.lineJoin='round';for(const s of strokes){x.strokeStyle=s.c;x.lineWidth=s.w;x.beginPath();s.p.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(s.p.length===1)x.lineTo(s.p[0][0]+.1,s.p[0][1]);x.stroke()}};
 const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);cur={c:col,w:wide?16:6,p:[pt(e)]};strokes.push(cur);paint()};
 cv.onpointermove=e=>{if(!cur)return;cur.p.push(pt(e));paint()};
 cv.onpointerup=cv.onpointercancel=()=>{cur=null};
 v.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;v.querySelectorAll('[data-c]').forEach(z=>z.style.borderColor=z===b?'var(--ink)':'transparent')});
 const wb=v.querySelector('[data-w]');wb.onclick=()=>{wide=!wide;wb.textContent=wide?'Fin':'Gros'};
 v.querySelector('#un').onclick=()=>{strokes.pop();paint()};
 v.querySelector('#cl').onclick=()=>{strokes=[];paint()};
 v.querySelector('#cx').onclick=()=>v.remove();
 v.querySelector('#ok').onclick=()=>{if(!strokes.length){toast('Dessinez d\'abord quelque chose');return}cv.toBlob(b=>{v.remove();done(b)},'image/png')};
 requestAnimationFrame(size);
}
/* S'enregistrer */
function voiceSheet(done){
 if(!navigator.mediaDevices||!window.MediaRecorder){toast("Ce téléphone ne permet pas d'enregistrer ici");return}
 let rec=null,stream=null,chunks=[],t0=0,tick=null,blob=null;
 modal(`<h2>M'enregistrer</h2><p id="vt" style="font-size:2.4rem;font-weight:700;color:var(--ink);text-align:center">0:00</p>
 <button class="btn" id="go" style="min-height:84px;font-size:1.2rem">${svg('mic')}<span id="gl">Commencer</span></button><audio id="au" controls class="hidden" style="width:100%"></audio>
 <div class="row"><button class="btn ghost" id="cx">Annuler</button><button class="btn" id="ok" disabled style="opacity:.5">Garder</button></div>`,(el,close)=>{
  const gl=el.querySelector('#gl'),gb=el.querySelector('#go'),vt=el.querySelector('#vt'),ok=el.querySelector('#ok'),au=el.querySelector('#au');
  const end=()=>{clearInterval(tick);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null};
  gb.onclick=async()=>{
   if(rec&&rec.state==='recording'){rec.stop();return}
   try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Autorisez le micro pour vous enregistrer');return}
   chunks=[];const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
   rec=new MediaRecorder(stream,mt?{mimeType:mt}:{});rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   rec.onstop=()=>{end();blob=new Blob(chunks,{type:(rec.mimeType||'audio/webm').split(';')[0]});au.src=URL.createObjectURL(blob);au.classList.remove('hidden');gl.textContent='Recommencer';gb.classList.remove('danger');ok.disabled=false;ok.style.opacity=1};
   rec.start();t0=Date.now();gl.textContent='Arrêter';gb.classList.add('danger');au.classList.add('hidden');ok.disabled=true;ok.style.opacity=.5;
   tick=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);vt.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},250)};
  el.querySelector('#cx').onclick=()=>{if(rec&&rec.state==='recording')rec.onstop=null,rec.stop();end();close()};
  ok.onclick=()=>{if(!blob)return;close();done(blob)};
 });
}

/* Un micro sur chaque champ où l'on écrit : on parle, ça s'écrit */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let dictRec=null;
function micUp(root){if(!SRC||!root.querySelectorAll)return;
 root.querySelectorAll('input:not([type]),input[type=text],input[type=search],textarea').forEach(inp=>{
  if(inp.dataset.mic||inp.id==='tx'||inp.id==='ct'||inp.closest('[data-nomic]')||/tel|numeric|url|email|decimal/.test(inp.inputMode||''))return;
  inp.dataset.mic=1;const w=document.createElement('span');w.className='micw';inp.parentNode.insertBefore(w,inp);w.append(inp);
  const b=document.createElement('button');b.type='button';b.className='micb';b.setAttribute('aria-label','Dicter');b.innerHTML=svg('mic');w.append(b);
  b.onclick=e=>{e.preventDefault();e.stopPropagation();dictate(inp,b)}})}
function dictate(inp,b){
 if(dictRec){const was=dictRec._b;try{dictRec.stop()}catch(e){}dictRec=null;if(was===b)return}
 const r=new SRC();r.lang=VLANG();r.interimResults=true;r.continuous=inp.tagName==='TEXTAREA';r._b=b;dictRec=r;
 const base=inp.value?inp.value.replace(/\s*$/,' '):'';
 r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;t=t.trim();if(!base&&t)t=t.charAt(0).toUpperCase()+t.slice(1);inp.value=base+t;inp.dispatchEvent(new Event('input',{bubbles:true}))};
 r.onerror=e=>{if(e.error==='not-allowed')toast('Autorisez le micro pour dicter')};
 r.onend=()=>{b.classList.remove('on');if(dictRec===r)dictRec=null;inp.dispatchEvent(new Event('change',{bubbles:true}))};
 try{r.start();b.classList.add('on');toast('Parlez, ça s\'écrit')}catch(e){toast('La dictée ne marche pas ici');dictRec=null}}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1)micUp(n)})}).observe(document.body,{childList:true,subtree:true});

/* Dire puis valider : dictée courte avec repli clavier */
function voiceAsk(title,hint,ph,done){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,on=false;
 modal(`<h2>${esc(title)}</h2><p>${esc(hint)}</p><input id="va" placeholder="${esc(ph)}" autocomplete="off" style="font:inherit;font-size:20px;min-height:60px;padding:10px 14px;border-radius:16px;border:2px solid var(--line);background:var(--bg);color:var(--ink)">
 <button class="btn" id="vm" style="min-height:84px;font-size:1.2rem">${svg('mic')}<span id="vl">Parler</span></button>
 <div class="row"><button class="btn ghost" id="cx">Annuler</button><button class="btn" id="ok">Valider</button></div>`,(el,close)=>{
  const inp=el.querySelector('#va'),vl=el.querySelector('#vl'),vm=el.querySelector('#vm');
  const stop=()=>{on=false;try{rec&&rec.stop()}catch(e){}vl.textContent='Parler';vm.classList.remove('danger')};
  const fin=()=>{stop();const t=inp.value.trim();if(!t){toast('Dites ou tapez quelque chose');return}close();done(t)};
  const start=()=>{if(!SR){toast('Utilisez le micro du clavier');inp.focus();return}
   rec=new SR();rec.lang=VLANG();rec.interimResults=true;rec.continuous=false;
   rec.onresult=e=>{let t='',final=false;for(let i=0;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal)final=true}inp.value=t.trim();if(final&&t.trim())setTimeout(fin,600)};
   rec.onerror=e=>{if(e.error==='not-allowed')toast('Autorisez le micro');stop()};rec.onend=()=>{if(on)stop()};
   try{rec.start();on=true;vl.textContent='J\'écoute…';vm.classList.add('danger')}catch(e){toast('La voix ne marche pas ici')}};
  vm.onclick=()=>on?stop():start();el.querySelector('#cx').onclick=()=>{stop();close()};el.querySelector('#ok').onclick=fin;
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')fin()});
  setTimeout(start,250);
 });
}
function openOut(url){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()}

/* Musique */
const MUSIC={ytmusic:['YouTube Music',q=>'https://music.youtube.com/search?q='+encodeURIComponent(q)],spotify:['Spotify',q=>'https://open.spotify.com/search/'+encodeURIComponent(q)],deezer:['Deezer',q=>'https://www.deezer.com/search/'+encodeURIComponent(q)],youtube:['YouTube',q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q)]};
/* J'ai oublié : chercher chez soi d'abord, puis demander */
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const STOP=new Set('les des une est que qui quoi quand comment pourquoi mon mes mon ma ton tes son ses sur dans pour avec pas plus elle il ils elles nous vous ai as avait suis etait cest quel quelle quels quelles ou oublie rappelle moi me dit dire faut fait'.split(' '));
async function searchHome(q){
 const words=norm(q).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w));if(!words.length)return[];
 const hit=t=>{const n=norm(t);return words.filter(w=>n.includes(w)).length};
 const out=[];const nbs=await all('carnets'),notes=await all('notes'),docs=await all('docs');
 notes.filter(n=>n.type==='texte').forEach(n=>{const s=hit(n.text);if(s){const nb=nbs.find(b=>b.id===n.nb);out.push({s,kind:'note',title:n.text,sub:'Carnet « '+(nb?nb.name:'?')+' »',go:['carnet',n.nb]})}});
 nbs.forEach(b=>{const s=hit(b.name);if(s)out.push({s:s+.5,kind:'carnet',title:b.name,sub:'Carnet',go:['carnet',b.id]})});
 docs.forEach(d=>{const f=FOLDERS.find(x=>x[0]===d.folder);const s=hit(d.name+' '+(f?f[1]:''));if(s)out.push({s,kind:'doc',title:d.name,sub:'Papier · '+(f?f[1]:''),go:['dossier',d.folder]})});
 S.contacts.forEach(c=>{const s=hit(c.name);if(s)out.push({s:s+1,kind:'tel',title:c.name,sub:'Appeler · '+c.tel,tel:c.tel})});
 return out.sort((a,b)=>b.s-a.s).slice(0,6);
}
let lastQ='';
VIEWS.oubli=async()=>{
 const res=lastQ?await searchHome(lastQ):[];
 app.innerHTML=bar("J'ai oublié")+`<button class="btn" id="say" style="min-height:96px;font-size:1.25rem">${svg('mic')}${lastQ?'Poser une autre question':'Poser ma question'}</button>
 <p class="note" style="margin:6px 4px 12px">« Où j'ai noté le code du portail ? », « C'est quand le docteur ? », « Comment on fait le rougail saucisse ? »</p>
 ${lastQ?`<div class="panel glass sec"><h2>« ${esc(lastQ)} »</h2>
 ${res.length?`<p class="hint">Trouvé dans vos affaires :</p><div class="stackv">${res.map((r,i)=>r.kind==='tel'?`<a class="doc" href="${telHref(r.tel)}"><span class="av" style="width:48px;height:48px;font-size:1rem">${svg('phone','width="24" height="24"')}</span><span><b>${esc(r.title)}</b><small>${esc(r.sub)}</small></span></a>`:`<button class="doc" data-r="${i}"><span class="av" style="width:48px;height:48px;font-size:1rem">${svg(r.kind==='doc'?'folder':'book','width="24" height="24"')}</span><span><b>${esc(r.title.length>90?r.title.slice(0,90)+'…':r.title)}</b><small>${esc(r.sub)}</small></span></button>`).join('')}</div>`:`<p class="hint">Rien trouvé dans vos carnets et vos papiers.</p>`}
 <div class="stackv" style="margin-top:12px"><a class="btn" href="https://www.google.com/search?q=${encodeURIComponent(lastQ)}" target="_blank" rel="noopener">${svg('eye')}Demander à Google</a>
 <a class="btn ghost" href="${GEM}">${svg('mic')}Parler à Gemini</a>
 <button class="btn ghost" id="memo">${svg('book')}Le noter dans mon pense-bête</button></div></div>`:''}
 <div class="panel glass sec"><h2>Pour ne plus oublier</h2><p class="hint">Dites ce qu'il faut retenir : « mes lunettes de rechange sont dans le tiroir de la cuisine ». Ça va dans le carnet Pense-bête, et vous le retrouverez ici.</p>
 <div class="row"><button class="btn ghost" id="keep">${svg('pen')}Retenir</button><button class="btn ghost" data-go="pensebete">${svg('book')}Mon pense-bête</button></div></div>`;
 document.getElementById('say').onclick=()=>voiceAsk('Votre question','Parlez, comme à quelqu\'un.','Où j\'ai mis…',q=>{lastQ=q;render()});
 const memo=t=>async()=>{let nb=(await all('carnets')).find(b=>norm(b.name)==='pense-bete');if(!nb){nb={id:uid(),name:'Pense-bête',date:Date.now(),color:NBCOL[0]};await put('carnets',nb)}await put('notes',{id:uid(),nb:nb.id,type:'texte',text:t,date:Date.now()});toast('Noté dans le Pense-bête')};
 const mb=document.getElementById('memo');if(mb)mb.onclick=memo(lastQ);
 document.getElementById('keep').onclick=()=>voiceAsk('Qu\'est-ce qu\'il faut retenir ?','Dites-le simplement.','Mes lunettes sont…',t=>memo(t)());
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=res[+b.dataset.r];go(r.go[0],r.go[1])});
};

/* Pense-bête : accès direct */
async function penseBete(create){let nb=(await all('carnets')).find(b=>norm(b.name)==='pense-bete');if(!nb&&create){nb={id:uid(),name:'Pense-bête',date:Date.now(),color:NBCOL[0]};await put('carnets',nb)}return nb}
VIEWS.pensebete=async()=>{
 freeURLs();const nb=await penseBete(false);const notes=nb?(await all('notes')).filter(n=>n.nb===nb.id).sort((a,b)=>b.date-a.date):[];
 app.innerHTML=bar('Pense-bête')+`<button class="btn" id="keep" style="min-height:96px;font-size:1.25rem;margin-bottom:12px">${svg('mic')}Retenir quelque chose</button>
 <div class="stackv">${notes.map(n=>`<div class="panel glass" style="padding:16px"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><p style="margin:0;font-size:1.15rem;white-space:pre-wrap">${n.type==='texte'?esc(n.text):n.type==='voix'?`<audio controls src="${objURL(n.blob)}"></audio>`:`<img loading="lazy" decoding="async" src="${objURL(n.blob)}" alt="" style="max-width:100%;border-radius:10px">`}</p><button class="mini" data-del="${n.id}" aria-label="Effacer">${svg('trash','width="22" height="22"')}</button></div><small style="color:var(--muted)">${new Date(n.date).toLocaleDateString(LOC(),{day:'numeric',month:'long'})}</small></div>`).join('')||`<div class="panel empty"><b>Rien à retenir pour l'instant</b>Touchez le gros bouton et dites par exemple « mes lunettes de rechange sont dans le tiroir de la cuisine ».</div>`}</div>`;
 document.getElementById('keep').onclick=()=>voiceAsk('Qu\'est-ce qu\'il faut retenir ?','Dites-le simplement.','Mes lunettes sont…',async t=>{const b=await penseBete(true);await put('notes',{id:uid(),nb:b.id,type:'texte',text:t,date:Date.now()});toast('Noté');render()});
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(await ask('Effacer ?','Cette note sera effacée.','Oui, effacer',true)){await del('notes',b.dataset.del);render()}});
};

/* Ma musique : la playlist de la famille, jouée dans l'appli, sans pub */
const player=new Audio();player.preload='auto';let queue=[],qi=0;
function songName(f){let n=f.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').replace(/^\d+[\s.-]+/,'').trim();const p=n.split(/\s+-\s+/);return p.length>1?{artist:p[0].trim(),title:p.slice(1).join(' - ').trim()}:{artist:'',title:n}}
async function addSongs(files){if(!files.length)return;let n=0;for(const f of files){if(!f.type.startsWith('audio')&&!/\.(mp3|m4a|aac|ogg|wav|flac)$/i.test(f.name))continue;const s=songName(f);await put('songs',{id:uid(),title:s.title,artist:s.artist,blob:f,date:Date.now()});n++}toast(n?`${n} musique${n>1?'s':''} ajoutée${n>1?'s':''}`:'Aucune musique reconnue');render()}
function playQueue(list,start=0){if(!list.length)return;queue=list;qi=start;playCur()}
function playCur(){const s=queue[qi];if(!s)return;if(player.src)URL.revokeObjectURL(player.src);player.src=URL.createObjectURL(s.blob);player.play().catch(()=>toast('Touchez ▶ pour lancer'));if('mediaSession' in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:s.title,artist:s.artist||''});navigator.mediaSession.setActionHandler('nexttrack',()=>step(1));navigator.mediaSession.setActionHandler('previoustrack',()=>step(-1))}catch(e){}}drawPlayer()}
function step(d){if(!queue.length)return;qi=(qi+d+queue.length)%queue.length;playCur()}
player.addEventListener('ended',()=>step(1));player.addEventListener('play',drawPlayer);player.addEventListener('pause',drawPlayer);
function drawPlayer(){let p=document.getElementById('plr');const s=queue[qi];if(!s){if(p)p.remove();document.body.classList.remove('playing');return}
 if(!p){p=document.createElement('div');p.id='plr';p.className='player panel';document.body.append(p)}
 p.innerHTML=`<div class="pt"><b>${esc(s.title)}</b><small>${esc(s.artist||'Ma musique')}</small></div><div class="pc"><button data-pl="-1" aria-label="Précédente">${svg('prev')}</button><button data-pl="0" class="main" aria-label="${player.paused?'Lecture':'Pause'}">${svg(player.paused?'play':'pause')}</button><button data-pl="1" aria-label="Suivante">${svg('next')}</button><button data-pl="x" aria-label="Arrêter">${svg('stop')}</button></div>`;
 p.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const v=b.dataset.pl;if(v==='0'){player.paused?player.play():player.pause()}else if(v==='x'){player.pause();queue=[];drawPlayer()}else step(+v)});
 document.body.classList.add('playing');
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
async function findSongs(q){const songs=await all('songs');const w=norm(q).split(/[^a-z0-9]+/).filter(x=>x.length>1&&!STOP.has(x)&&!['musique','chanson','chansons','mets','met','joue','ecouter','veux','album','playlist'].includes(x));if(!w.length)return shuffle(songs);return songs.map(s=>({s,k:w.filter(x=>norm(s.title+' '+s.artist).includes(x)).length})).filter(x=>x.k).sort((a,b)=>b.k-a.k).map(x=>x.s)}
async function playMusic(q){
 q=q.trim();if(!q)return;const hits=await findSongs(q);
 if(hits.length){playQueue(hits);toast('Je joue : '+hits[0].title);return}
 const m=MUSIC[S.music]||MUSIC.ytmusic;
 modal(`<h2>Pas dans votre musique</h2><p>« ${esc(q)} » n'est pas encore dans la musique de la famille. Vous pouvez demander à un proche de l'ajouter, ou chercher sur internet (il peut y avoir de la publicité).</p><button class="btn ghost" id="web">${svg('eye')}Chercher sur ${m[0]}</button><button class="btn" id="cx">D'accord</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#web').onclick=()=>{close();openOut(m[1](q))}});
}
VIEWS.musique=async()=>{
 const songs=(await all('songs')).sort((a,b)=>(a.artist+a.title).localeCompare(b.artist+b.title,'fr'));
 const artists=[...new Set(songs.map(s=>s.artist).filter(Boolean))];
 app.innerHTML=bar('Musique')+`<button class="btn" id="say" style="min-height:96px;font-size:1.25rem;margin-bottom:10px">${svg('mic')}Dire ce que je veux écouter</button>
 ${songs.length?`<button class="btn ghost" id="all" style="margin-bottom:12px">${svg('play')}Tout écouter au hasard</button>`:''}
 ${artists.length?`<div class="label">Mes chanteurs</div><div class="tiles">${artists.map(a=>`<button class="tile" data-ar="${esc(a)}" style="min-height:92px"><span class="ic" style="width:44px;height:44px">${svg('music')}</span><b>${esc(a)}</b></button>`).join('')}</div>`:''}
 <div class="label">Ma musique (${songs.length})</div>
 <div class="stackv">${songs.map((s,i)=>`<button class="doc" data-si="${i}"><span class="av" style="width:48px;height:48px">${svg('play','width="22" height="22"')}</span><span><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></span></button>`).join('')||`<div class="panel empty"><b>Pas encore de musique</b>Un proche ajoute ici les chansons préférées (fichiers MP3). Elles se jouent dans l'appli, sans publicité ni abonnement.</div>`}</div>
 <button class="btn ghost" id="addm" style="margin-top:14px">${svg('plus')}Ajouter des musiques</button>
 <p class="note">Astuce pour le proche : nommez les fichiers « Chanteur - Titre.mp3 », l'appli les range toute seule.</p>`;
 document.getElementById('say').onclick=()=>voiceAsk('Qu\'est-ce qu\'on écoute ?','Dites un chanteur, une chanson ou « au hasard ».','Johnny, séga…',playMusic);
 const al=document.getElementById('all');if(al)al.onclick=()=>playQueue(shuffle(songs));
 app.querySelectorAll('[data-si]').forEach(b=>b.onclick=()=>playQueue(songs,+b.dataset.si));
 app.querySelectorAll('[data-ar]').forEach(b=>b.onclick=()=>playQueue(songs.filter(s=>s.artist===b.dataset.ar)));
 document.getElementById('addm').onclick=async()=>addSongs(await readFile(document.getElementById('fileMusic')));
};

/* Scanner */
let scan={pages:[],cur:null,mode:'auto',rot:0};
VIEWS.scanner=async()=>{
 if(scan.cur)return scanEdit();
 const pg=scan.pages;
 app.innerHTML=bar('Scanner un papier')+`<div class="stackv">
 ${pg.length?`<div class="panel glass" style="padding:12px"><b>${pg.length} page${pg.length>1?'s':''} prête${pg.length>1?'s':''}</b><div class="pages">${pg.map((p,i)=>`<div class="page"><img loading="lazy" decoding="async" src="${p.thumb}" alt="Page ${i+1}"><span>${i+1}</span></div>`).join('')}</div></div>`:
 `<div class="panel empty"><b>Posez le papier à plat</b>sur une table bien éclairée, puis prenez la photo d'au-dessus, la feuille entière dans l'écran.</div>`}
 <button class="btn" id="shoot">${svg('cam')}${pg.length?'Ajouter une page':'Prendre la photo'}</button>
 ${pg.length?`<button class="btn ghost" id="done">${svg('folder')}Ranger le document</button><button class="btn danger" id="reset">${svg('trash')}Tout recommencer</button>`:`<button class="btn ghost" id="pick">${svg('photo')}Choisir une photo déjà prise</button>`}
 </div>`;
 document.getElementById('shoot').onclick=async()=>startPage(await readFile(document.getElementById('fileScan')));
 const pk=document.getElementById('pick');if(pk)pk.onclick=async()=>startPage(await readFile(document.getElementById('fileScanPick')));
 const dn=document.getElementById('done');if(dn)dn.onclick=fileSheet;
 const rs=document.getElementById('reset');if(rs)rs.onclick=async()=>{if(await ask('Tout recommencer ?','Les pages prises seront effacées.','Oui, effacer',true)){scan.pages=[];render()}};
};
async function startPage(files){if(!files.length)return;try{const im=await loadImg(files[0]);scan.cur=fit(im,2200);URL.revokeObjectURL(im.src);scan.mode='auto';scan.rot=0;render()}catch(e){toast("Cette photo n'a pas pu être ouverte")}}
function processed(){
 const src=scan.cur,r=scan.rot%360,sw=r%180?src.height:src.width,sh=r%180?src.width:src.height;
 const c=document.createElement('canvas');c.width=sw;c.height=sh;const x=c.getContext('2d',{willReadFrequently:true});
 x.translate(sw/2,sh/2);x.rotate(r*Math.PI/180);x.drawImage(src,-src.width/2,-src.height/2);x.setTransform(1,0,0,1,0,0);
 if(scan.mode==='orig')return c;
 const d=x.getImageData(0,0,sw,sh),p=d.data,h=new Uint32Array(256);
 for(let i=0;i<p.length;i+=16)h[(p[i]*77+p[i+1]*151+p[i+2]*28)>>8]++;
 let tot=0;for(const v of h)tot+=v;let lo=0,hi=255,acc=0;
 for(let i=0;i<256;i++){acc+=h[i];if(acc>tot*.02){lo=i;break}}acc=0;
 for(let i=255;i>=0;i--){acc+=h[i];if(acc>tot*.06){hi=i;break}}
 if(hi-lo<30){lo=Math.max(0,lo-15);hi=Math.min(255,hi+15)}
 const lut=new Uint8ClampedArray(256);for(let i=0;i<256;i++){let t=(i-lo)/(hi-lo);t=Math.max(0,Math.min(1,t));if(scan.mode==='nb'){t=Math.pow(t,1.35);t=t>.82?1:t*1.05}lut[i]=t*255}
 if(scan.mode==='nb'){for(let i=0;i<p.length;i+=4){const g=lut[(p[i]*77+p[i+1]*151+p[i+2]*28)>>8];p[i]=p[i+1]=p[i+2]=g}}
 else{for(let i=0;i<p.length;i+=4){p[i]=lut[p[i]];p[i+1]=lut[p[i+1]];p[i+2]=lut[p[i+2]]}}
 x.putImageData(d,0,0);return c;
}
function scanEdit(){
 const c=processed();
 app.innerHTML=bar('Vérifier la page','scanner')+`<div class="stackv"><img class="preview" src="${toData(c,.7)}" alt="Aperçu de la page">
 <div class="seg" role="group" aria-label="Rendu">${[['auto','Couleur nette'],['nb','Noir et blanc'],['orig','Photo telle quelle']].map(m=>`<button data-m="${m[0]}" aria-pressed="${scan.mode===m[0]}">${m[1]}</button>`).join('')}</div>
 <button class="btn ghost" id="rot">${svg('rot')}Tourner la page</button>
 <div class="row"><button class="btn danger" id="redo">Reprendre</button><button class="btn" id="ok">C'est bon</button></div></div>`;
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{scan.mode=b.dataset.m;scanEdit()});
 document.getElementById('rot').onclick=()=>{scan.rot+=90;scanEdit()};
 document.getElementById('redo').onclick=()=>{scan.cur=null;render()};
 document.getElementById('ok').onclick=async()=>{const blob=await toBlob(c,.82);scan.pages.push({blob,w:c.width,h:c.height,thumb:toData(fit(c,300),.7)});scan.cur=null;render()};
}
function fileSheet(){
 let folder='divers';
 const d=new Date();const def='Document du '+d.toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'});
 modal(`<h2>Où ranger ce papier ?</h2><div class="folders">${FOLDERS.map(f=>`<button class="folder${f[0]===folder?' sel':''}" data-f="${f[0]}"><span class="dot" style="background:${f[4]}">${svg(f[3])}</span><b>${f[1]}</b></button>`).join('')}</div>
 <label class="field">Son nom<input id="dn" value="${esc(def)}" autocomplete="off"></label><button class="btn" id="sv">${svg('folder')}Ranger</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{folder=b.dataset.f;el.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('sel',x===b))});
  el.querySelector('#cx').onclick=close;
  el.querySelector('#sv').onclick=async()=>{const name=el.querySelector('#dn').value.trim()||def;
   try{await put('docs',{id:uid(),folder,name,date:Date.now(),pages:scan.pages.map(p=>({blob:p.blob,w:p.w,h:p.h})),thumb:scan.pages[0].thumb});scan.pages=[];close();toast('Rangé dans « '+FOLDERS.find(f=>f[0]===folder)[1]+' »');go('dossier',folder)}catch(e){toast("Pas assez de place pour enregistrer")}};
 });
}

/* PDF (images JPEG, une par page) */
async function makePdf(pages){
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const obj=(n,body)=>{offs[n]=len;push(`${n} 0 obj\n`);body();push('\nendobj\n')};
 push(new Uint8Array([37,80,68,70,45,49,46,52,10,37,226,227,207,211,10]));
 const n=pages.length,kids=pages.map((_,i)=>`${3+i*3} 0 R`).join(' ');
 obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));
 obj(2,()=>push(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`));
 for(let i=0;i<n;i++){const p=pages[i],W=595,H=Math.round(595*p.h/p.w),b=new Uint8Array(await p.blob.arrayBuffer()),pn=3+i*3;
  obj(pn,()=>push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${pn+2} 0 R >> >> /Contents ${pn+1} 0 R >>`));
  const cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
  obj(pn+1,()=>push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  obj(pn+2,()=>{push(`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>\nstream\n`);push(b);push('\nendstream')});
 }
 const total=3+n*3,xref=len;let t=`xref\n0 ${total}\n0000000000 65535 f \n`;
 for(let i=1;i<total;i++)t+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 push(t+`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
 return new Blob(parts,{type:'application/pdf'});
}
// Exporter au choix : un PDF, ou une image JPEG par page (PNG pour une seule page nette)
async function shareFiles(files){try{if(navigator.canShare&&navigator.canShare({files})){await navigator.share({files,title:files[0].name});return}}catch(e){if(e.name==='AbortError')return}for(const f of files){await shareFile(f);await new Promise(r=>setTimeout(r,400))}}
async function exportFiles(name,pages,fmt){const base=fileName(name).replace(/\.pdf$/,'');if(fmt==='pdf')return[new File([await makePdf(pages)],base+'.pdf',{type:'application/pdf'})];
 const out=[];for(let i=0;i<pages.length;i++){const p=pages[i];let b=p.blob;if(fmt==='png'){const im=await loadImg(p.blob);const c=document.createElement('canvas');c.width=p.w;c.height=p.h;c.getContext('2d').drawImage(im,0,0);URL.revokeObjectURL(im.src);b=await new Promise(r=>c.toBlob(r,'image/png'))}
  out.push(new File([b],base+(pages.length>1?'-page-'+(i+1):'')+(fmt==='png'?'.png':'.jpg'),{type:fmt==='png'?'image/png':'image/jpeg'}))}return out}
function exportSheet(name,getPages){modal(`<h2>${esc(trS('Envoyer ou enregistrer'))}</h2><p class="hint">${esc(trS('Choisissez le format.'))}</p><div class="stackv"><button class="btn" data-fmt="pdf">📄 <span>PDF<small>${esc(trS('Un seul fichier, le plus demandé'))}</small></span></button><button class="btn ghost" data-fmt="jpg">🖼️ <span>${esc(trS('Images JPEG'))}<small>${esc(trS('Une image par page, légère'))}</small></span></button><button class="btn ghost" data-fmt="png">🖼️ <span>${esc(trS('Images PNG'))}<small>${esc(trS('Une image par page, très nette'))}</small></span></button></div><button class="btn ghost" id="cx">${esc(trS('Annuler'))}</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;
 el.querySelectorAll('[data-fmt]').forEach(b=>b.onclick=async()=>{close();toast(trS('Préparation…'));const pages=await getPages();if(!pages.length){toast(trS('Rien à envoyer'));return}shareFiles(await exportFiles(name,pages,b.dataset.fmt))})})}
const fileName=s=>(s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')||'document')+'.pdf';

/* Papiers */
VIEWS.papiers=async()=>{
 const docs=await all('docs');const count=f=>docs.filter(d=>d.folder===f).length;
 app.innerHTML=bar('Mes papiers')+`<div class="folders">${FOLDERS.map(f=>`<button class="folder" data-go="dossier" data-p="${f[0]}"><span class="dot" style="background:${f[4]}">${svg(f[3])}</span><b>${f[1]}</b><small>${count(f[0])?count(f[0])+' papier'+(count(f[0])>1?'s':''):f[2]}</small></button>`).join('')}</div>
 <button class="btn" data-go="scanner" style="margin-top:14px">${svg('scan')}Scanner un nouveau papier</button>`;
};
VIEWS.dossier=async()=>{
 const f=FOLDERS.find(x=>x[0]===param)||FOLDERS[5];
 const docs=(await all('docs')).filter(d=>d.folder===f[0]).sort((a,b)=>b.date-a.date);
 app.innerHTML=bar(f[1],'papiers')+`<div class="stackv">${docs.map(d=>`<button class="doc" data-id="${d.id}"><span class="pv" style="background-image:url('${d.thumb}')"></span><span><b>${esc(d.name)}</b><small>${new Date(d.date).toLocaleDateString(LOC())} · ${d.pages.length} page${d.pages.length>1?'s':''}</small></span></button>`).join('')||`<div class="panel empty"><b>Ce dossier est vide</b>Les papiers scannés et rangés ici apparaîtront dans cette liste.</div>`}</div>`;
 app.querySelectorAll('.doc').forEach(b=>b.onclick=()=>{const d=docs.find(x=>x.id===b.dataset.id);docSheet(d)});
};
function docSheet(d){
 const urls=d.pages.map(p=>URL.createObjectURL(p.blob));
 const m=modal(`<h2>${esc(d.name)}</h2><p>${new Date(d.date).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})} · ${FOLDERS.find(f=>f[0]===d.folder)[1]}</p>
 <div class="pages">${urls.map((u,i)=>`<div class="page"><img loading="lazy" decoding="async" src="${u}" alt="Page ${i+1}" style="height:240px"><span>${i+1}</span></div>`).join('')}</div>
 <button class="btn" id="sh">${svg('share')}Envoyer ou enregistrer</button>
 <label class="field">Changer de dossier<select id="mv">${FOLDERS.map(f=>`<option value="${f[0]}"${f[0]===d.folder?' selected':''}>${f[1]}</option>`).join('')}</select></label>
 <div class="row"><button class="btn danger" id="dl">${svg('trash')}Supprimer</button><button class="btn ghost" id="cl">Fermer</button></div>`,(el,close)=>{
  const fin=()=>{urls.forEach(u=>URL.revokeObjectURL(u));close()};
  el.querySelector('#cl').onclick=fin;
  el.querySelector('#sh').onclick=()=>exportSheet(d.name,async()=>d.pages);
  el.querySelector('#mv').onchange=async e=>{d.folder=e.target.value;await put('docs',d);fin();toast('Déplacé');render()};
  el.querySelector('#dl').onclick=async()=>{fin();if(await ask('Supprimer ce papier ?','Il sera effacé de ce téléphone.','Oui, supprimer',true)){await del('docs',d.id);toast('Supprimé');render()}};
 });
 m.addEventListener('click',e=>{if(e.target===m)urls.forEach(u=>URL.revokeObjectURL(u))});
}

/* Aide */
function helpSheet(){
 modal(`<h2>Besoin d'aide ?</h2><a class="btn" href="${telHref(S.help.tel)}">${svg('phone')}Appeler ${esc(S.help.name||'mon proche')}</a>
 <button class="btn ghost" id="pos">${svg('pin')}Envoyer ma position à ${esc(S.help.name||'mon proche')}</button>
 <a class="btn danger" href="tel:112">${svg('sos')}Urgences 112</a><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#pos').onclick=()=>{
   const send=txt=>{const sep=isIOS?'&':'?';location.href=`sms:${String(S.help.tel).replace(/[^\d+]/g,'')}${sep}body=${encodeURIComponent(txt)}`};
   const base=`Bonjour ${S.help.name||''}, c'est ${S.name||'moi'}, j'ai besoin d'aide.`;
   if(!navigator.geolocation){send(base);return}
   toast('Je cherche où vous êtes…');
   navigator.geolocation.getCurrentPosition(p=>send(`${base} Je suis ici : https://maps.google.com/?q=${p.coords.latitude.toFixed(5)},${p.coords.longitude.toFixed(5)}`),()=>send(base),{enableHighAccuracy:true,timeout:9000,maximumAge:60000});
  };
 });
}

/* Verrou des réglages */
function lock(){
 let code='';
 modal(`<h2>Réglages</h2><p>Tapez le code à 4 chiffres. Ce sont vos proches qui le connaissent.</p><div class="dots">${'<i></i>'.repeat(4)}</div>
 <div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-k="${k}">${k}</button>`).join('')}</div><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const dots=[...el.querySelectorAll('.dots i')];const show=()=>dots.forEach((d,i)=>d.classList.toggle('on',i<code.length));
  el.querySelector('#cx').onclick=close;
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='⌫')code=code.slice(0,-1);else if(code.length<4)code+=k;show();
   if(code.length===4){if(code===S.code){unlocked=true;close();go('reglages')}else{toast('Ce n\'est pas le bon code');code='';setTimeout(show,250)}}});
 });
}

/* Réglages */
VIEWS.reglages=async()=>{
 const first=!S.setup;
 app.innerHTML=`${first?`<div class="welcome"><h2>Bienvenue dans Cap Proches</h2><p>Réglez l'écran pour votre parent : son prénom, ses couleurs et ses proches. Vous pourrez tout changer plus tard avec le code (au départ : 1234).</p></div>`:bar('Réglages')}
 <div class="sec panel"><h2>Taille de l'écran</h2><p class="hint">Touchez pour essayer. Sobre pour ceux qui voient bien, plus grand pour ceux qui voient moins bien.</p><div class="sizes">${[['compact','Compact',14],['normal','Normal',17],['grand','Grand',20],['tres','Très grand',23],['enorme','Énorme',27]].map(z=>`<button data-sz="${z[0]}" aria-pressed="${S.size===z[0]}"><b style="font-size:${z[2]}px">Aa</b><small>${z[1]}</small></button>`).join('')}</div></div>
 <div class="sec panel"><h2>Pour qui ?</h2><p class="hint">Affiché en haut : « Bonjour Maman ».</p><label class="field">Prénom ou surnom<input id="nm" value="${esc(S.name)}" placeholder="Maman" autocomplete="off"></label>
  ${first?'':`<h2 style="margin-top:14px">Notre famille</h2><p class="hint">Le nom et l'emblème de la famille, en haut de l'accueil.</p><button class="btn ghost" id="emb">${svg('arbre')}Nom et emblème de la famille</button>`}<button class="btn ghost" id="rgn">${svg('monde')}Pays et langues : ${esc(REG().n)}</button></div>
 <div class="sec panel"><h2>Style de l'appli</h2><p class="hint">L'allure générale de tous les écrans. Touchez pour essayer.</p><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['sanctuaire','Sanctuaire, crème et or'],['lumiere','Lumière, lever de soleil'],['nuit','Nuit, bleu nuit et or'],['classique','Classique, mes couleurs']].map(k=>`<button data-sty="${k[0]}" aria-pressed="${(S.style||'sanctuaire')===k[0]}">${k[1]}</button>`).join('')}</div></div>
 <div class="sec panel"><h2>Police d'écriture</h2><p class="hint">La forme des lettres. Touchez pour essayer.</p><div class="fonts">${FONTS.map(f=>`<button data-fnt="${f[0]}" aria-pressed="${(S.font||'auto')===f[0]}"><b style="${f[2]}">Bonjour</b><small>${f[1]}</small></button>`).join('')}</div>
  <h2 style="margin-top:16px">Épaisseur du texte</h2><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-bld="0" aria-pressed="${!S.bold}">Normale</button><button data-bld="1" aria-pressed="${!!S.bold}" style="font-weight:700">Plus épaisse</button></div></div>
 <div class="sec panel" id="colp" ${(S.style||'sanctuaire')==='classique'?'':'hidden'}><h2>Couleurs</h2><p class="hint">Touchez un thème pour l'essayer.</p><div class="swatches">${SKINS.map(s=>`<button class="sw" data-sk="${s[0]}" aria-pressed="${S.skin===s[0]}"><i style="background:linear-gradient(135deg,${s[3]} 50%,${s[2]} 50%)"></i>${s[1]}</button>`).join('')}</div></div>
 <div class="sec panel"><h2>Fond d'écran</h2><p class="hint">Une photo de famille derrière les boutons.</p><div class="seg" style="grid-template-columns:repeat(${bgURL?3:2},minmax(0,1fr))"><button data-bg="theme" aria-pressed="${S.bg!=='photo'}">Couleur unie</button>${bgURL?`<button data-bg="photo" aria-pressed="${S.bg==='photo'}" style="background:center/cover url('${bgURL}');color:#fff;text-shadow:0 1px 3px #000">Ma photo</button>`:''}<button data-bg="new">${bgURL?'Autre photo':'Choisir une photo'}</button></div>
 <h2 style="margin-top:16px">Style des boutons</h2><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-look="cadres" aria-pressed="${(S.look||'cadres')==='cadres'}">Cadres</button><button data-look="icones" aria-pressed="${S.look==='icones'}">Icônes, comme un téléphone</button></div>
 ${S.bg==='photo'&&S.look!=='icones'?`<label class="field" style="margin-top:14px">Transparence des cadres : on voit plus ou moins la photo<input type="range" id="op" min="88" max="100" step="5" value="${S.op??86}" style="min-height:44px;accent-color:var(--accent)"></label><div style="display:flex;justify-content:space-between;font-size:.8rem;color:var(--muted)"><span>Photo très visible</span><span>Cadres pleins</span></div>`:''}
 ${false?`<h2 style="margin-top:16px">Couleur du texte sur la photo</h2><p class="hint">« Automatique » choisit un texte foncé ou clair selon la photo, pour qu'il reste toujours lisible.</p><div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['auto','Automatique'],['dark','Foncé'],['light','Clair']].map(k=>`<button data-ink="${k[0]}" aria-pressed="${(S.ink||'auto')===k[0]}">${k[1]}</button>`).join('')}</div>`:''}</div>
 <div class="sec panel"><h2>Les activités</h2><p class="hint">Choisissez les tuiles de l'accueil et leur ordre : musique, recettes, souvenirs…</p><button class="btn" id="shop">${svg('plus')}Ajouter ou retirer des activités</button>
  <label class="field" style="margin-top:12px">Lien de l'agenda (facultatif)<input id="cal" value="${esc(S.calUrl)}" placeholder="https://calendar.google.com/…" inputmode="url"></label></div>
 <div class="sec panel"><h2>Musique</h2><p class="hint">Les chansons s'ajoutent dans l'écran Musique. Ici, l'appli utilisée pour chercher sur internet ce qui n'est pas dans Ma musique.</p><label class="field">Recherche sur internet<select id="msv">${Object.entries(MUSIC).map(([k,v])=>`<option value="${k}"${(S.music||'ytmusic')===k?' selected':''}>${v[0]}</option>`).join('')}</select></label>
  </div>
 <div class="sec panel"><h2>Les proches à appeler</h2><p class="hint">Les 4 premiers s'affichent en grand sur l'accueil.</p><div class="clist">${S.contacts.map((c,i)=>`<div class="citem">${avatar(c)}<div><b>${esc(c.name)}</b><small>${esc(c.tel)}${c.wa?' · WhatsApp':''}</small></div>${i?`<button class="mini" data-up="${i}" aria-label="Monter">▲</button>`:''}<button class="mini" data-ed="${i}">Modifier</button></div>`).join('')}</div>
  <button class="btn ghost" id="addc">${svg('plus')}Ajouter un proche</button></div>
 <div class="sec panel"><h2>Bouton Aide</h2><p class="hint">Qui prévenir quand votre parent appuie sur Aide. Ce n'est pas une téléassistance.</p>
  <label class="field">Nom<input id="hn" value="${esc(S.help.name)}" placeholder="Camille" autocomplete="off"></label><label class="field">Téléphone<input id="ht" value="${esc(S.help.tel)}" placeholder="0692 12 34 56" inputmode="tel" autocomplete="off"></label></div>
 ${apiBase()&&!first?'<div class="sec panel" id="famsec"></div><div class="sec panel" id="bksec"></div>':''}
 <div class="sec panel"><h2>Code des réglages</h2><p class="hint">4 chiffres, pour éviter qu'on dérègle l'écran par erreur.</p><label class="field">Code<input id="cd" value="${esc(S.code)}" inputmode="numeric" maxlength="4" pattern="\\d{4}" autocomplete="off"></label></div>
 <button class="btn" id="fin">${first?'Terminer et ouvrir l\'accueil':'Enregistrer et revenir'}</button>
 <p class="note">Les photos et papiers restent sur ce téléphone. Pensez à « Envoyer » les plus importants vers Google Drive.</p>${LEGAL()}`;
 const q=s=>document.getElementById(s);
 app.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{S.skin=b.dataset.sk;app.querySelectorAll('[data-sk]').forEach(x=>x.setAttribute('aria-pressed',x===b));save()});
 app.querySelectorAll('[data-sz]').forEach(b=>b.onclick=()=>{S.size=b.dataset.sz;app.querySelectorAll('[data-sz]').forEach(x=>x.setAttribute('aria-pressed',x===b));save()});
 app.querySelectorAll('[data-bg]').forEach(b=>b.onclick=async()=>{
  keep();if(b.dataset.bg==='theme'){S.bg='theme';await save();stay();return}
  if(b.dataset.bg==='photo'){S.bg='photo';await save();stay();return}
  const f=await readFile(document.getElementById('fileImg'));if(!f.length)return;
  try{const im=await loadImg(f[0]);await kvSet('bg',await toBlob(fit(im,1800),.82));URL.revokeObjectURL(im.src);await loadBg();S.bg='photo';await save();stay()}catch(e){toast("Cette photo n'a pas pu être utilisée")}
 });
 app.querySelectorAll('[data-look]').forEach(b=>b.onclick=async()=>{keep();S.look=b.dataset.look;await save();stay()});
 loadFont('all');app.querySelectorAll('[data-fnt]').forEach(b=>b.onclick=async()=>{keep();S.font=b.dataset.fnt;app.querySelectorAll('[data-fnt]').forEach(x=>x.setAttribute('aria-pressed',x===b));apply();await save()});
 app.querySelectorAll('[data-bld]').forEach(b=>b.onclick=async()=>{keep();S.bold=b.dataset.bld==='1';app.querySelectorAll('[data-bld]').forEach(x=>x.setAttribute('aria-pressed',x===b));apply();await save()});
 app.querySelectorAll('[data-sty]').forEach(b=>b.onclick=async()=>{keep();S.style=b.dataset.sty;q('colp').hidden=S.style!=='classique';app.querySelectorAll('[data-sty]').forEach(x=>x.setAttribute('aria-pressed',x===b));apply();await save()});
 app.querySelectorAll('[data-ink]').forEach(b=>b.onclick=async()=>{keep();S.ink=b.dataset.ink;app.querySelectorAll('[data-ink]').forEach(x=>x.setAttribute('aria-pressed',x===b));await save()});
 function stay(){const y=scrollY;render().then(()=>scrollTo(0,y))}
 const opr=q('op');if(opr)opr.oninput=()=>{S.op=+opr.value;apply()},opr&&(opr.onchange=()=>save());
 q('shop').onclick=()=>{keep();save().then(()=>go('boutique'))};
 q('rgn').onclick=()=>{keep();save().then(()=>regionSheet(render))};
 const emb=q('emb');if(emb)emb.onclick=()=>{keep();save().then(()=>tileEditor('_emblem',stay))};
 app.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{keep();contactSheet(+b.dataset.ed)});
 app.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{keep();const i=+b.dataset.up;[S.contacts[i-1],S.contacts[i]]=[S.contacts[i],S.contacts[i-1]];save().then(render)});
 q('addc').onclick=()=>{keep();contactSheet(-1)};
 const fs=q('famsec');if(fs)famSettings(fs);const bs=q('bksec');if(bs)bkSettings(bs);
 function keep(){S.music=q('msv').value;S.name=q('nm').value.trim();S.calUrl=q('cal').value.trim();S.help={name:q('hn').value.trim(),tel:q('ht').value.trim()};const c=q('cd').value.trim();if(/^\d{4}$/.test(c))S.code=c}
 const bk=app.querySelector('.back');if(bk)bk.addEventListener('click',()=>{keep();kvSet('settings',S)});
 q('fin').onclick=async()=>{keep();if(!/^\d{4}$/.test(q('cd').value.trim())){toast('Le code doit faire 4 chiffres');return}S.setup=true;unlocked=false;await save();toast('Enregistré');go('accueil')};
};
function contactSheet(i){
 const c=i>=0?{...S.contacts[i]}:{id:uid(),name:'',tel:'',wa:true,photo:''};
 modal(`<h2>${i>=0?'Modifier':'Ajouter'} un proche</h2>
 <div style="display:flex;gap:14px;align-items:center"><span id="pv">${avatar(c)}</span><button class="mini" id="ph">${c.photo?'Changer la photo':'Ajouter une photo'}</button></div>
 <label class="field">Nom affiché<input id="cn" value="${esc(c.name)}" placeholder="Camille" autocomplete="off"></label>
 <label class="field">Téléphone<input id="ct" value="${esc(c.tel)}" placeholder="0692 12 34 56" inputmode="tel" autocomplete="off"></label>
 <label class="check"><input type="checkbox" id="cw"${c.wa?' checked':''}>Il ou elle a WhatsApp</label>
 <button class="btn" id="ok">Enregistrer</button>${i>=0?`<button class="btn danger" id="rm">${svg('trash')}Retirer ce proche</button>`:''}<button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ph').onclick=async()=>{const f=await readFile(document.getElementById('fileImg'));if(!f.length)return;try{const im=await loadImg(f[0]);const s=Math.min(im.naturalWidth,im.naturalHeight);const cv=document.createElement('canvas');cv.width=cv.height=220;cv.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,220,220);c.photo=toData(cv,.8);URL.revokeObjectURL(im.src);el.querySelector('#pv').innerHTML=avatar(c)}catch(e){toast("Cette photo n'a pas pu être utilisée")}};
  el.querySelector('#ok').onclick=async()=>{c.name=el.querySelector('#cn').value.trim();c.tel=el.querySelector('#ct').value.trim();c.wa=el.querySelector('#cw').checked;
   if(!c.name||!c.tel){toast('Il faut un nom et un numéro');return}
   if(i>=0)S.contacts[i]=c;else S.contacts.push(c);await save();close();render()};
  const rm=el.querySelector('#rm');if(rm)rm.onclick=async()=>{close();if(await ask('Retirer '+c.name+' ?','Ce proche ne sera plus sur l\'écran.','Oui, retirer',true)){S.contacts.splice(i,1);await save();render()}};
 });
}

/* ---------- Boutique d'activités : chaque famille choisit ses tuiles ---------- */
const CATS=[
 ['essentiel','L\'essentiel','Pour tous les jours',['journee','appeler','discussion','famille','agenda','pensebete','oubli']],
 ['souvenirs','Souvenirs et famille','Raconter, garder, transmettre',['memoire','carte','objets','savoir','histoires','futur','coffre','mots','fetes','cejour','dimanche','recettes','quatremains','chansons','portraitmois','lettres','album','moments']],
 ['loisirs','Loisirs et passions','Ce qui fait plaisir',['musique','idees','lecture','peinture','jardin']],
 ['papiers','Papiers et pratique','Ranger, lire, se déplacer',['demarches','scanner','papiers','regarder','traduire','meteo','trajets']],
 ['esprit','Corps et esprit','Garder la forme',['quiz','langues','jeux','gym','signes']],
];
// tuiles prévues dans les prochaines vagues : visibles dans la boutique, pas encore activables
const SOON={lecture:['Lire un livre','Des livres lus à voix haute','book'],peinture:['Peinture','Dessiner, colorier, partager','brush'],jardin:['Mon jardin','Plantes, saisons, conseils','graine'],
 meteo:['Météo','Le temps chez moi et chez les enfants','soleil'],trajets:['Trajets','Bus, train, trafic','plane'],jeux:['Jeux de mémoire','Avec les photos de famille','sourire'],gym:['Gym douce','Petits exercices guidés','lotus'],signes:['Dates et signes','Anniversaires, nombres, signes','nuit'],
 arbre:['Arbre de famille','Nos origines, ensemble','arbre']};
const tileInfo=id=>{if(id==='_emblem')return{id,name:'Notre famille',sub:'',ic:'arbre'};const t=TILES.find(x=>x[0]===id);if(t)return{id,name:t[1],sub:t[2],ic:t[3]};if(id==='famille')return{id,name:'Nouvelles',sub:'Photos et mots de la famille',ic:'heart'};const s=SOON[id];return s?{id,name:s[0],sub:s[1],ic:s[2],soon:true}:null};
function tileOrder(){const ids=TILES.map(t=>t[0]);const o=(S.order||[]).filter(x=>ids.includes(x));ids.forEach(x=>{if(!o.includes(x))o.push(x)});return o}
VIEWS.boutique=async()=>{
 if(!unlocked&&S.setup){go('accueil');return}
 const on=tileOrder().filter(id=>S.tiles[id]);
 app.innerHTML=`${bar('Les activités','reglages')}
 <p class="hint" style="margin:0 4px 12px">Ajoutez ce qui plaît, retirez le reste. Touchez « Modifier » pour choisir le nom, le symbole et la couleur de chaque tuile. Tout est compris.</p>
 <div class="panel glass sec"><h2>Ranger en dossiers</h2><p class="hint">Les activités proches se regroupent dans un dossier (Cuisine, Mémoire de famille…) pour un accueil plus léger.</p><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-fo="1" aria-pressed="${S.folders!==false}">En dossiers</button><button data-fo="0" aria-pressed="${S.folders===false}">Toutes à plat</button></div></div>
 <div class="label">Sur l'accueil, dans cet ordre</div><div class="panel glass sec">${on.map((id,i)=>{const t=tileInfo(id);const f=face(id);return `<div class="rem bq">${f.icon}<div><b>${esc(f.name)}</b></div><button class="mini" data-ed="${id}">Modifier</button>${i?`<button class="mini" data-up="${id}" aria-label="Monter">▲</button>`:''}<button class="mini" data-off="${id}" aria-label="Retirer">✕</button></div>`}).join('')||'<p class="hint">Aucune activité.</p>'}</div>
 ${CATS.map(c=>`<div class="label">${c[1]} · <span style="font-weight:400">${c[2]}</span></div><div class="shop">${c[3].map(id=>{const t=tileInfo(id);if(!t||id==='famille')return'';const act=!t.soon&&S.tiles[id];
  return `<div class="shopi panel glass${t.soon?' soon':''}">${t.soon?`<span class="ic">${svg(t.ic)}</span>`:face(id).icon}<b>${esc(t.name)}</b><small>${esc(t.sub)}</small>${t.soon?'<em>Bientôt</em>':act?`<button class="mini" data-off="${id}">✓ Ajoutée</button>`:`<button class="mini add" data-on="${id}">${svg('plus')}Ajouter</button>`}</div>`}).join('')}</div>`).join('')}
 <p class="note">Bientôt aussi : l'arbre de famille, avec nos origines et les histoires de chacun.</p>`;
 app.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>tileEditor(b.dataset.ed,stay));
 app.querySelectorAll('[data-on]').forEach(b=>b.onclick=async()=>{S.tiles[b.dataset.on]=true;const o=tileOrder().filter(x=>x!==b.dataset.on);o.push(b.dataset.on);S.order=o;await save();stay()});
 app.querySelectorAll('[data-off]').forEach(b=>b.onclick=async()=>{S.tiles[b.dataset.off]=false;await save();stay()});
 app.querySelectorAll('[data-up]').forEach(b=>b.onclick=async()=>{const o=tileOrder(),i=o.indexOf(b.dataset.up);let j=i-1;while(j>=0&&!S.tiles[o[j]])j--;if(j>=0){[o[j],o[i]]=[o[i],o[j]];S.order=o;await save();stay()}});
 app.querySelectorAll('[data-fo]').forEach(b=>b.onclick=async()=>{S.folders=b.dataset.fo==='1';await save();stay()});
 function stay(){const y=scrollY;render().then(()=>scrollTo(0,y))}
};

/* ---------- Symboles : icônes qui ont du sens, même trait que le reste ---------- */
const SYM={
 arbre:['Arbre de vie','<circle cx="12" cy="12" r="10"/><path d="M12 19v-9M12 13.5l-3.5-2.5M12 12.5l3.5-2.5M12 10l-2-3M12 10l2-3M8.5 11l-2-1M15.5 10l2-1M12 19l-3.5 1.5M12 19l3.5 1.5M12 19v2"/>'],
 livre:['Livre ouvert','<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 6v14"/>'],
 lune:['Lune','<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'],
 nuit:['Lune et étoile','<path d="M16 15.5A6.5 6.5 0 1 1 8.5 6a5 5 0 0 0 7.5 9.5z"/><path d="M18 3v4M16 5h4"/>'],
 soleil:['Soleil','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
 etoile:['Étoile','<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'],
 lotus:['Lotus','<path d="M12 20c-4 0-8-3-9-7 3 0 6 1 9 4 3-3 6-4 9-4-1 4-5 7-9 7z"/><path d="M12 17c-2-2-3-5-2-9 1 1 2 2 2 3 0-1 1-2 2-3 1 4 0 7-2 9z"/>'],
 colombe:['Colombe','<path d="M21 6l-3 1.5c-1-1.5-3-2-4.5-1L9 3c0 4 1 6 3.5 7.5L8 12c-2.5.5-4 2-5 4 3.5.5 6 .5 8-.5L13 18l1.5-3.5c2.5-1 4-3.5 4-6z"/><circle cx="16.3" cy="7.3" r=".5"/>'],
 plume:['Plume','<path d="M20 4C13 4 7 8 5 16l-1 4"/><path d="M20 4c0 7-4 12-11 13"/><path d="M8 14h5M10 11h5"/>'],
 graine:['Pousse','<path d="M12 21v-9"/><path d="M12 12C12 7 8 5 4 5c0 5 4 7 8 7zM12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/>'],
 feuille:['Feuille','<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19l9-9"/>'],
 fleur:['Fleur','<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 7 10 4 12 3c2 1 2 4 0 6.5M14.4 11.2c1.3-3 4-4.4 5.7-3 .2 2.3-2.4 4-5.7 4M13.5 14.2c3 .7 4.6 3.4 3.4 5.2-2.2.6-4-1.8-4.4-5M10.5 14.2c-3 .7-4.6 3.4-3.4 5.2 2.2.6 4-1.8 4.4-5M9.6 11.2c-1.3-3-4-4.4-5.7-3-.2 2.3 2.4 4 5.7 4"/>'],
 volcan:['Volcan','<path d="M2 20l6.5-9h7L22 20z"/><path d="M10 11l2 2 2-2"/><path d="M12 8c-1-1.5 0-3 1-4M15 7c.5-1.5 2-2 3-1.5"/>'],
 vague:['Vagues','<path d="M2 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>'],
 coquillage:['Spirale','<path d="M12 12a1.5 1.5 0 0 1 1.5 1.5A3 3 0 0 1 10.5 16.5 4.5 4.5 0 0 1 6 12a6 6 0 0 1 6-6 7.5 7.5 0 0 1 7.5 7.5 9 9 0 0 1-9 9"/>'],
 infini:['Infini','<path d="M12 12c-2-3-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1 6-4s4-4 6-4a4 4 0 0 1 0 8c-2 0-4-1-6-4z"/>'],
 yinyang:['Yin et yang','<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/><circle cx="12" cy="7.5" r="1"/><circle cx="12" cy="16.5" r="1"/>'],
 mandala:['Mandala','<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.3 4.3M14.1 14.1l4.3 4.3M5.6 18.4l4.3-4.3M14.1 9.9l4.3-4.3"/>'],
 croix:['Croix','<path d="M12 3v18M7 8h10"/>'],
 bougie:['Bougie','<path d="M9 11h6v10H9z"/><path d="M12 11V9"/><path d="M12 8c-1.2-1-1.2-3 0-5 1.2 2 1.2 4 0 5z"/>'],
 cle:['Clé','<circle cx="7" cy="15" r="4"/><path d="M10 12l10-10M17 5l2 2M14 8l2 2"/>'],
 horloge:['Horloge','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
 lettre:['Lettre','<path d="M3 6h18v12H3z"/><path d="M3 6l9 7 9-7"/>'],
 sourire:['Sourire','<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.5 3 4 3s3-1 4-3M9 9.5h.01M15 9.5h.01"/>'],
 bulle:['Paroles','<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'],
 monde:['Le monde','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>'],
 cadeau:['Cadeau','<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14"/><path d="M12 7C10.5 4 7 3.5 7 5.5S10 7 12 7zM12 7c1.5-3 5-3.5 5-1.5S14 7 12 7z"/>'],
 coffre:['Coffre','<path d="M3 10h18v10H3z"/><path d="M3 10a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4"/><path d="M10 12.5h4v3h-4z"/>'],
 mains:['Main ouverte','<path d="M7 21v-6L4 11a1.5 1.5 0 0 1 2.2-2L9 12V5a1.5 1.5 0 0 1 3 0v6"/><path d="M17 21v-6l3-4a1.5 1.5 0 0 0-2.2-2L15 12V5a1.5 1.5 0 0 0-3 0"/>'],
};
Object.entries(SYM).forEach(([k,v])=>{if(!I[k])I[k]=v[1]});
// icônes par défaut plus parlantes
const DEFIC={memoire:'livre',discussion:'colombe',moments:'etoile',idees:'plume',oubli:'lune',pensebete:'cle'};
const TCOLS=['','#0b6e6a','#2f5d9e','#5a3ea6','#b23a48','#b9432a','#7a5200','#2d6a29','#1f2933'];
const EMOJIS=['🌺','🌴','🕉️','☯️','✝️','☪️','✡️','🪷','🐉','🌙','☀️','🌳','🏝️','🌋','🎶','🎨','📖','🍲','🙏','❤️','👵','👴','👶','🏡'];
// ce qui s'affiche sur une tuile, avec les choix de la famille
function face(id,dflt){const t=dflt||tileInfo(id)||{name:id,sub:'',ic:'box'};const c=(S.custom||{})[id]||{};
 const ic=c.ic||DEFIC[id]||t.ic,col=c.color||'';
 const st=col?` style="background:${col};--ic:#fff"`:'';
 const icon=c.photo?`<span class="ic ph" style="background-image:url('${c.photo}')"></span>`:c.emoji?`<span class="ic emo"${st}>${esc(c.emoji)}</span>`:`<span class="ic"${st}>${svg(ic)}</span>`;
 return{name:c.name||t.name,sub:c.sub??t.sub,icon}}
function tileEditor(id,done){
 const base=tileInfo(id);const c={...((S.custom||{})[id]||{})};
 const draw=el=>{const f=face(id);const tmp=S.custom;S.custom={...(S.custom||{}),[id]:c};const g=face(id);S.custom=tmp;
  el.querySelector('#pv').innerHTML=`<div class="tile" style="pointer-events:none;max-width:200px">${g.icon}<b>${esc(g.name)}</b><small>${esc(g.sub)}</small></div>`;
  el.querySelectorAll('[data-sy]').forEach(b=>b.setAttribute('aria-pressed',!c.emoji&&!c.photo&&(c.ic||DEFIC[id]||base.ic)===b.dataset.sy));
  el.querySelectorAll('[data-co]').forEach(b=>b.setAttribute('aria-pressed',(c.color||'')===b.dataset.co))};
 modal(`<h2>Personnaliser « ${esc(base.name)} »</h2><div id="pv" style="display:flex;justify-content:center;margin-bottom:8px"></div>
 <label class="field">Nom sur la tuile<input id="tn" value="${esc(c.name||'')}" placeholder="${esc(base.name)}" maxlength="22" autocomplete="off"></label>
 <label class="field">Petite phrase<input id="ts" value="${esc(c.sub??'')}" placeholder="${esc(base.sub)}" maxlength="40" autocomplete="off"></label>
 <h3>Symbole</h3><div class="symgrid">${Object.keys(SYM).concat(['heart','home','music','photo','pot','brush','phone','book','bulb','pen','cam','plane']).map(k=>`<button data-sy="${k}" aria-label="${esc((SYM[k]||[k])[0])}">${svg(k)}</button>`).join('')}</div>
 <h3>Ou un emoji</h3><div class="symgrid emo">${EMOJIS.map(e=>`<button data-em="${e}">${e}</button>`).join('')}</div>
 <button class="btn ghost" id="ph" style="margin-top:10px">${svg('photo')}Ou une photo</button>
 <h3>Couleur</h3><div class="colrow">${TCOLS.map(k=>`<button data-co="${k}" aria-label="${k?'Couleur':'Couleur du thème'}" style="background:${k||'var(--soft)'}">${k?'':'Aa'}</button>`).join('')}</div>
 <button class="btn" id="ok" style="margin-top:14px">Enregistrer</button><button class="btn ghost" id="rs">Remettre comme avant</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  draw(el);
  const keep=()=>{c.name=el.querySelector('#tn').value.trim();const s=el.querySelector('#ts').value.trim();if(s)c.sub=s;else delete c.sub};
  el.querySelector('#tn').oninput=el.querySelector('#ts').oninput=()=>{keep();draw(el)};
  el.querySelectorAll('[data-sy]').forEach(b=>b.onclick=()=>{c.ic=b.dataset.sy;delete c.emoji;delete c.photo;draw(el)});
  el.querySelectorAll('[data-em]').forEach(b=>b.onclick=()=>{c.emoji=b.dataset.em;delete c.photo;draw(el)});
  el.querySelectorAll('[data-co]').forEach(b=>b.onclick=()=>{c.color=b.dataset.co;draw(el)});
  el.querySelector('#ph').onclick=async()=>{const f=await readFile(document.getElementById('fileImg'));if(!f.length)return;try{const im=await loadImg(f[0]);const s=Math.min(im.naturalWidth,im.naturalHeight);const cv=document.createElement('canvas');cv.width=cv.height=160;cv.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,160,160);c.photo=toData(cv,.8);delete c.emoji;URL.revokeObjectURL(im.src);draw(el)}catch(e){toast("Cette photo n'a pas pu être utilisée")}};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#rs').onclick=async()=>{S.custom={...(S.custom||{})};delete S.custom[id];await save();close();done&&done()};
  el.querySelector('#ok').onclick=async()=>{keep();if(!c.name)delete c.name;S.custom={...(S.custom||{}),[id]:c};await save();close();toast('Tuile personnalisée');done&&done()};
 });
}

/* ---------- Fêtes et dates sacrées, selon les croyances de la famille ---------- */
const TRADS=[['famille','Fêtes de famille'],['republique','France'],['chretien','Chrétiennes'],['tamoul','Hindoues et tamoules'],['chinois','Chinoises'],['musulman','Musulmanes'],['juif','Juives']];
const FIX={
 republique:[['01-01',"Jour de l'an",'Une nouvelle année commence : on se souhaite le meilleur.'],['05-01','Fête du Travail','On offre du muguet, il porte bonheur.'],['05-08','Victoire de 1945','On se souvient de la paix revenue.'],['07-14','Fête nationale','Le 14 juillet, bals et feux d\'artifice.'],['11-11','Armistice de 1918','On honore ceux de la Grande Guerre.']],
 chretien:[['01-06','Épiphanie','On partage la galette et on tire les rois.'],['08-15','Assomption','On fête Marie.'],['11-01','Toussaint','On fleurit les tombes et on pense à nos défunts.'],['11-02','Jour des défunts','Une prière pour ceux qui sont partis.'],['12-24','Veillée de Noël','La famille se réunit le soir.'],['12-25','Noël','La naissance de Jésus, la famille réunie.']],
 tamoul:[['01-14','Pongal','Fête des récoltes : on fait déborder le riz au lait, signe d\'abondance.'],['04-14','Nouvel an tamoul','Puthandu, la nouvelle année tamoule.']],
 chinois:[['04-04','Qingming','On nettoie les tombes des ancêtres et on leur rend hommage.']],
 musulman:[],juif:[]};
const DIPAVALI={2025:'10-20',2026:'11-08',2027:'10-29',2028:'10-17',2029:'11-05',2030:'10-26',2031:'11-14',2032:'11-02'};
const LUNAR={chinois:[['chinese','1','1','Nouvel An chinois','Fête du printemps : on se souhaite bonheur et prospérité, pétards et enveloppes rouges.'],['chinese','1','15','Fête des lanternes','On allume les lanternes, fin du Nouvel An.'],['chinese','8','15','Fête de la lune','On partage les gâteaux de lune en famille.']],
 musulman:[['islamic-umalqura','1','1','Nouvel an hégirien','Début de la nouvelle année musulmane.'],['islamic-umalqura','3','12','Mawlid','On célèbre la naissance du Prophète.'],['islamic-umalqura','9','1','Début du Ramadan','Un mois de jeûne, de partage et de prière.'],['islamic-umalqura','10','1','Aïd el-Fitr','La fin du Ramadan, on fête en famille.'],['islamic-umalqura','12','10','Aïd el-Kébir','La fête du sacrifice, on partage avec les proches.']],
 juif:[['hebrew','Tishri','1','Roch Hachana','Le Nouvel An juif : pomme trempée dans le miel.'],['hebrew','Tishri','10','Yom Kippour','Le jour du Grand Pardon.'],['hebrew','Kislev','25','Hanoucca','La fête des lumières, huit bougies.'],['hebrew','Nisan','15','Pessah','La Pâque juive, la sortie d\'Égypte.']]};

/* ---------- Langue de l'appli : traduction de l'écran (français par défaut) ---------- */
let I18={on:false,ex:new Map(),pats:[]};
function i18Build(dict){
 const ex=new Map(),pats=[];
 const add=(k,v)=>{k=k.trim();v=v.trim();if(!k)return;if(!k.includes('{}')){if(!ex.has(k))ex.set(k,v);return}
  const re=new RegExp('^'+k.split('{}').map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.*?)')+'$','s');pats.push([re,v])};
 for(const [k0,v0] of Object.entries(dict)){add(k0,v0);
  let k=k0,v=v0;while(k.startsWith('{}')&&v.startsWith('{}')){k=k.slice(2);v=v.slice(2)}while(k.endsWith('{}')&&v.endsWith('{}')){k=k.slice(0,-2);v=v.slice(0,-2)}
  if(k!==k0)add(k,v)}
 pats.sort((a,b)=>b[0].source.length-a[0].source.length);
 I18={on:true,ex,pats}}
function trS(s){if(!I18.on||!s)return s;const t=s.trim();if(!t)return s;
 let r=I18.ex.get(t);
 if(r==null)for(const [re,v] of I18.pats){const m=t.match(re);if(m){let i=1;r=v.replace(/\{\}/g,()=>{const g=m[i++]||'';return I18.ex.get(g.trim())??g});break}}
 if(r==null)return s;const lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0];return lead+r+tail}
const TA=['placeholder','aria-label','title','alt'];
function trAttrs(e){for(const a of TA)if(e.hasAttribute(a)){const v=e.getAttribute(a),t=trS(v);if(t!==v)e.setAttribute(a,t)}}
function trText(n){const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)||(p.closest&&p.closest('[translate=no],.souvtxt,svg')))return;const v=n.nodeValue,t=trS(v);if(t!==v)n.nodeValue=t}
const trFilter={acceptNode:x=>{if(x.nodeType!==1)return NodeFilter.FILTER_ACCEPT;if(x.nodeName==='TEXTAREA'){trAttrs(x);return NodeFilter.FILTER_REJECT}
 return (x.getAttribute('translate')==='no'||x.classList.contains('souvtxt')||/^(SCRIPT|STYLE|svg)$/i.test(x.nodeName))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}};
function trNode(n){if(!I18.on)return;
 if(n.nodeType===3)return trText(n);
 if(n.nodeType!==1||(n.closest&&n.closest('[translate=no],.souvtxt,svg')))return;
 trAttrs(n);const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,trFilter);let c;while((c=w.nextNode())){if(c.nodeType===1)trAttrs(c);else trText(c)}}
let i18Obs=null;
async function i18Init(){
 const l=S.ui||'fr';document.documentElement.lang=l==='rcf'?'fr':l;
 if(i18Obs){i18Obs.disconnect();i18Obs=null}
 if(l==='fr'){I18={on:false,ex:new Map(),pats:[]};return}
 try{const r=await fetch('lang/'+l+'.json');if(!r.ok)throw 0;i18Build(await r.json())}catch(e){I18.on=false;return}
 trNode(document.body);
 i18Obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')continue;m.addedNodes.forEach(trNode);if(m.type==='attributes')trNode(m.target)}});
 i18Obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['placeholder','aria-label']});
}

/* ---------- Une appli pour toutes les familles : pays, langues, traditions ----------
   Chaque famille choisit son pays ou sa région : fêtes, plats, exemples et voix suivent. */
const REGIONS={
 fr:{n:'France métropolitaine',tz:'Europe/Paris',voice:'fr-FR',ui:'fr',nat:['republique'],old:'patois, breton, occitan, alsacien…',
  plats:['Blanquette de veau','Pot-au-feu','Bœuf bourguignon','Hachis parmentier','Gratin dauphinois','Quiche lorraine','Crêpes','Tarte aux pommes','Clafoutis','Riz au lait','Soupe de légumes','Gâteau au yaourt'],
  ex:{lieu:'Lyon, Brest, Marseille, Alger…',mot:'Chocolatine, Pochon, Gavé…',sens:'Pain au chocolat / Sac / Beaucoup',motEx:'Il fait gavé beau !',conte:'Le loup et les sept chevreaux',souv:'La ferme de mes grands-parents',semaine:'Le marché du dimanche avec Lucas',kids:'Lucas, Léa'}},
 re:{n:'La Réunion',tz:'Indian/Reunion',voice:'fr-FR',ui:'fr',nat:['republique','reunion'],old:'créole réunionnais',trads:['tamoul','chinois'],
  plats:['Rougail saucisses','Cari poulet','Bonbons piment','Samoussas','Bouchons','Gâteau patate','Macatia','Achards de légumes','Riz chauffé','Gâteau marbré','Crêpes','Confiture de goyavier'],
  ex:{lieu:'Saint-Pierre, Cilaos, Paris, Madagascar…',mot:'Lé la, Kosa ou di ?, Marmay…',sens:'Je suis là / Qu\'est-ce que tu dis ? / Les enfants',motEx:'Marmay, vien manzé !',conte:'Ti Jean et le grand diable',souv:'La maison de Saint-Gilles',semaine:'Le marché de Saint-Paul avec Lucas',kids:'Lucas, Léa'}},
 an:{n:'Antilles et Guyane',tz:'America/Martinique',voice:'fr-FR',ui:'fr',nat:['republique','antilles'],old:'créole',
  plats:['Colombo de poulet','Accras de morue','Boudin créole','Court-bouillon de poisson','Dombrés','Chiquetaille de morue','Blaff','Gâteau patate','Sorbet coco','Blanc-manger coco','Pâté en pot','Jus de groseille pays'],
  ex:{lieu:'Fort-de-France, Pointe-à-Pitre, Cayenne, Paris…',mot:'Sa ou fè ?, An ka vini…',sens:'Comment ça va ? / J\'arrive',motEx:'Sa ou fè, ti moun ?',conte:'Compère Lapin et Compère Zamba',souv:'La case de mon grand-père',semaine:'La plage le dimanche avec Lucas',kids:'Lucas, Léa'}},
 mu:{n:'Maurice et Madagascar',tz:'Indian/Mauritius',voice:'fr-FR',ui:'fr',nat:['ocean'],old:'créole mauricien, malgache',trads:['tamoul','chinois','musulman'],
  plats:['Rougaille','Mine frit','Dholl puri','Gâteaux piments','Romazava','Ravitoto','Mofo gasy','Vindaye de poisson','Briani','Achards','Napolitaines','Koba'],
  ex:{lieu:'Port-Louis, Antananarivo, Curepipe, Paris…',mot:'Ki manyer ?, Misaotra…',sens:'Comment ça va ? / Merci',motEx:'Ki manyer, mo zanfan ?',conte:'Les contes de Ti Zan',souv:'La maison de Rose-Hill',semaine:'Le marché de Port-Louis avec Lucas',kids:'Lucas, Léa'}},
 be:{n:'Belgique',tz:'Europe/Brussels',voice:'fr-BE',ui:'fr',nat:['belgique'],old:'wallon, flamand, bruxellois…',
  plats:['Carbonnade flamande','Moules-frites','Waterzooi','Chicons au gratin','Stoemp','Boulets liégeois','Gaufres','Speculoos','Tarte au riz','Cramique','Croquettes de crevettes','Vol-au-vent'],
  ex:{lieu:'Liège, Bruxelles, Namur, Ostende…',mot:'Une fois, Septante, Dikkenek…',sens:'Donc / Soixante-dix / Prétentieux',motEx:'Viens une fois ici !',conte:'Les géants de la ducasse',souv:'La maison de Liège',semaine:'La brocante du dimanche avec Lucas',kids:'Lucas, Léa'}},
 ch:{n:'Suisse',tz:'Europe/Zurich',voice:'fr-CH',ui:'fr',nat:['suisse'],old:'patois, suisse allemand, romanche…',
  plats:['Fondue','Raclette','Rösti','Papet vaudois','Émincé zurichois','Tarte au vin cuit','Croûte au fromage','Birchermüesli','Meringues double crème','Malakoffs','Saucisse aux choux','Biscômes'],
  ex:{lieu:'Lausanne, Genève, Fribourg, Zermatt…',mot:'Septante, Huitante, Natel…',sens:'Soixante-dix / Quatre-vingts / Téléphone portable',motEx:'On se voit à septante ans !',conte:'Guillaume Tell',souv:'Le chalet de mes grands-parents',semaine:'La balade au lac avec Lucas',kids:'Lucas, Léa'}},
 qc:{n:'Québec et Canada',tz:'America/Toronto',voice:'fr-CA',ui:'fr',nat:['quebec'],old:'joual, langues autochtones…',
  plats:['Pâté chinois','Tourtière','Soupe aux pois','Pouding chômeur','Tarte au sucre','Fèves au lard','Ragoût de boulettes','Cretons','Grands-pères au sirop d\'érable','Galettes à la mélasse','Sucre à la crème','Crêpes au sirop'],
  ex:{lieu:'Montréal, Québec, Gaspé, Paris…',mot:'Pantoute, Char, Tuque…',sens:'Pas du tout / Voiture / Bonnet',motEx:'Mets ta tuque, il fait frette !',conte:'La chasse-galerie',souv:'La cabane à sucre de mon père',semaine:'La patinoire avec Lucas',kids:'Lucas, Léa'}},
 ma:{n:'Maghreb',tz:'Africa/Casablanca',voice:'fr-FR',ui:'fr',nat:[],old:'arabe dialectal, tamazight…',trads:['musulman'],
  plats:['Couscous','Tajine','Harira','Chorba','Msemen','Pastilla','Cornes de gazelle','Makrout','Baghrir','Loubia','Chakchouka','Zlabia'],
  ex:{lieu:'Casablanca, Oran, Tunis, Marseille…',mot:'Inchallah, Saha, Bsahtek…',sens:'Si Dieu le veut / Santé / Bon appétit',motEx:'Bsahtek, mon fils !',conte:'Les contes de Djeha',souv:'La maison de la médina',semaine:'Le hammam avec Yasmine',kids:'Yanis, Inès'}},
 af:{n:'Afrique de l\'Ouest et centrale',tz:'Africa/Dakar',voice:'fr-FR',ui:'fr',nat:[],old:'wolof, bambara, lingala, dioula…',
  plats:['Thiéboudienne','Yassa poulet','Mafé','Attiéké poisson','Alloco','Poulet DG','Ndolé','Foutou','Jus de bissap','Beignets','Riz gras','Sauce graine'],
  ex:{lieu:'Dakar, Abidjan, Bamako, Douala, Paris…',mot:'Nanga def ?, Djarama…',sens:'Comment ça va ? / Merci',motEx:'Nanga def, sama doom ?',conte:'Leuk le lièvre',souv:'La concession de mon grand-père',semaine:'Le marché avec Aminata',kids:'Moussa, Aminata'}},
 pt:{n:'Portugal',tz:'Europe/Lisbon',voice:'pt-PT',ui:'pt',nat:['portugal'],old:'mirandês, dialetos…',
  plats:['Bacalhau à Brás','Caldo verde','Cozido à portuguesa','Arroz de pato','Francesinha','Pastéis de nata','Arroz doce','Bolinhos de bacalhau','Sopa de pedra','Pão de ló','Leite creme','Feijoada à transmontana'],
  ex:{lieu:'Lisboa, Porto, Braga, Paris…',mot:'Saudade, Fixe, Bué…',sens:'Nostalgie / Génial / Beaucoup',motEx:'Isto é bué fixe!',conte:'A Carochinha',souv:'A casa da aldeia',semaine:'O almoço de domingo com a Maria',kids:'João, Maria'}},
 br:{n:'Brésil',tz:'America/Sao_Paulo',voice:'pt-BR',ui:'pt',nat:['bresil'],old:'tupi, dialetos…',
  plats:['Feijoada','Pão de queijo','Moqueca','Coxinha','Brigadeiro','Escondidinho','Farofa','Bolo de fubá','Quindim','Pamonha','Arroz carreteiro','Canjica'],
  ex:{lieu:'São Paulo, Salvador, Recife, Lisboa…',mot:'Cafuné, Saudade, Oxente…',sens:'Caresse dans les cheveux / Nostalgie / Oh là là',motEx:'Oxente, menino!',conte:'O Saci-Pererê',souv:'A fazenda do meu avô',semaine:'A feira de domingo com a Ana',kids:'Pedro, Ana'}},
 es:{n:'Espagne',tz:'Europe/Madrid',voice:'es-ES',ui:'es',nat:['espagne'],old:'catalán, gallego, euskera, andaluz…',
  plats:['Paella','Tortilla de patatas','Gazpacho','Croquetas','Cocido','Fabada','Churros con chocolate','Arroz con leche','Torrijas','Lentejas','Salmorejo','Flan'],
  ex:{lieu:'Madrid, Sevilla, Barcelona, París…',mot:'Guay, Majo, Ojú…',sens:'Génial / Gentil / Oh là là',motEx:'¡Qué majo es tu niño!',conte:'Ratoncito Pérez',souv:'La casa del pueblo',semaine:'El paseo del domingo con Lucía',kids:'Pablo, Lucía'}},
 la:{n:'Amérique latine',tz:'America/Mexico_City',voice:'es-MX',ui:'es',nat:['latam'],old:'náhuatl, quechua, guaraní…',
  plats:['Tamales','Empanadas','Arepas','Mole','Pozole','Ceviche','Arroz con pollo','Tortillas','Frijoles','Dulce de leche','Alfajores','Arroz con leche'],
  ex:{lieu:'Ciudad de México, Bogotá, Lima, Buenos Aires…',mot:'Chévere, Ahorita, Che…',sens:'Génial / Tout de suite (ou jamais) / Hé',motEx:'¡Qué chévere, mijo!',conte:'La Llorona',souv:'La casa de mi abuela',semaine:'El mercado con Sofía',kids:'Mateo, Sofía'}},
 gb:{n:'Royaume-Uni et Irlande',tz:'Europe/London',voice:'en-GB',ui:'en',nat:['uk'],old:'Scots, Welsh, Irish, Cockney…',
  plats:['Shepherd\'s pie','Sunday roast','Fish pie','Scones','Apple crumble','Victoria sponge','Irish stew','Bread and butter pudding','Shortbread','Toad in the hole','Cornish pasties','Soda bread'],
  ex:{lieu:'London, Dublin, Leeds, Glasgow…',mot:'Cuppa, Wee, Grand…',sens:'Une tasse de thé / Petit / Très bien',motEx:'Fancy a cuppa, love?',conte:'Jack and the Beanstalk',souv:'Our house in Leeds',semaine:'Sunday lunch with Oliver',kids:'Oliver, Amelia'}},
 us:{n:'États-Unis',tz:'America/New_York',voice:'en-US',ui:'en',nat:['usa'],old:'Spanish, Southern English, Gullah…',
  plats:['Apple pie','Mac and cheese','Pancakes','Cornbread','Chili','Meatloaf','Fried chicken','Banana bread','Pumpkin pie','Chocolate chip cookies','Pot roast','Biscuits and gravy'],
  ex:{lieu:'Boston, Chicago, New Orleans, Paris…',mot:'Y\'all, Bless your heart…',sens:'Vous tous / Le pauvre',motEx:'Y\'all come back now!',conte:'Johnny Appleseed',souv:'Grandpa\'s farm in Ohio',semaine:'Sunday game with Jack',kids:'Jack, Emma'}},
 in:{n:'Inde',tz:'Asia/Kolkata',voice:'en-IN',ui:'en',nat:['inde'],old:'hindi, tamil, bengali, marathi…',trads:['tamoul','musulman'],
  plats:['Dal','Biryani','Chapati','Samosa','Kheer','Paneer butter masala','Idli sambar','Dosa','Aloo paratha','Gulab jamun','Chole','Upma'],
  ex:{lieu:'Chennai, Mumbai, Delhi, Pondichéry…',mot:'Accha, Jugaad, Arre…',sens:'D\'accord / Débrouille / Hé',motEx:'Arre, beta, come and eat!',conte:'Panchatantra',souv:'Our house in Madurai',semaine:'The temple visit with Ananya',kids:'Arjun, Ananya'}},
 xx:{n:'Autre pays',tz:'',voice:'',ui:'fr',nat:[],old:'la langue de nos anciens',
  plats:['Soupe de légumes','Poulet rôti','Ragoût','Omelette','Pain maison','Confiture','Gâteau au chocolat','Crêpes','Riz au lait','Tarte aux fruits','Biscuits','Salade de fruits'],
  ex:{lieu:'La ville où vous êtes né, un voyage…',mot:'Un mot de chez nous…',sens:'Ce que ça veut dire',motEx:'Une phrase de tous les jours',conte:'Le conte que racontait Mamie',souv:'La maison de mon enfance',semaine:'Le repas du dimanche avec Lucas',kids:'Lucas, Léa'}}};
// fêtes nationales et régionales, en plus des traditions religieuses
const NATFIX={
 reunion:['La Réunion',[['12-20','Fèt Kaf, 20 désanm','On fête l\'abolition de l\'esclavage, en 1848.']]],
 antilles:['Antilles et Guyane',[['05-22','Abolition de l\'esclavage (Martinique)','On célèbre la liberté conquise en 1848.'],['05-27','Abolition de l\'esclavage (Guadeloupe)','On célèbre la liberté conquise en 1848.'],['06-10','Abolition de l\'esclavage (Guyane)','On célèbre la liberté conquise en 1848.'],['07-21','Fête de Victor Schœlcher','On se souvient de celui qui a fait abolir l\'esclavage.']]],
 ocean:['Maurice et Madagascar',[['02-01','Abolition de l\'esclavage (Maurice)','On se souvient de 1835.'],['03-12','Fête de l\'indépendance (Maurice)','Drapeaux et fête nationale.'],['03-29','Commémoration de 1947 (Madagascar)','On honore les martyrs de l\'insurrection.'],['06-26','Fête de l\'indépendance (Madagascar)','Défilés, lampions et feux d\'artifice.']]],
 belgique:['Belgique',[['07-21','Fête nationale belge','Défilé et feux d\'artifice.'],['11-11','Armistice','On honore ceux de la Grande Guerre.']]],
 suisse:['Suisse',[['08-01','Fête nationale suisse','Feux sur les montagnes et lampions.']]],
 quebec:['Québec et Canada',[['06-24','Fête nationale du Québec','La Saint-Jean, feux de joie et chansons.'],['07-01','Fête du Canada','Feux d\'artifice et drapeau à la feuille d\'érable.']]],
 portugal:['Portugal',[['04-25','Dia da Liberdade','La révolution des Œillets, 1974.'],['06-10','Dia de Portugal','La fête du Portugal et de Camões.'],['06-13','Santo António','Sardines grillées et basilic à Lisbonne.'],['12-01','Restauração da Independência','On fête l\'indépendance retrouvée en 1640.']]],
 bresil:['Brésil',[['04-21','Tiradentes','On honore le héros de l\'indépendance.'],['06-24','Festa Junina (São João)','Feux de joie, danses et maïs.'],['09-07','Fête de l\'indépendance','Défilés dans tout le pays.'],['11-20','Jour de la conscience noire','On honore Zumbi et la mémoire afro-brésilienne.']]],
 espagne:['Espagne',[['10-12','Fête nationale espagnole','La Fiesta Nacional.'],['12-06','Jour de la Constitution','On fête la Constitution de 1978.']]],
 latam:['Amérique latine',[['09-16','Indépendance du Mexique','El Grito, drapeaux et fête.'],['11-02','Día de Muertos','On fleurit les autels pour accueillir nos défunts.'],['12-12','Vierge de Guadalupe','Pèlerinage et chants.']]],
 uk:['Royaume-Uni et Irlande',[['03-17','Saint Patrick','La fête de l\'Irlande, tout en vert.'],['11-05','Guy Fawkes Night','Feux de joie et feux d\'artifice.'],['11-11','Remembrance Day','Le coquelicot pour ceux de la guerre.']]],
 usa:['États-Unis',[['07-04','Independence Day','Pique-niques et feux d\'artifice.'],['11-11','Veterans Day','On honore les anciens combattants.']]],
 inde:['Inde',[['01-26','Republic Day','La fête de la République, grand défilé.'],['08-15','Fête de l\'indépendance','Cerfs-volants et drapeaux.'],['10-02','Gandhi Jayanti','La naissance de Gandhi.']]]};
const UILANGS=[['fr','Français',1],['en','English',1],['es','Español',1],['pt','Português',1],['rcf','Kréol rényoné',0]];
const REG=()=>REGIONS[S.region]||REGIONS.xx;
const EX=k=>REG().ex[k]||REGIONS.xx.ex[k];
const regionPlats=()=>REG().plats;
const VLANG=()=>S.voice||REG().voice||(navigator.language||'fr-FR');
const LOC=()=>({fr:'fr-FR',en:'en-GB',es:'es-ES',pt:'pt-PT',rcf:'fr-FR'})[S.ui||'fr']||'fr-FR';
const oldLang=()=>S.old||REG().old;
const defTrads=r=>['famille',...(REGIONS[r]||REGIONS.xx).nat,'chretien',...((REGIONS[r]||{}).trads||[])];
function guessRegion(){const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone)||'',l=(navigator.language||'fr').toLowerCase();
 const byTz={'Indian/Reunion':'re','America/Martinique':'an','America/Guadeloupe':'an','America/Cayenne':'an','Indian/Mauritius':'mu','Indian/Antananarivo':'mu','Europe/Brussels':'be','Europe/Zurich':'ch','America/Toronto':'qc','America/Montreal':'qc','Africa/Casablanca':'ma','Africa/Algiers':'ma','Africa/Tunis':'ma','Africa/Dakar':'af','Africa/Abidjan':'af','Africa/Bamako':'af','Africa/Douala':'af','Africa/Kinshasa':'af','Europe/Lisbon':'pt','America/Sao_Paulo':'br','Europe/Madrid':'es','America/Mexico_City':'la','America/Bogota':'la','America/Lima':'la','America/Argentina/Buenos_Aires':'la','Europe/London':'gb','Europe/Dublin':'gb','America/New_York':'us','America/Chicago':'us','America/Los_Angeles':'us','Asia/Kolkata':'in','Europe/Paris':'fr'};
 if(byTz[tz])return byTz[tz];if(l.startsWith('pt'))return l.includes('br')?'br':'pt';if(l.startsWith('es'))return 'es';if(l.startsWith('en'))return l.includes('us')?'us':'gb';return l.startsWith('fr')?'fr':'xx'}
function regionSheet(done){
 const cur=S.region||guessRegion();let ui=S.ui||REGIONS[cur].ui;
 modal(`<h2>Notre pays et nos langues</h2><p class="hint">Les fêtes, les idées de plats, les exemples et la voix s'adaptent à votre famille.</p>
 <label class="field">Pays ou région<select id="rg">${Object.entries(REGIONS).map(([k,r])=>`<option value="${k}"${k===cur?' selected':''}>${esc(r.n)}</option>`).join('')}</select></label>
 <label class="field">Langue de l'appli<select id="ui">${UILANGS.map(l=>`<option value="${l[0]}"${l[0]===ui?' selected':''}${l[2]?'':' disabled'}>${esc(l[1])}${l[2]?'':' (bientôt)'}</option>`).join('')}</select></label>
 <label class="field">La langue de nos anciens<input id="ol" value="${esc(S.old||'')}" placeholder="${esc(REGIONS[cur].old)}" autocomplete="off"></label>
 <p class="hint">Pour « Les mots de la famille » : un créole, un patois, une langue d'ailleurs…</p>
 <button class="btn" id="ok">C'est notre famille</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const rg=el.querySelector('#rg');rg.onchange=()=>{el.querySelector('#ol').placeholder=REGIONS[rg.value].old;const u=REGIONS[rg.value].ui;if(UILANGS.find(l=>l[0]===u)[2])el.querySelector('#ui').value=u};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{const r=rg.value,changed=r!==S.region;S.region=r;S.ui=el.querySelector('#ui').value||'fr';S.old=el.querySelector('#ol').value.trim();
   if(changed){S.trads=defTrads(r);S.voice=''}feteCache={};await save();await i18Init();close();done&&done()};
 });
}

for(const k in NATFIX){FIX[k]=NATFIX[k][1];TRADS.push([k,NATFIX[k][0]])}
const RELIG=['chretien','tamoul','chinois','musulman','juif'];
const ymd=d=>d.toISOString().slice(0,10);
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(Date.UTC(y,mo-1,da,12))}
const addD=(d,n)=>new Date(d.getTime()+n*864e5);
function nthSunday(y,mo,n){const d=new Date(Date.UTC(y,mo,1,12));while(d.getUTCDay())d.setUTCDate(d.getUTCDate()+1);return addD(d,7*(n-1))}
function lastSunday(y,mo){const d=new Date(Date.UTC(y,mo+1,0,12));while(d.getUTCDay())d.setUTCDate(d.getUTCDate()-1);return d}
let feteCache={},fetAll=false;
function feteYear(y){
 if(feteCache[y])return feteCache[y];const map={};const addE=(d,tr,n,m)=>{(map[typeof d==='string'?d:ymd(d)]=map[typeof d==='string'?d:ymd(d)]||[]).push({tr,n,m})};
 for(const tr in FIX)FIX[tr].forEach(f=>addE(`${y}-${f[0]}`,tr,f[1],f[2]));
 const e=easter(y);[[-46,'Mercredi des Cendres','Début du Carême, quarante jours avant Pâques.'],[-7,'Rameaux','On fait bénir les rameaux.'],[-2,'Vendredi saint','On se souvient de la mort de Jésus.'],[0,'Pâques','Jésus ressuscité : la fête la plus importante, œufs en chocolat.'],[1,'Lundi de Pâques',''],[39,'Ascension','Jésus monte au ciel.'],[49,'Pentecôte','L\'Esprit saint descend sur les apôtres.']].forEach(x=>addE(addD(e,x[0]),'chretien',x[1],x[2]));
 let mom=lastSunday(y,4);if(ymd(mom)===ymd(addD(e,49)))mom=nthSunday(y,5,1);
 addE(mom,'famille','Fête des mères','On gâte les mamans.');addE(nthSunday(y,5,3),'famille','Fête des pères','On gâte les papas.');addE(nthSunday(y,2,1),'famille','Fête des grands-mères','On gâte les mamies.');addE(nthSunday(y,9,1),'famille','Fête des grands-pères','On gâte les papis.');
 if(DIPAVALI[y])addE(`${y}-${DIPAVALI[y]}`,'tamoul','Dipavali','La fête des lumières : lampes allumées, la lumière gagne sur l\'obscurité.');
 const fm={};const fmt=cal=>fm[cal]||(fm[cal]=new Intl.DateTimeFormat('en-u-ca-'+cal,{timeZone:'UTC',month:cal==='hebrew'?'long':'numeric',day:'numeric'}));
 // Calendriers lunaires : long à calculer sur un petit téléphone, donc gardé en mémoire du téléphone pour l'année (une seule fois par an).
 const LK='cp-lun-2-'+y;let lun=null;try{lun=JSON.parse(localStorage.getItem(LK)||'null')}catch(er){}
 if(!lun){lun=[];const cals=[...new Set(Object.values(LUNAR).flat().map(L=>L[0]))];
  for(let d=new Date(Date.UTC(y,0,1,12));d.getUTCFullYear()===y;d=addD(d,1)){const day={};
   for(const c of cals){try{const p={};for(const x of fmt(c).formatToParts(d))p[x.type]=x.value;day[c]=p}catch(er){}}
   for(const tr in LUNAR)LUNAR[tr].forEach((L,i)=>{const p=day[L[0]];if(p&&p.month===L[1]&&p.day===L[2])lun.push([ymd(d),tr,i])})}
  try{localStorage.setItem(LK,JSON.stringify(lun))}catch(er){}}
 for(const [d,tr,i] of lun){const L=LUNAR[tr]&&LUNAR[tr][i];if(L)addE(d,tr,L[3],L[4])}
 return feteCache[y]=map}
const ZOD=[['Capricorne',1,19],['Verseau',2,18],['Poissons',3,20],['Bélier',4,19],['Taureau',5,20],['Gémeaux',6,20],['Cancer',7,22],['Lion',8,22],['Vierge',9,22],['Balance',10,22],['Scorpion',11,21],['Sagittaire',12,21],['Capricorne',12,31]];
const CHZ=['Rat','Buffle','Tigre','Lapin','Dragon','Serpent','Cheval','Chèvre','Singe','Coq','Chien','Cochon'];
const zodiac=(m,d)=>ZOD.find(z=>m<z[1]||(m===z[1]&&d<=z[2]))[0];
function lifePath(s){let n=s.replace(/\D/g,'').split('').reduce((a,b)=>a+ +b,0);while(n>9&&n!==11&&n!==22)n=String(n).split('').reduce((a,b)=>a+ +b,0);return n}
const DKINDS=[['anniv','Anniversaire','🎂'],['mariage','Mariage','💍'],['souvenir','En souvenir de','🕯️'],['autre','Autre date','⭐']];
function upcoming(days){
 const out=[],now=new Date(),t0=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate(),12),trs=new Set(S.trads||defTrads(S.region));
 for(let i=0;i<days;i++){const d=new Date(t0+i*864e5),k=ymd(d),y=d.getUTCFullYear();
  (feteYear(y)[k]||[]).filter(e=>trs.has(e.tr)).forEach(e=>out.push({i,d,...e}));
  (S.dates||[]).forEach(x=>{if(x.date.slice(5)===k.slice(5)){const yr=+x.date.slice(0,4),age=yr>1800?y-yr:null,kd=DKINDS.find(z=>z[0]===x.kind)||DKINDS[3];
   const n=x.kind==='anniv'?`Anniversaire de ${x.name}${age?' ('+age+' ans)':''}`:x.kind==='mariage'?`Mariage de ${x.name}${age?' : '+age+' ans':''}`:x.kind==='souvenir'?`On pense à ${x.name}`:x.name;
   out.push({i,d,tr:'nous',n,m:kd[2],fam:x})}})}
 return out}
const whenLabel=(i,d)=>i===0?'Aujourd\'hui':i===1?'Demain':i<7?d.toLocaleDateString(LOC(),{weekday:'long',timeZone:'UTC'}):d.toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
function feteBanner(){if(!S.tiles.fetes)return'';const u=upcoming(8);if(!u.length)return'';
 return `<button class="fban panel glass" data-go="fetes">${svg('bougie')}<span>${u.slice(0,2).map(e=>`<b>${esc(cap(whenLabel(e.i,e.d)))}</b> · ${esc(e.n)}`).join('<br>')}</span></button>`}
VIEWS.fetes=async()=>{
 const u=upcoming(75),trs=S.trads||defTrads(S.region);
 const showT=TRADS.filter(t=>fetAll||t[0]==='famille'||RELIG.includes(t[0])||REG().nat.includes(t[0])||trs.includes(t[0]));
 app.innerHTML=`${bar('Fêtes et dates')}
 <div class="label">Ce qui arrive</div><div class="stackv">${u.map(e=>`<div class="fete panel glass${e.i===0?' today':''}"><small>${esc(cap(whenLabel(e.i,e.d)))}${e.tr!=='nous'?' · '+esc((TRADS.find(t=>t[0]===e.tr)||['',''])[1]):''}</small><b>${e.tr==='nous'?esc(e.m)+' ':''}${esc(e.n)}</b>${e.tr!=='nous'&&e.m?`<p>${esc(e.m)}</p>`:''}</div>`).join('')||'<p class="hint">Rien dans les semaines à venir.</p>'}</div>
 <div class="label">Nos dates de famille</div><div class="panel glass sec">${(S.dates||[]).map(x=>{const k=DKINDS.find(z=>z[0]===x.kind)||DKINDS[3];return `<button class="rem dline" data-dt="${x.id}"><span class="ric">${k[2]}</span><div><b>${esc(x.name)}</b><small>${esc(k[1])} · ${new Date(x.date+'T12:00:00Z').toLocaleDateString(LOC(),{day:'numeric',month:'long',timeZone:'UTC',...(+x.date.slice(0,4)>1800?{year:'numeric'}:{})})}</small></div></button>`}).join('')||'<p class="hint">Anniversaires, mariages, et ceux à qui on pense.</p>'}
  <button class="btn ghost" id="ad">${svg('plus')}Ajouter une date</button></div>
 <div class="label">Nos traditions</div><div class="chips">${showT.map(t=>`<button data-tr="${t[0]}" aria-pressed="${trs.includes(t[0])}">${esc(t[1])}</button>`).join('')}${fetAll?'':`<button id="fall">+ Autres pays</button>`}</div>`;
 const fa=document.getElementById('fall');if(fa)fa.onclick=()=>{fetAll=true;render()};
 app.querySelectorAll('[data-tr]').forEach(b=>b.onclick=async()=>{const s=new Set(S.trads||trs);s.has(b.dataset.tr)?s.delete(b.dataset.tr):s.add(b.dataset.tr);S.trads=[...s];await save();const y=scrollY;await render();scrollTo(0,y)});
 document.getElementById('ad').onclick=()=>dateSheet();
 app.querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>dateInfo((S.dates||[]).find(x=>x.id===b.dataset.dt)));
};
function dateSheet(x0){
 const x={kind:'anniv',...x0};const known=!x.date||+x.date.slice(0,4)>1800;
 modal(`<h2>${x.id?'Modifier':'Ajouter'} une date</h2>
 <label class="field">Quoi<select id="dk">${DKINDS.map(k=>`<option value="${k[0]}"${k[0]===x.kind?' selected':''}>${k[2]} ${k[1]}</option>`).join('')}</select></label>
 <label class="field">Qui (ou quoi)<input id="dn" value="${esc(x.name||'')}" placeholder="${esc(EX('kids'))}, Papy, Maman et Papa…" autocomplete="off"></label>
 <label class="field">Date<input type="date" id="dd" value="${x.date&&known?x.date:x.date?'2000'+x.date.slice(4):''}"></label>
 <label class="check"><input type="checkbox" id="dy"${known?'':' checked'}>Je ne connais pas l'année</label>
 <button class="btn" id="ok">Enregistrer</button>${x.id?`<button class="btn danger" id="rm">${svg('trash')}Supprimer</button>`:''}<button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  const rm=el.querySelector('#rm');if(rm)rm.onclick=async()=>{S.dates=(S.dates||[]).filter(z=>z.id!==x.id);await save();close();render()};
  el.querySelector('#ok').onclick=async()=>{const n=el.querySelector('#dn').value.trim(),d=el.querySelector('#dd').value;if(!n||!d){toast('Il faut un nom et une date');return}
   x.name=n;x.kind=el.querySelector('#dk').value;x.date=el.querySelector('#dy').checked?'0000'+d.slice(4):d;if(!x.id)x.id=uid();
   S.dates=(S.dates||[]).filter(z=>z.id!==x.id).concat([x]).sort((a,b)=>a.date.slice(5).localeCompare(b.date.slice(5)));await save();close();render()};
 });
}
function dateInfo(x){
 const y=+x.date.slice(0,4),m=+x.date.slice(5,7),d=+x.date.slice(8,10),k=DKINDS.find(z=>z[0]===x.kind)||DKINDS[3];
 const rows=[['Signe',zodiac(m,d)]];if(y>1800){rows.push(['Signe chinois',CHZ[((y-4)%12+12)%12]+(m<3?' (ou le précédent, selon la date du Nouvel An chinois)':'')]);rows.push(['Chemin de vie',String(lifePath(x.date))]);rows.unshift(['Année',String(y)])}
 modal(`<h2>${k[2]} ${esc(x.name)}</h2><p class="hint">${esc(k[1])}</p><div class="panel sec">${rows.map(r=>`<div class="rem"><div><small>${esc(r[0])}</small><b>${esc(r[1])}</b></div></div>`).join('')}</div>
 <p class="note">Les signes et le chemin de vie sont donnés pour le plaisir, selon les traditions.</p><button class="btn ghost" id="ed">${svg('pen')}Modifier</button><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#ed').onclick=()=>{close();dateSheet(x)}});
}

/* ---------- Trésors en ligne : messages du futur et histoires de Mamie et Papy ---------- */
let TR=[];
const trSrc=t=>apiBase()+t.media+'?t='+encodeURIComponent(F.token);
function trMedia(t){if(!t.media)return'';const s=esc(trSrc(t));return /^video/.test(t.media_type)?`<video src="${s}" controls playsinline preload="metadata"></video>`:/^audio/.test(t.media_type)?`<audio src="${s}" controls preload="none"></audio>`:`<img loading="lazy" decoding="async" src="${s}" alt="">`}
const needFam=what=>`<div class="panel empty"><b>${what} se gardent en ligne pour toute la famille</b>Créez d'abord l'espace famille : Réglages, puis « Famille en ligne ».</div>`;
async function loadTr(){try{TR=(await api('/api/tresors')).tresors}catch(e){toast('Pas de réseau')}}
async function sendTr(fields,blob,name){if(blob&&blob.size>25e6){toast('Trop gros : 25 Mo maximum (une vidéo de moins d\'une minute)');return false}
 const fd=new FormData();for(const k in fields)if(fields[k]!=null&&fields[k]!=='')fd.append(k,fields[k]);if(blob)fd.append('file',blob,name);
 try{const r=await api('/api/tresors',{method:'POST',body:fd});CJ=null;return r||true}catch(e){toast(e.status===413?'Trop gros (25 Mo maximum)':"Pas enregistré : vérifiez le réseau");return false}}
const EVENTS=['ses 18 ans','son mariage','la naissance de son premier enfant','son diplôme','quand je ne serai plus là'];
VIEWS.futur=async()=>{
 if(!F){app.innerHTML=bar('Messages du futur')+needFam('Les messages du futur');return}
 await loadTr();const list=TR.filter(t=>t.kind==='capsule');
 app.innerHTML=`${bar('Messages du futur')}
 <div class="qday panel glass"><h2>Un message à ouvrir plus tard</h2><p class="hint">Pour les 18 ans d'un petit-enfant, un mariage, ou pour plus tard. Il reste scellé jusqu'au jour dit.</p><button class="btn" id="nw">${svg('lettre')}Écrire un message du futur</button></div>
 <div class="stackv">${list.map(t=>{const when=t.openAt?'le '+new Date(t.openAt).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'}):t.event?'pour '+t.event:'';
  return `<div class="caps panel glass${t.locked?' sealed':''}"><small>De ${esc(t.author||'?')}${t.to?' · pour '+esc(t.to):''}</small><b>${t.locked?'🔒 ':'📬 '}${esc(t.title)}</b>
  ${t.locked?`<p class="hint">S'ouvrira ${esc(when)}.</p>${t.mine?`<details><summary>Relire mon message</summary>${t.text?`<p class="souvtxt">${esc(t.text)}</p>`:''}${trMedia(t)}</details>`:''}${!t.openAt&&!t.mine?`<button class="mini" data-op="${t.id}">C'est arrivé : l'ouvrir</button>`:''}`
   :`${t.text?`<p class="souvtxt">${esc(t.text)}</p>`:''}${trMedia(t)}`}
  ${t.mine||F.role==='parent'?`<button class="mini" data-del="${t.id}">${svg('trash')}</button>`:''}</div>`}).join('')}</div>`;
 document.getElementById('nw').onclick=()=>capsSheet({});
 app.querySelectorAll('[data-op]').forEach(b=>b.onclick=async()=>{if(!await ask('Ouvrir ce message ?','Faites-le seulement si le grand jour est arrivé. Toute la famille sera prévenue.','Oui, ouvrir'))return;try{await api('/api/tresors/'+b.dataset.op+'/open',{method:'POST'});render()}catch(e){toast('Pas de réseau')}});
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer ce message ?','Il sera effacé pour toujours.','Oui, supprimer',true))return;try{await api('/api/tresors/'+b.dataset.del,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
};
function capsSheet(c){
 c.mode=c.mode||'event';
 modal(`<h2>Message du futur</h2>
 <label class="field">Pour qui<input id="cto" value="${esc(c.to||'')}" placeholder="${esc(EX('kids'))}…" autocomplete="off"></label>
 <label class="field">Titre<input id="cti" value="${esc(c.title||'')}" placeholder="Pour tes 18 ans" autocomplete="off"></label>
 <h3>Quand l'ouvrir</h3><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-md="event" aria-pressed="${c.mode==='event'}">Un grand jour</button><button data-md="date" aria-pressed="${c.mode==='date'}">À une date</button></div>
 ${c.mode==='date'?`<label class="field" style="margin-top:10px">Date d'ouverture<input type="date" id="cda" value="${esc(c.day||'')}"></label>`:`<div class="chips" style="margin-top:10px">${EVENTS.map(e=>`<button data-ev="${esc(e)}" aria-pressed="${c.event===e}">${esc(e)}</button>`).join('')}</div>`}
 <h3>Le message</h3>${c.text?`<p class="souvtxt">${esc(c.text)}</p>`:''}${c.blob?`<p class="hint">✓ ${/^video/.test(c.blob.type)?'Vidéo':/^audio/.test(c.blob.type)?'Voix':'Photo'} ajoutée</p>`:''}
 <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button id="tx">${svg('mic')}<br>${c.text?'Compléter':'Parler'}</button><button id="vx">${svg('wave')}<br>Ma voix</button><button id="vd">${svg('cam')}<br>Vidéo</button></div>
 <button class="btn" id="ok" style="margin-top:12px">${svg('cle')}Sceller le message</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{c.to=el.querySelector('#cto').value.trim();c.title=el.querySelector('#cti').value.trim();const da=el.querySelector('#cda');if(da)c.day=da.value};
  el.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{keep();c.mode=b.dataset.md;close();capsSheet(c)});
  el.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{c.event=b.dataset.ev;el.querySelectorAll('[data-ev]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  el.querySelector('#tx').onclick=()=>{keep();close();textSheet(c.text||'',true,t=>{c.text=t;capsSheet(c)})};
  el.querySelector('#vx').onclick=()=>{keep();close();voiceSheet(b=>{c.blob=b;capsSheet(c)})};
  el.querySelector('#vd').onclick=async()=>{keep();const f=await readFile(document.getElementById('fileVid'));if(!f.length)return;c.blob=f[0];close();capsSheet(c)};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!c.title){toast('Donnez un titre');return}if(!c.text&&!c.blob){toast('Dites ou enregistrez votre message');return}
   let openAt=null;if(c.mode==='date'){if(!c.day){toast('Choisissez la date');return}openAt=new Date(c.day+'T08:00:00').getTime();if(openAt<Date.now()){toast('Choisissez une date à venir');return}}else if(!c.event){toast('Choisissez le grand jour');return}
   const b=el.querySelector('#ok');b.disabled=true;b.textContent='Envoi…';
   const ok=await sendTr({kind:'capsule',title:c.title,to:c.to,text:c.text,openAt,event:c.mode==='event'?c.event:''},c.blob,c.blob?(c.blob.name||'message.'+(/video/.test(c.blob.type)?'mp4':'m4a')):null);
   if(ok){close();toast('Message scellé');if(view==='futur')render()}else{b.disabled=false;b.textContent='Sceller le message'}};
 });
}
VIEWS.histoires=async()=>{
 if(!F){app.innerHTML=bar('Histoires du soir')+needFam('Les histoires');return}
 await loadTr();const list=TR.filter(t=>t.kind==='histoire');
 app.innerHTML=`${bar('Histoires du soir')}
 <div class="night"><h2>${svg('nuit')} La voix de la famille</h2><p>Mamie, Papy, racontez une histoire, un conte, un souvenir. Elle restera ici pour les petits-enfants, pour toujours.</p><button class="btn" id="nw">${svg('mic')}Enregistrer une histoire</button></div>
 <div class="stackv">${list.map(t=>`<div class="story panel glass"><small>Racontée par ${esc(t.author||'?')} · ${new Date(t.created).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}</small><b>${esc(t.title)}</b>${trMedia(t)}${t.text?`<p class="souvtxt">${esc(t.text)}</p>`:''}${t.mine||F.role==='parent'?`<button class="mini" data-del="${t.id}">${svg('trash')}</button>`:''}</div>`).join('')||'<p class="hint" style="margin:12px 4px">Pas encore d\'histoire.</p>'}</div>`;
 document.getElementById('nw').onclick=()=>voiceAsk('Le titre de l\'histoire','Par exemple : « '+EX('conte')+' », « Quand j\'étais petite ».','Titre',title=>voiceSheet(async b=>{toast('Envoi…');if(await sendTr({kind:'histoire',title},b,'histoire.'+(b.type.includes('mp4')?'m4a':'webm'))){toast('Histoire gardée');render()}}));
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer cette histoire ?','Elle sera effacée pour toujours.','Oui, supprimer',true))return;try{await api('/api/tresors/'+b.dataset.del,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
};


/* ---------- Trésors à plusieurs morceaux : lieux, objets, savoir-faire ---------- */
async function imgBlob(f){const im=await loadImg(f);const b=await toBlob(fit(im,1600),.82);URL.revokeObjectURL(im.src);return b}
const extOf=b=>/video/.test(b.type)?(b.type.includes('webm')?'webm':'mp4'):/audio/.test(b.type)?(b.type.includes('mp4')?'m4a':b.type.includes('ogg')?'ogg':'webm'):/pdf/.test(b.type)?'pdf':'jpg';
const kids=id=>TR.filter(t=>t.parent===id).sort((a,b)=>a.created-b.created);
const canEdit=t=>t.mine||(F&&F.role==='parent');
function pickPhoto(title){return new Promise(res=>{modal(`<h2>${esc(title||'Une photo')}</h2><button class="btn" id="pc">${svg('cam')}Prendre une photo</button><button class="btn ghost" id="pg">${svg('photo')}Choisir une photo</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
 const pick=async id=>{close();const f=await readFile(document.getElementById(id));if(!f.length){res(null);return}try{res(await imgBlob(f[0]))}catch(e){toast("Cette photo n'a pas pu être ouverte");res(null)}};
 el.querySelector('#pc').onclick=()=>pick('fileCam');el.querySelector('#pg').onclick=()=>pick('fileImg');el.querySelector('#cx').onclick=()=>{close();res(null)}})})}
function pickVideo(){return new Promise(res=>{modal(`<h2>Une vidéo</h2><p class="hint">Courte de préférence : moins d'une minute.</p><button class="btn" id="pc">${svg('cam')}Filmer</button><button class="btn ghost" id="pg">${svg('film')}Choisir une vidéo</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
 const pick=async id=>{close();const f=await readFile(document.getElementById(id));res(f.length?f[0]:null)};
 el.querySelector('#pc').onclick=()=>pick('fileVid');el.querySelector('#pg').onclick=()=>pick('fileVidPick');el.querySelector('#cx').onclick=()=>{close();res(null)}})})}
function piecesHTML(id){const k=kids(id);if(!k.length)return'<p class="hint" style="margin:4px">Rien encore. Ajoutez une photo, votre voix, un récit ou une vidéo.</p>';
 return `<div class="stackv">${k.map(p=>`<div class="caps panel glass">${trMedia(p)}${p.text?`<p class="souvtxt">${esc(p.text)}</p>`:''}<small>${esc(p.author||'')} · ${new Date(p.created).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}</small>${canEdit(p)?`<button class="mini" data-delp="${p.id}" aria-label="Supprimer">${svg('trash')}</button>`:''}</div>`).join('')}</div>`}
const addBar=()=>`<div class="seg" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-top:12px"><button data-add="photo">${svg('photo')}<br>Photo</button><button data-add="voix">${svg('mic')}<br>Ma voix</button><button data-add="texte">${svg('pen')}<br>Raconter</button><button data-add="video">${svg('film')}<br>Vidéo</button></div>`;
function wirePieces(parent){
 app.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addPiece(parent,b.dataset.add));
 app.querySelectorAll('[data-delp]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer ?','Ce souvenir sera effacé pour toute la famille.','Oui, supprimer',true))return;try{await api('/api/tresors/'+b.dataset.delp,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
}
async function addPiece(parent,how){
 const send=async(fields,blob)=>{toast('Envoi…');if(await sendTr({kind:'piece',parent,...fields},blob,blob?'souvenir.'+extOf(blob):null)){toast('Ajouté');render()}};
 if(how==='texte')return textSheet('',true,t=>send({text:t}));
 if(how==='voix')return voiceSheet(b=>send({},b));
 if(how==='video'){const f=await pickVideo();if(f)send({},f);return}
 const f=await pickPhoto();if(f)send({},f);
}
async function trDelete(t,back){if(!await ask('Supprimer « '+t.title+' » ?','Il sera effacé pour toute la famille, avec ses photos et ses voix.','Oui, supprimer',true))return;try{await api('/api/tresors/'+t.id,{method:'DELETE'});go(back)}catch(e){toast('Pas de réseau')}}
async function trPatch(id,b){try{await api('/api/tresors/'+id,{method:'PATCH',json:b});return true}catch(e){toast('Pas de réseau');return false}}

/* ---------- Carte de vie ---------- */
const PKINDS=[['naissance','Né ici','👶','#c98a00'],['vecu','Vécu ici','🏠','#0b6e6a'],['mariage','Mariage','💍','#b23a48'],['travail','Travail','🛠️','#2f5d9e'],['voyage','Voyage','✈️','#5a3ea6'],['autre','Autre','⭐','#7a5200']];
const pk=k=>PKINDS.find(x=>x[0]===k)||PKINDS[5];
let LMAP=null,carteF='tout';
function leaflet(){if(window.L)return Promise.resolve();return new Promise((res,rej)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='lib/leaflet.css';document.head.append(l);const s=document.createElement('script');s.src='lib/leaflet.js';s.onload=res;s.onerror=rej;document.head.append(s)})}
const yearOf=t=>{const m=String((t.data&&(t.data.date||t.data.when))||'').match(/\d{4}/);return m?+m[0]:9999};
const lieux=()=>TR.filter(t=>t.kind==='lieu'&&t.data&&isFinite(t.data.lat)&&isFinite(t.data.lon)).sort((a,b)=>yearOf(a)-yearOf(b)||a.created-b.created);
async function drawMap(el,list,o={}){
 if(LMAP){try{LMAP.remove()}catch(e){}LMAP=null}
 if(!el)return null;
 try{await leaflet()}catch(e){el.innerHTML='<div class="empty"><b>Pas de carte</b>Elle a besoin d\'Internet.</div>';return null}
 if(!el.isConnected)return null;
 const map=L.map(el,{worldCopyJump:true,zoomSnap:.5}).setView([20,15],2);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);
 const pts=[];
 list.forEach(t=>{const k=pk(t.data.type),ll=[+t.data.lat,+t.data.lon];pts.push(ll);
  L.marker(ll,{title:t.title,icon:L.divIcon({className:'lpin',html:`<span style="background:${k[3]}">${k[2]}</span>`,iconSize:[44,44],iconAnchor:[22,42]})}).addTo(map).on('click',()=>o.onPick?o.onPick(t):go('lieu',t.id))});
 if(pts.length>1&&o.line!==false)L.polyline(pts,{color:'#b23a48',weight:3,dashArray:'6 9',opacity:.75}).addTo(map);
 if(pts.length===1)map.setView(pts[0],o.zoom||7);else if(pts.length)map.fitBounds(pts,{padding:[34,34],maxZoom:7});
 LMAP=map;setTimeout(()=>{try{map.invalidateSize()}catch(e){}},250);return map}
VIEWS.carte=async()=>{
 if(!F){app.innerHTML=bar('Carte de vie')+needFam('Les lieux de la carte de vie');return}
 await loadTr();const all=lieux(),list=carteF==='tout'?all:all.filter(t=>t.data.type===carteF);
 app.innerHTML=`${bar('Carte de vie')}
 <div id="map" class="lmap panel"></div>
 ${all.length?`<div class="chips" style="margin-top:12px"><button data-f="tout" aria-pressed="${carteF==='tout'}">Tout (${all.length})</button>${PKINDS.filter(k=>all.some(t=>t.data.type===k[0])).map(k=>`<button data-f="${k[0]}" aria-pressed="${carteF===k[0]}">${k[2]} ${k[1]}</button>`).join('')}</div>`:''}
 <div class="row" style="margin-top:12px"><button class="btn" id="nw">${svg('plus')}Ajouter un lieu</button><button class="btn ghost" id="tour"${list.length<2?' disabled style="opacity:.5"':''}>${svg('play')}Le voyage d'une vie</button></div>
 <div class="stackv" style="margin-top:12px">${list.map(t=>{const k=pk(t.data.type),n=kids(t.id).length;return `<button class="place panel glass" data-pl="${t.id}"><span class="pin" style="background:${k[3]}">${k[2]}</span><span><b>${esc(t.title)}</b><small>${esc(k[1])}${t.data.when?' · '+esc(t.data.when):''}${t.data.who?' · '+esc(t.data.who):''}${n?` · ${n} souvenir${n>1?'s':''}`:''}</small></span></button>`}).join('')||`<div class="panel empty"><b>La carte attend ses premiers lieux</b>Le lieu de naissance, la maison d'enfance, le mariage, le travail, les voyages…</div>`}</div>`;
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{carteF=b.dataset.f;render()});
 app.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>go('lieu',b.dataset.pl));
 document.getElementById('nw').onclick=()=>placeSheet({});
 document.getElementById('tour').onclick=()=>{if(list.length>1)lifeTour(list)};
 drawMap(document.getElementById('map'),list);
};
VIEWS.lieu=async()=>{
 if(!F){go('carte');return}
 await loadTr();const t=TR.find(x=>x.id===param&&x.kind==='lieu');if(!t){go('carte');return}
 const k=pk(t.data.type);
 app.innerHTML=`${bar(t.title,'carte')}
 <div id="map" class="lmap small panel"></div>
 <div class="caps panel glass" style="margin-top:12px"><small>${k[2]} ${esc(k[1])}${t.data.when?' · '+esc(t.data.when):''}</small><b>${esc(t.title)}</b>${t.data.who?`<p style="margin:0">Avec ${esc(t.data.who)}</p>`:''}${t.data.place&&t.data.place!==t.title?`<small>${esc(t.data.place)}</small>`:''}<small>Ajouté par ${esc(t.author||'?')}</small></div>
 <div class="label">Souvenirs de ce lieu</div>${piecesHTML(t.id)}${addBar()}
 ${canEdit(t)?`<div class="row" style="margin-top:14px"><button class="btn ghost" id="ed">${svg('pen')}Modifier</button><button class="btn ghost" id="rm">${svg('trash')}Supprimer</button></div>`:''}`;
 wirePieces(t.id);
 const ed=document.getElementById('ed');if(ed){ed.onclick=()=>placeSheet({...t.data,id:t.id,title:t.title});document.getElementById('rm').onclick=()=>trDelete(t,'carte')}
 drawMap(document.getElementById('map'),[t],{zoom:8,onPick:()=>{}});
};
async function geoSearch(q){
 const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=fr&q='+encodeURIComponent(q));
 if(!r.ok)throw new Error('geo');return (await r.json()).map(x=>({name:x.name||String(x.display_name).split(',')[0],place:String(x.display_name).split(',').slice(0,3).join(',').trim(),lat:+(+x.lat).toFixed(5),lon:+(+x.lon).toFixed(5)}))}
function placeSheet(p){
 p.type=p.type||'vecu';
 modal(`<h2>${p.id?'Modifier le lieu':'Un lieu de la vie'}</h2>
 <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${PKINDS.map(k=>`<button data-k="${k[0]}" aria-pressed="${p.type===k[0]}">${k[2]}<br>${k[1]}</button>`).join('')}</div>
 <label class="field" style="margin-top:12px">Où ?<span class="srow"><input id="pq" value="${esc(p.q||p.place||'')}" placeholder="${esc(EX('lieu'))}" autocomplete="off"><button class="mini" id="ps">Chercher</button></span></label>
 <div id="pr">${p.lat!=null?`<p class="hint">📍 ${esc(p.place||p.title||'')} ✓</p>`:''}</div>
 <button class="mini" id="here" style="margin-bottom:12px">📍 Je suis à cet endroit maintenant</button>
 <label class="field">Nom affiché<input id="pt" value="${esc(p.title||'')}" placeholder="La maison de la rue des Bougainvilliers" autocomplete="off"></label>
 <label class="field">Quand ?<input id="pw" value="${esc(p.when||'')}" placeholder="1975, ou de 1968 à 1982" autocomplete="off"></label>
 <label class="field">Date précise, si vous la connaissez<input type="date" id="pd" value="${esc(p.date||'')}"></label>
 <label class="field">Avec qui ?<input id="po" value="${esc(p.who||'')}" placeholder="Mamie et Papy, toute la famille…" autocomplete="off"></label>
 <button class="btn" id="ok">${svg('pin')}${p.id?'Enregistrer':'Mettre sur la carte'}</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const q=s=>el.querySelector(s);
  const keep=()=>{p.q=q('#pq').value.trim();p.title=q('#pt').value.trim();p.when=q('#pw').value.trim();p.date=q('#pd').value;p.who=q('#po').value.trim()};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{p.type=b.dataset.k;el.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  const search=async()=>{keep();if(!p.q){toast('Dites ou écrivez le lieu');return}const pr=q('#pr');pr.innerHTML='<p class="hint">Recherche…</p>';
   try{const r=await geoSearch(p.q);if(!r.length){pr.innerHTML='<p class="hint">Rien trouvé. Essayez la ville ou le pays.</p>';return}
    pr.innerHTML=`<p class="hint">Touchez le bon lieu :</p><div class="stackv" style="margin-bottom:12px">${r.map((x,i)=>`<button class="mini" data-r="${i}" style="text-align:left;min-height:52px">📍 ${esc(x.place)}</button>`).join('')}</div>`;
    pr.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const x=r[+b.dataset.r];p.lat=x.lat;p.lon=x.lon;p.place=x.place;if(!q('#pt').value.trim())q('#pt').value=x.name;pr.innerHTML=`<p class="hint">📍 ${esc(x.place)} ✓</p>`})}
   catch(e){pr.innerHTML='<p class="hint">La recherche a besoin d\'Internet.</p>'}};
  q('#ps').onclick=search;q('#pq').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();search()}});
  q('#here').onclick=()=>{if(!navigator.geolocation){toast('Position indisponible');return}toast('Recherche de la position…');navigator.geolocation.getCurrentPosition(pos=>{p.lat=+pos.coords.latitude.toFixed(5);p.lon=+pos.coords.longitude.toFixed(5);p.place='Ma position';q('#pr').innerHTML='<p class="hint">📍 Votre position ✓</p>';if(!q('#pt').value.trim())q('#pt').focus()},()=>toast('Autorisez la position pour l\'utiliser'),{enableHighAccuracy:true,timeout:15000})};
  q('#cx').onclick=close;
  q('#ok').onclick=async()=>{keep();if(p.lat==null){toast('Cherchez d\'abord le lieu, puis touchez-le');return}if(!p.title)p.title=(p.place||'').split(',')[0];if(!p.title){toast('Donnez un nom au lieu');return}
   const data={type:p.type,lat:p.lat,lon:p.lon,place:p.place||'',when:p.when,date:p.date,who:p.who};const b=q('#ok');b.disabled=true;
   if(p.id){if(await trPatch(p.id,{title:p.title,data})){close();render()}else b.disabled=false;return}
   const r=await sendTr({kind:'lieu',title:p.title,data:JSON.stringify(data)});if(r){close();toast('Lieu ajouté : racontez-le !');go('lieu',r.id)}else b.disabled=false};
 });
}
/* Le voyage d'une vie : la carte vole d'un lieu à l'autre, dans l'ordre des années */
async function lifeTour(list){
 const v=document.createElement('div');v.className='viewer tourv';
 v.innerHTML=`<div id="tmap" style="flex:1;min-height:0"></div><div class="tcard"><small id="tk"></small><b id="tt"></b><div id="tm"></div></div>
 <div class="vbar"><button id="pv">${svg('prev')}</button><button id="cx">Fermer</button><button id="nx">${svg('next')}</button></div>`;
 document.body.append(v);let i=0;
 const map=await drawMap(v.querySelector('#tmap'),list,{onPick:t=>{i=list.indexOf(t);step()}});
 const step=()=>{const t=list[i],k=pk(t.data.type),ps=kids(t.id),ph=ps.find(p=>/^image/.test(p.media_type||'')),vo=ps.find(p=>/^audio/.test(p.media_type||'')),tx=ps.find(p=>p.text);
  v.querySelector('#tk').textContent=`${i+1} / ${list.length} · ${k[2]} ${k[1]}${t.data.when?' · '+t.data.when:''}`;v.querySelector('#tt').textContent=t.title;
  v.querySelector('#tm').innerHTML=`${ph?`<img loading="lazy" decoding="async" src="${esc(trSrc(ph))}" alt="">`:''}${tx?`<p>${esc(tx.text.length>220?tx.text.slice(0,220)+'…':tx.text)}</p>`:''}${vo?`<audio src="${esc(trSrc(vo))}" controls></audio>`:''}`;
  if(map)map.flyTo([+t.data.lat,+t.data.lon],7,{duration:2.2})};
 v.querySelector('#pv').onclick=()=>{i=(i-1+list.length)%list.length;step()};
 v.querySelector('#nx').onclick=()=>{i=(i+1)%list.length;step()};
 v.querySelector('#cx').onclick=()=>{v.remove();render()};
 step();
}

/* ---------- La boîte à objets ---------- */
VIEWS.objets=async()=>{
 if(!F){app.innerHTML=bar('Boîte à objets')+needFam('Les objets et leur histoire');return}
 await loadTr();const list=TR.filter(t=>t.kind==='objet');
 app.innerHTML=`${bar('Boîte à objets')}
 <div class="qday panel glass"><h2>Chaque objet a son histoire</h2><p class="hint">La montre de Papy, la marmite de Mamie, une médaille… Une photo, son histoire racontée, et à qui le transmettre.</p><button class="btn" id="nw">${svg('cam')}Ajouter un objet</button></div>
 <div class="ogrid">${list.map(t=>`<button class="obj panel glass" data-ob="${t.id}">${t.media?`<img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="" loading="lazy">`:`<span class="oph">${svg('cadeau')}</span>`}<b>${esc(t.title)}</b>${t.to?`<small>Pour ${esc(t.to)}</small>`:''}</button>`).join('')}</div>
 ${list.length?'':`<p class="hint" style="margin:12px 4px">La boîte est vide pour l'instant.</p>`}`;
 app.querySelectorAll('[data-ob]').forEach(b=>b.onclick=()=>go('objet',b.dataset.ob));
 document.getElementById('nw').onclick=async()=>{const ph=await pickPhoto('La photo de l\'objet');if(!ph)return;
  voiceAsk('Quel est cet objet ?','Par exemple : « La montre de Papy », « La marmite en fonte ».','Nom de l\'objet',async title=>{toast('Envoi…');const r=await sendTr({kind:'objet',title},ph,'objet.jpg');if(r)go('objet',r.id)})};
};
VIEWS.objet=async()=>{
 if(!F){go('objets');return}
 await loadTr();const t=TR.find(x=>x.id===param&&x.kind==='objet');if(!t){go('objets');return}
 app.innerHTML=`${bar(t.title,'objets')}
 <div class="caps panel glass">${t.media?`<img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="">`:''}<b>${esc(t.title)}</b><small>Ajouté par ${esc(t.author||'?')}</small>
 <div class="rem"><span class="ric">🎁</span><div><small>À transmettre à</small><b>${t.to?esc(t.to):'Pas encore choisi'}</b></div></div>
 ${canEdit(t)?`<button class="mini" id="to">${svg('heart')} ${t.to?'Changer':'Choisir'} à qui le transmettre</button>`:''}</div>
 <div class="label">Son histoire</div>${piecesHTML(t.id)}${addBar()}
 ${canEdit(t)?`<div class="row" style="margin-top:14px"><button class="btn ghost" id="ed">${svg('pen')}Renommer</button><button class="btn ghost" id="rm">${svg('trash')}Supprimer</button></div>`:''}`;
 wirePieces(t.id);
 const q=s=>document.getElementById(s);
 if(q('to'))q('to').onclick=()=>voiceAsk('À qui le transmettre ?','Le prénom de la personne, ou « à partager entre tous ».','Prénom',async n=>{if(await trPatch(t.id,{to:n}))render()});
 if(q('ed')){q('ed').onclick=()=>voiceAsk('Le nom de l\'objet','',t.title,async n=>{if(await trPatch(t.id,{title:n}))render()});q('rm').onclick=()=>trDelete(t,'objets')}
};

/* ---------- Transmissions : les savoir-faire en courtes vidéos ---------- */
const SCATS=['Cuisine','À quatre mains','Jardin','Bricolage','Couture et tricot','Chants et musique','Langue et expressions','Astuces de la maison','Autre'];
let savF='';
VIEWS.savoir=async()=>{
 if(!F){app.innerHTML=bar('Transmissions')+needFam('Les savoir-faire');return}
 await loadTr();const all=TR.filter(t=>t.kind==='savoir'),list=savF?all.filter(t=>(t.data||{}).cat===savF):all;
 app.innerHTML=`${bar('Transmissions')}
 <div class="qday panel glass"><h2>Les gestes qui ne s'écrivent pas</h2><p class="hint">${esc(regionPlats()[1])} de Mamie, tresser, greffer un manguier, une chanson… Filmez-le en une petite vidéo, il restera à la famille.</p><button class="btn" id="nw">${svg('film')}Filmer un savoir-faire</button></div>
 ${all.length?`<div class="chips"><button data-c="" aria-pressed="${!savF}">Tout</button>${SCATS.filter(c=>all.some(t=>(t.data||{}).cat===c)).map(c=>`<button data-c="${esc(c)}" aria-pressed="${savF===c}">${esc(c)}</button>`).join('')}</div>`:''}
 <div class="stackv">${list.map(t=>{const n=kids(t.id).length;return `<button class="place panel glass" data-sv="${t.id}"><span class="pin" style="background:var(--accent)">${svg('play')}</span><span><b>${esc(t.title)}</b><small>${esc((t.data||{}).cat||'')} · par ${esc(t.author||'?')}${n?` · ${n} étape${n>1?'s':''} en plus`:''}</small></span></button>`}).join('')||'<p class="hint" style="margin:12px 4px">Pas encore de savoir-faire filmé.</p>'}</div>`;
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{savF=b.dataset.c;render()});
 app.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>go('transmission',b.dataset.sv));
 document.getElementById('nw').onclick=()=>savSheet({});
};
function savSheet(s){
 modal(`<h2>Un savoir-faire</h2>
 <label class="field">Quoi ?<input id="st" value="${esc(s.title||'')}" placeholder="${esc(regionPlats()[0])} de Mamie" autocomplete="off"></label>
 <div class="chips">${SCATS.map(c=>`<button data-c="${esc(c)}" aria-pressed="${s.cat===c}">${esc(c)}</button>`).join('')}</div>
 ${s.blob?`<p class="hint">✓ Vidéo prête (${Math.round(s.blob.size/1e6)} Mo)</p>`:''}
 <button class="btn ${s.blob?'ghost':''}" id="vd">${svg('cam')}${s.blob?'Changer la vidéo':'Filmer ou choisir la vidéo'}</button>
 ${s.text?`<p class="souvtxt">${esc(s.text)}</p>`:''}<button class="btn ghost" id="tx">${svg('mic')}${s.text?'Changer les étapes':'Dire les étapes (facultatif)'}</button>
 <button class="btn" id="ok">${svg('send')}Garder pour la famille</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{s.title=el.querySelector('#st').value.trim()};
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{s.cat=b.dataset.c;el.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  el.querySelector('#vd').onclick=async()=>{keep();close();const f=await pickVideo();if(f)s.blob=f;savSheet(s)};
  el.querySelector('#tx').onclick=()=>{keep();close();textSheet(s.text||'',true,t=>{s.text=t;savSheet(s)})};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!s.title){toast('Dites ce que vous montrez');return}if(!s.blob){toast('Ajoutez la vidéo');return}
   const b=el.querySelector('#ok');b.disabled=true;b.textContent='Envoi… gardez l\'appli ouverte';
   const r=await sendTr({kind:'savoir',title:s.title,text:s.text,data:JSON.stringify({cat:s.cat||'Autre'})},s.blob,'savoir.'+extOf(s.blob));
   if(r){close();toast('Savoir-faire gardé');go('transmission',r.id)}else{b.disabled=false;b.textContent='Garder pour la famille'}};
 });
}
VIEWS.transmission=async()=>{
 if(!F){go('savoir');return}
 await loadTr();const t=TR.find(x=>x.id===param&&x.kind==='savoir');if(!t){go('savoir');return}
 app.innerHTML=`${bar(t.title,'savoir')}
 <div class="caps panel glass">${trMedia(t)}<b>${esc(t.title)}</b><small>${esc((t.data||{}).cat||'')} · montré par ${esc(t.author||'?')}</small>${t.text?`<p class="souvtxt">${esc(t.text)}</p><button class="mini" id="rd">${svg('play')} Lire à voix haute</button>`:''}</div>
 <div class="label">Étapes et astuces en plus</div>${piecesHTML(t.id)}${addBar()}
 ${canEdit(t)?`<button class="btn ghost" id="rm" style="margin-top:14px">${svg('trash')}Supprimer</button>`:''}`;
 wirePieces(t.id);
 const rd=document.getElementById('rd');if(rd)rd.onclick=()=>say(t.text);
 const rm=document.getElementById('rm');if(rm)rm.onclick=()=>trDelete(t,'savoir');
};

/* ---------- Rituel du dimanche ---------- */
const lymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const weekKey=(ts=Date.now())=>{const d=new Date(ts);d.setDate(d.getDate()+((7-d.getDay())%7));return lymd(d)}; // le dimanche qui termine la semaine
const dayLong=k=>new Date(k+'T12:00:00').toLocaleDateString(LOC(),{day:'numeric',month:'long'});
const weekLbl=k=>{const e=new Date(k+'T12:00:00'),b=new Date(e);b.setDate(e.getDate()-6);return `Semaine du ${b.getDate()}${b.getMonth()!==e.getMonth()?' '+b.toLocaleDateString(LOC(),{month:'long'}):''} au ${dayLong(k)}`};
VIEWS.dimanche=async()=>{
 if(mom.result&&mom.back==='dimanche')return momResult();
 if(!F){app.innerHTML=bar('Rituel du dimanche')+needFam('Les photos du dimanche');return}
 await loadTr();const all=TR.filter(t=>t.kind==='dimanche'&&t.media),wk=weekKey(),byW={};
 all.forEach(t=>{const k=(t.data||{}).week||weekKey(t.created);(byW[k]=byW[k]||[]).push(t)});
 const cur=byW[wk]||[],mineDone=cur.some(t=>t.mine),past=Object.keys(byW).filter(k=>k!==wk).sort().reverse();
 const grid=l=>`<div class="ogrid">${l.map(t=>`<div class="obj panel glass"><img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="" loading="lazy"><b>${esc(t.author||'?')}</b>${t.text?`<small>${esc(t.text)}</small>`:''}${canEdit(t)?`<button class="mini" data-del="${t.id}" aria-label="Supprimer">${svg('trash')}</button>`:''}</div>`).join('')}</div>`;
 app.innerHTML=`${bar('Rituel du dimanche')}
 <div class="sunday"><h2>${svg('soleil')} La semaine de chacun</h2><p>Chaque dimanche, chacun envoie une photo de sa semaine. Le soir, on regarde le petit film tous ensemble.</p>
 <button class="btn" id="nw">${svg('cam')}${mineDone?'Envoyer une autre photo':'Envoyer ma photo de la semaine'}</button></div>
 <div class="label">${esc(weekLbl(wk))}</div>
 ${cur.length?grid(cur)+`<button class="btn" data-film="${wk}" style="margin-top:12px">${svg('film')}Voir le film de la semaine</button>`:'<p class="hint" style="margin:4px">Pas encore de photo cette semaine.</p>'}
 ${past.map(k=>`<div class="label">${esc(weekLbl(k))}</div>${grid(byW[k])}<button class="btn ghost" data-film="${k}" style="margin-top:10px">${svg('film')}Revoir le film</button>`).join('')}`;
 document.getElementById('nw').onclick=async()=>{const ph=await pickPhoto('La photo de ma semaine');if(ph)dimSheet(ph)};
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer cette photo ?','Elle sera effacée pour toute la famille.','Oui, supprimer',true))return;try{await api('/api/tresors/'+b.dataset.del,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
 app.querySelectorAll('[data-film]').forEach(b=>b.onclick=async()=>{const l=byW[b.dataset.film]||[];b.disabled=true;b.textContent='Préparation des photos…';
  const pick=[];for(const t of l.slice(0,20)){try{const r=await fetch(trSrc(t));if(r.ok)pick.push({blob:await r.blob(),date:t.created})}catch(e){}}
  if(!pick.length){toast('Pas de réseau');render();return}
  mom.title='La semaine du '+dayLong(b.dataset.film);mom.tune='douce';mom.file=null;mom.back='dimanche';makeVideo(pick)});
};
function dimSheet(blob){const u=URL.createObjectURL(blob);
 modal(`<h2>Ma semaine</h2><img loading="lazy" decoding="async" src="${u}" alt="" style="width:100%;max-height:40vh;object-fit:contain;border-radius:14px">
 <label class="field" style="margin-top:12px">Un petit mot (facultatif)<input id="dw" placeholder="${esc(EX('semaine'))}" autocomplete="off" maxlength="140"></label>
 <button class="btn" id="ok">${svg('send')}Envoyer à la famille</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=()=>{URL.revokeObjectURL(u);close()};
  el.querySelector('#ok').onclick=async()=>{const b=el.querySelector('#ok');b.disabled=true;b.textContent='Envoi…';
   const r=await sendTr({kind:'dimanche',text:el.querySelector('#dw').value.trim(),data:JSON.stringify({week:weekKey()})},blob,'semaine.jpg');
   if(r){URL.revokeObjectURL(u);close();toast('Photo envoyée');if(view==='dimanche')render()}else{b.disabled=false;b.textContent='Envoyer à la famille'}};
 });
}

/* ---------- Coffre des volontés : ouvert en douceur ---------- */
const VKINDS=[['souhait','Mes souhaits','Comment j\'aimerais que les choses se passent','etoile'],['mot','Un mot pour…','Un message pour une personne','lettre'],['papier','Où sont mes papiers','Notaire, banque, assurances, clés…','cle']];
VIEWS.coffre=async()=>{
 if(!F){app.innerHTML=bar('Coffre des volontés')+needFam('Le coffre des volontés');return}
 await loadTr();const list=TR.filter(t=>t.kind==='volonte');
 const card=t=>{const vk=VKINDS.find(k=>k[0]===(t.data||{}).type)||VKINDS[0];
  const head=`<small>${esc(vk[1])} · de ${esc(t.author||'?')}${t.to?' · pour '+esc(t.to):''}</small><b>${t.locked?'🔒 ':''}${esc(t.title)}</b>`;
  const body=`${t.text?`<p class="souvtxt">${esc(t.text)}</p>`:''}${trMedia(t)}`;
  if(!t.locked)return `<div class="caps panel glass">${head}${body}${canEdit(t)?`<button class="mini" data-del="${t.id}">${svg('trash')}</button>`:''}</div>`;
  if(t.mine)return `<div class="caps panel glass sealed">${head}<p class="hint">Fermé. ${t.keys?`${t.keys} proche a demandé à l'ouvrir.`:'Personne n\'a demandé à l\'ouvrir.'}</p><details><summary>Relire</summary>${body}</details><div class="row"><button class="mini" data-op="${t.id}">Ouvrir maintenant</button><button class="mini" data-del="${t.id}">${svg('trash')} Supprimer</button></div></div>`;
  return `<div class="caps panel glass sealed">${head}<p class="hint">Gardé fermé jusqu'au bon moment.</p>${t.askedByMe?`<p class="hint"><b>Vous avez demandé l'ouverture.</b> Il faut l'accord d'un deuxième proche.</p>`:`<button class="mini" data-op="${t.id}">${svg('cle')} Demander l'ouverture</button>`}</div>`};
 app.innerHTML=`${bar('Coffre des volontés')}
 <div class="qday panel glass"><h2>Ce que je veux transmettre</h2><p class="hint">Mes souhaits, un mot pour chacun, où trouver mes papiers. Vous choisissez : visible tout de suite, ou gardé fermé jusqu'au bon moment.</p>
 <p class="hint">Un élément fermé s'ouvre quand vous le décidez, ou quand <b>deux proches</b> le demandent. Vous êtes prévenu à chaque demande.</p>
 <button class="btn" id="nw">${svg('coffre')}Ranger quelque chose dans le coffre</button></div>
 <div class="stackv">${list.map(card).join('')||'<p class="hint" style="margin:12px 4px">Le coffre est vide.</p>'}</div>
 <p class="note">Les papiers de santé n'ont pas leur place ici. Le plus sûr : écrire où se trouvent les papiers, plutôt que les photographier.</p>`;
 document.getElementById('nw').onclick=()=>volSheet({});
 app.querySelectorAll('[data-op]').forEach(b=>b.onclick=async()=>{const t=list.find(x=>x.id===b.dataset.op);
  if(!await ask(t.mine?'Ouvrir maintenant ?':'Demander l\'ouverture ?',t.mine?'Toute la famille pourra le lire.':'Le coffre s\'ouvre quand deux proches le demandent. L\'auteur et la famille sont prévenus.',t.mine?'Oui, ouvrir':'Oui, demander'))return;
  try{const r=await api('/api/tresors/'+t.id+'/open',{method:'POST'});toast(r.opened?'Ouvert':'Demande envoyée');render()}catch(e){toast('Pas de réseau')}});
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer ?','Il sera effacé pour toujours.','Oui, supprimer',true))return;try{await api('/api/tresors/'+b.dataset.del,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
};
function volSheet(c){
 c.type=c.type||'souhait';if(c.sealed==null)c.sealed=true;
 modal(`<h2>Dans le coffre</h2>
 <div class="seg">${VKINDS.map(k=>`<button data-k="${k[0]}" aria-pressed="${c.type===k[0]}">${svg(k[3])}<br>${esc(k[1])}</button>`).join('')}</div>
 ${c.type==='mot'?`<label class="field" style="margin-top:12px">Pour qui<input id="vto" value="${esc(c.to||'')}" placeholder="Pour ma fille, pour ${esc(EX('kids').split(',')[0])}…" autocomplete="off"></label>`:''}
 <label class="field" style="margin-top:12px">Titre<input id="vti" value="${esc(c.title||'')}" placeholder="${c.type==='papier'?'Où trouver les papiers de la maison':c.type==='mot'?'Pour toi, ma chérie':'Mes souhaits pour plus tard'}" autocomplete="off"></label>
 ${c.text?`<p class="souvtxt">${esc(c.text)}</p>`:''}${c.blob?`<p class="hint">✓ ${/^audio/.test(c.blob.type)?'Voix':'Photo'} ajoutée</p>`:''}
 <div class="seg"><button id="tx">${svg('mic')}<br>${c.text?'Compléter':'Parler'}</button><button id="vx">${svg('wave')}<br>Ma voix</button><button id="ph">${svg('cam')}<br>Photo</button></div>
 <h3>Qui peut le lire ?</h3><div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-s="1" aria-pressed="${c.sealed}">🔒 Fermé jusqu'au bon moment</button><button data-s="0" aria-pressed="${!c.sealed}">Visible par la famille</button></div>
 <button class="btn" id="ok" style="margin-top:12px">${svg('coffre')}Ranger dans le coffre</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{c.title=el.querySelector('#vti').value.trim();const to=el.querySelector('#vto');if(to)c.to=to.value.trim()};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{keep();c.type=b.dataset.k;close();volSheet(c)});
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{c.sealed=b.dataset.s==='1';el.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  el.querySelector('#tx').onclick=()=>{keep();close();textSheet(c.text||'',true,t=>{c.text=t;volSheet(c)})};
  el.querySelector('#vx').onclick=()=>{keep();close();voiceSheet(b=>{c.blob=b;volSheet(c)})};
  el.querySelector('#ph').onclick=async()=>{keep();close();const f=await pickPhoto();if(f)c.blob=f;volSheet(c)};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!c.title){toast('Donnez un titre');return}if(!c.text&&!c.blob){toast('Dites ou enregistrez ce que vous voulez transmettre');return}
   const b=el.querySelector('#ok');b.disabled=true;b.textContent='Envoi…';
   const r=await sendTr({kind:'volonte',title:c.title,to:c.type==='mot'?c.to:'',text:c.text,data:JSON.stringify({type:c.type,sealed:!!c.sealed})},c.blob,c.blob?'coffre.'+extOf(c.blob):null);
   if(r){close();toast('Rangé dans le coffre');if(view==='coffre')render()}else{b.disabled=false;b.textContent='Ranger dans le coffre'}};
 });
}

/* ---------- Ce jour-là : le même jour, les années passées ---------- */
let CJ=null;
async function cejourData(){
 const now=new Date(),md=lymd(now).slice(5),yr=now.getFullYear(),key=lymd(now);
 if(CJ&&CJ.key===key&&Date.now()-CJ.at<6e5)return CJ;
 const items=[],near=[];const mdOf=ts=>lymd(new Date(ts)).slice(5);
 const dist=ts=>{const d=new Date(ts);d.setFullYear(yr);return Math.round(Math.abs(d-new Date(key+'T12:00:00'))/864e5)};
 try{(await media()).forEach(m=>{const ts=m.taken||m.date,y=new Date(ts).getFullYear();if(y>=yr)return;const it={y,kind:'photo',m,ts};if(mdOf(ts)===md)items.push(it);else if(dist(ts)<=3)near.push(it)})}catch(e){}
 try{(await all('souvenirs')).forEach(s=>{const y=new Date(s.date).getFullYear();if(y<yr&&mdOf(s.date)===md)items.push({y,kind:'souv',s,ts:s.date})})}catch(e){}
 (S.dates||[]).forEach(x=>{const y=+x.date.slice(0,4);if(y>1800&&y<yr&&x.date.slice(5)===md)items.push({y,kind:'date',x})});
 if(F){try{const r=await api('/api/cejour?md='+md);r.posts.forEach(p=>items.push({y:new Date(p.created).getFullYear(),kind:'post',p}));r.tresors.forEach(t=>items.push({y:new Date(t.created).getFullYear(),kind:'tr',t}))}catch(e){}
  try{if(!TR.length)await loadTr();lieux().forEach(t=>{if(t.data.date&&t.data.date.slice(5)===md&&+t.data.date.slice(0,4)<yr)items.push({y:+t.data.date.slice(0,4),kind:'lieu',t})})}catch(e){}}
 items.sort((a,b)=>a.y-b.y);near.sort((a,b)=>b.ts-a.ts);
 CJ={key,at:Date.now(),items,near:near.slice(0,12),yr};return CJ}
function cjItem(it){
 if(it.kind==='photo'){const m=it.m;return `<button class="obj panel glass" data-cjm="${m.id}"><img loading="lazy" decoding="async" src="${m.thumb||''}" alt=""><small>${new Date(it.ts).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}</small></button>`}
 if(it.kind==='souv')return `<div class="caps panel glass"><small>Vous avez raconté</small><b>${esc(it.s.q||'')}</b>${it.s.text?`<p class="souvtxt">${esc(it.s.text.slice(0,300))}</p>`:''}</div>`;
 if(it.kind==='date'){const k=DKINDS.find(z=>z[0]===it.x.kind)||DKINDS[3];return `<div class="caps panel glass"><small>${k[2]} ${esc(k[1])}</small><b>${esc(it.x.name)}</b></div>`}
 if(it.kind==='post'){const p=it.p;return `<div class="caps panel glass"><small>${esc(p.author||'')} a partagé</small>${p.media&&/^(image|video|audio)/.test(p.media_type||'')?trMedia({media:p.media,media_type:p.media_type}):''}${p.text?`<p class="souvtxt">${esc(p.text)}</p>`:''}</div>`}
 if(it.kind==='lieu'){const k=pk(it.t.data.type);return `<button class="place panel glass" data-go="lieu" data-p="${it.t.id}"><span class="pin" style="background:${k[3]}">${k[2]}</span><span><b>${esc(it.t.title)}</b><small>${esc(k[1])}</small></span></button>`}
 const t=it.t,lbl={lieu:'Un lieu de la carte de vie',objet:'Un objet raconté',savoir:'Un savoir-faire',dimanche:'La photo du dimanche',histoire:'Une histoire du soir',piece:'Un souvenir ajouté'}[t.kind]||'';
 return `<div class="caps panel glass"><small>${esc(lbl)} · ${esc(t.author||'')}</small>${t.title?`<b>${esc(t.title)}</b>`:''}${t.media?trMedia(t):''}${t.text?`<p class="souvtxt">${esc(t.text.slice(0,300))}</p>`:''}</div>`}
VIEWS.cejour=async()=>{
 app.innerHTML=bar('Ce jour-là')+'<p class="hint">Je cherche dans vos souvenirs…</p>';
 const d=await cejourData();if(view!=='cejour')return;
 const by={};d.items.forEach(it=>{(by[it.y]=by[it.y]||[]).push(it)});
 const ys=Object.keys(by).sort((a,b)=>b-a);
 const block=y=>{const l=by[y],ph=l.filter(i=>i.kind==='photo'),ot=l.filter(i=>i.kind!=='photo'),n=d.yr-y;
  return `<div class="label">Il y a ${n} an${n>1?'s':''} · ${y}</div>${ph.length?`<div class="ogrid">${ph.map(cjItem).join('')}</div>`:''}<div class="stackv" style="margin-top:${ph.length?10:0}px">${ot.map(cjItem).join('')}</div>`};
 app.innerHTML=`${bar('Ce jour-là')}
 <div class="qday panel glass"><small>${esc(today())}</small><h2>${d.items.length?'Ce jour-là, les autres années':'Rien ce jour-là… pour l\'instant'}</h2><p class="hint">${d.items.length?'Les photos, les souvenirs et les nouvelles de la famille du même jour.':'Plus vous gardez de photos, de souvenirs et de dates, plus cette page se remplit.'}</p></div>
 ${ys.map(block).join('')}
 ${!d.items.length&&d.near.length?`<div class="label">Autour de ce jour, les autres années</div><div class="ogrid">${d.near.map(cjItem).join('')}</div>`:''}`;
 app.querySelectorAll('[data-cjm]').forEach(b=>b.onclick=async()=>{const all=await media();const i=all.findIndex(m=>m.id===b.dataset.cjm);if(i>=0)viewer(i)});
};
/* Petits rappels sur l'accueil : ce jour-là, rituel du dimanche */
async function homeExtras(){
 const box=document.getElementById('hx');if(!box)return;let h='';
 if(F&&S.tiles.dimanche&&new Date().getDay()===0){h+=`<button class="fban panel glass" data-go="dimanche">${svg('soleil')}<span><b>C'est dimanche !</b> Envoyez la photo de votre semaine à la famille.</span></button>`}
 if(S.tiles.cejour){try{const d=await cejourData();if(d.items.length){const y=d.items[0].y,n=d.yr-y;h+=`<button class="fban panel glass" data-go="cejour">${svg('horloge')}<span><b>Ce jour-là, il y a ${n} an${n>1?'s':''}</b> · ${d.items.length} souvenir${d.items.length>1?'s':''} à revoir</span></button>`}}catch(e){}}
 if(F&&(S.tiles.lettres||S.tiles.portraitmois)){try{TR=(await api('/api/tresors')).tresors;
  const nl=S.tiles.lettres?nonLues():[];if(nl.length){const t=nl[0];h=(nl.length>1?`<button class="fban panel glass neuf" data-go="lettres">${svg('lettre')}<span><b>${nl.length} lettres dans la boîte !</b> Touchez pour les voir.</span></button>`:`<button class="fban panel glass neuf" data-go="lettre" data-p="${t.id}">${svg('lettre')}<span><b>Une lettre de ${esc(t.author||'?')} !</b> Touchez pour la voir.</span></button>`)+h}
  const m=S.tiles.portraitmois&&curMois();if(m)h+=`<button class="fban panel glass" data-go="mois" data-p="${m.id}">${svg('etoile')}<span><b>À l'honneur ce mois-ci : ${esc(m.title)}</b> · ${kids(m.id).length} mot${kids(m.id).length>1?'s':''} de la famille</span></button>`;
  else if(S.tiles.portraitmois&&new Date().getDate()<=7)h+=`<button class="fban panel glass" data-go="portraitmois">${svg('etoile')}<span><b>Nouveau mois !</b> Qui met-on à l'honneur ?</span></button>`}catch(e){}}
 if(view==='accueil'&&box.isConnected){const h0=box.offsetHeight,y=scrollY;box.innerHTML=h;if(y>box.offsetTop)scrollTo(0,y+box.offsetHeight-h0)}
}

/* ---------- La chanson de la famille : paroles et voix de chacun ---------- */
const CCATS=[['berceuse','Berceuse'],['anciens','Chanson des anciens'],['fete','Pour les fêtes'],['notre','Notre chanson']];
const ccat=k=>(CCATS.find(c=>c[0]===k)||CCATS[3])[1];
let chantF='tout';
VIEWS.chansons=async()=>{
 if(!F){app.innerHTML=bar(face('chansons').name)+needFam('Les chansons de la famille');return}
 await loadTr();const all=TR.filter(t=>t.kind==='chanson').sort((a,b)=>a.title.localeCompare(b.title,'fr'));
 const list=chantF==='tout'?all:all.filter(t=>(t.data||{}).cat===chantF);
 app.innerHTML=`${bar(face('chansons').name)}
 <div class="qday panel glass"><h2>Les chansons de la famille</h2><p class="hint">Les berceuses, les chansons des anciens, celle qu'on chante à chaque fête. Les paroles et les voix de chacun, pour les chanter encore dans cinquante ans.</p>
 <button class="btn" id="nw">${svg('music')}Ajouter une chanson</button></div>
 ${all.length?`<div class="chips" style="margin:12px 0">${[['tout','Tout']].concat(CCATS).map(c=>`<button data-f="${c[0]}" aria-pressed="${chantF===c[0]}">${esc(c[1])}</button>`).join('')}</div>`:''}
 <div class="stackv">${list.map(t=>{const n=kids(t.id).filter(p=>p.media).length+(t.media?1:0);return `<button class="place panel glass" data-ch="${t.id}"><span class="pin" style="background:#5a3ea6">${svg('music')}</span><span><b>${esc(t.title)}</b><small>${esc(ccat((t.data||{}).cat))}${n?` · ${n} voix`:''}</small></span></button>`}).join('')||(all.length?'':'<p class="hint" style="margin:12px 4px">Pas encore de chanson.</p>')}</div>`;
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{chantF=b.dataset.f;render()});
 app.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>go('chanson',b.dataset.ch));
 document.getElementById('nw').onclick=()=>chantSheet({cat:'berceuse'});
};
function chantSheet(c){
 modal(`<h2>Une chanson de la famille</h2>
 <label class="field">Le titre<input id="ct" value="${esc(c.title||'')}" placeholder="La berceuse de Mamie" autocomplete="off"></label>
 <div class="label">Quelle sorte ?</div><div class="chips">${CCATS.map(k=>`<button data-k="${k[0]}" aria-pressed="${c.cat===k[0]}">${esc(k[1])}</button>`).join('')}</div>
 <label class="field" style="margin-top:12px">Qui la chantait ? (facultatif)<input id="cw" value="${esc(c.who||'')}" placeholder="Mamie, le soir…" autocomplete="off"></label>
 ${c.text?`<p class="souvtxt">${esc(c.text)}</p>`:''}<button class="btn ghost" id="pa">${svg('mic')}${c.text?'Changer les paroles':'Dire ou écrire les paroles'}</button>
 ${c.blob?`<p class="hint">✓ ${/^video/.test(c.blob.type)?'Vidéo prête':'Voix enregistrée'}</p>`:''}
 <div class="row"><button class="btn ghost" id="vx">${svg('mic')}La chanter</button><button class="btn ghost" id="vd">${svg('film')}En vidéo</button></div>
 <button class="btn" id="ok">${svg('send')}Garder pour la famille</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{c.title=el.querySelector('#ct').value.trim();c.who=el.querySelector('#cw').value.trim()};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{c.cat=b.dataset.k;el.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  el.querySelector('#pa').onclick=()=>{keep();close();textSheet(c.text||'',true,t=>{c.text=t;chantSheet(c)})};
  el.querySelector('#vx').onclick=()=>{keep();close();voiceSheet(b=>{c.blob=b;chantSheet(c)})};
  el.querySelector('#vd').onclick=async()=>{keep();close();const f=await pickVideo();if(f)c.blob=f;chantSheet(c)};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!c.title){toast('Donnez un titre');return}if(!c.text&&!c.blob){toast('Ajoutez les paroles ou votre voix');return}const b=el.querySelector('#ok');b.disabled=true;
   if(await sendTr({kind:'chanson',title:c.title,text:c.text||'',data:JSON.stringify({cat:c.cat,who:c.who})},c.blob,c.blob?'chanson.'+extOf(c.blob):null)){close();toast('Chanson gardée');if(view==='chansons')render()}else b.disabled=false};
 });
}
VIEWS.chanson=async()=>{
 if(!F){go('chansons');return}
 await loadTr();const t=TR.find(x=>x.id===param&&x.kind==='chanson');if(!t){go('chansons');return}
 const d=t.data||{},voix=[t,...kids(t.id)].filter(p=>p.media&&/^(audio|video)/.test(p.media_type||''));
 app.innerHTML=`${bar(t.title,'chansons')}
 <div class="caps panel glass">${trMedia(t)}<b>${esc(t.title)}</b><small>${esc(ccat(d.cat))}${d.who?' · '+esc(d.who):''} · ${esc(t.author||'')}</small>
 ${t.text?`<p class="souvtxt paroles">${esc(t.text)}</p>`:''}</div>
 ${voix.length>1?`<button class="btn" id="ch">${svg('play')}Tous en chœur (${voix.length} voix)</button>`:''}
 <div class="label">Les voix de la famille</div>${piecesHTML(t.id)}
 <button class="btn" id="sg" style="margin-top:12px">${svg('mic')}Chanter avec ma voix</button>
 <button class="btn ghost" id="sv">${svg('film')}Chanter en vidéo</button>
 ${canEdit(t)?`<button class="btn ghost" id="rm" style="margin-top:14px">${svg('trash')}Supprimer</button>`:''}`;
 wirePieces(t.id);
 const send=async b=>{toast('Envoi…');if(await sendTr({kind:'piece',parent:t.id},b,'voix.'+extOf(b))){toast('Ajouté');render()}};
 document.getElementById('sg').onclick=()=>voiceSheet(send);
 document.getElementById('sv').onclick=async()=>{const f=await pickVideo();if(f)send(f)};
 const ch=document.getElementById('ch');if(ch)ch.onclick=()=>{let i=0;const au=new Audio();const nx=()=>{const v=voix[i++];if(!v){toast('Bravo à tous !');return}toast(v.author||'');au.src=trSrc(v);au.play().catch(()=>toast('Le son ne marche pas ici'))};au.onended=nx;nx()};
 const rm=document.getElementById('rm');if(rm)rm.onclick=()=>trDelete(t,'chansons');
};

/* ---------- Le portrait du mois : chaque mois, quelqu'un à l'honneur ---------- */
const monthKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
const monthLbl=k=>{const s=new Date(k+'-15T12:00:00').toLocaleDateString(LOC(),{month:'long',year:'numeric'});return s.charAt(0).toUpperCase()+s.slice(1)};
const MQS=['Ce que j\'aime chez toi','Un souvenir avec toi','Ce que tu m\'as appris','Ce que je te souhaite'];
const curMois=()=>TR.find(t=>t.kind==='mois'&&(t.data||{}).month===monthKey());
VIEWS.portraitmois=async()=>{
 if(!F){app.innerHTML=bar(face('portraitmois').name)+needFam('Le portrait du mois');return}
 await loadTr();const cur=curMois();if(cur){param=cur.id;return VIEWS.mois()}
 const past=TR.filter(t=>t.kind==='mois').sort((a,b)=>String((b.data||{}).month).localeCompare(String((a.data||{}).month)));
 app.innerHTML=`${bar(face('portraitmois').name)}
 <div class="qday panel glass"><small>${esc(monthLbl(monthKey()))}</small><h2>Qui met-on à l'honneur ce mois-ci ?</h2><p class="hint">Chaque mois, une personne de la famille. Tout le monde lui laisse un mot, une voix, une photo : ce qu'on aime chez elle, un souvenir ensemble. À la fin, c'est un beau cadeau.</p>
 <button class="btn" id="nw">${svg('etoile')}Choisir la personne du mois</button></div>
 ${past.length?`<div class="label">Les portraits des mois passés</div><div class="ogrid">${past.map(moisCard).join('')}</div>`:''}`;
 app.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>go('mois',b.dataset.mo));
 document.getElementById('nw').onclick=moisAdd;
};
const moisCard=t=>`<button class="obj panel glass" data-mo="${t.id}">${t.media?`<img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="" loading="lazy">`:''}<b>${esc(t.title)}</b><small>${esc(monthLbl((t.data||{}).month||monthKey(new Date(t.created))))} · ${kids(t.id).length} mot${kids(t.id).length>1?'s':''}</small></button>`;
async function moisAdd(){const ph=await pickPhoto('Sa photo');if(!ph)return;
 const names=[...new Set([...TR.filter(t=>t.kind==='mois'||t.kind==='portrait').map(t=>t.title),...(S.contacts||[]).map(c=>c.name)].filter(Boolean))];
 modal(`<h2>La personne du mois</h2><img loading="lazy" decoding="async" src="${URL.createObjectURL(ph)}" alt="" style="width:100%;max-height:36vh;object-fit:contain;border-radius:14px">
 <label class="field" style="margin-top:12px">Son prénom<input id="mn" placeholder="Mamie, Lucas, tonton…" autocomplete="off" list="mnl"><datalist id="mnl">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
 <label class="field">Pourquoi ce mois-ci ? (facultatif)<input id="mw" placeholder="Son anniversaire, son nouveau travail…" autocomplete="off"></label>
 <button class="btn" id="ok">${svg('send')}Mettre à l'honneur</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{const n=el.querySelector('#mn').value.trim();if(!n){toast('Dites qui c\'est');return}const b=el.querySelector('#ok');b.disabled=true;
   if(await sendTr({kind:'mois',title:n,text:el.querySelector('#mw').value.trim(),data:JSON.stringify({month:monthKey()})},ph,'mois.jpg')){close();toast('À l\'honneur ce mois-ci !');await loadTr();render()}else b.disabled=false};
 })}
VIEWS.mois=async()=>{
 if(!F){go('portraitmois');return}
 await loadTr();const t=TR.find(x=>x.id===param&&x.kind==='mois');if(!t){go('portraitmois');return}
 const k=(t.data||{}).month||monthKey(new Date(t.created)),isCur=k===monthKey(),q=MQS[dayIndex(MQS.length)];
 app.innerHTML=`${bar(t.title,isCur?'accueil':'portraitmois')}
 <div class="mois panel glass">${t.media?`<img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="">`:''}<small>Le portrait du mois · ${esc(monthLbl(k))}</small><h2>${esc(t.title)}</h2>${t.text?`<p class="hint">${esc(t.text)}</p>`:''}</div>
 ${isCur?`<div class="qday panel glass"><small>Laissez-lui un mot</small><h2>${esc(q)}</h2><p class="hint">Un mot, votre voix, une photo de vous deux ou une petite vidéo.</p></div>`:''}
 <div class="label">Les mots de la famille pour ${esc(t.title)}</div>${piecesHTML(t.id)}${addBar()}
 ${!isCur?'':`<button class="btn ghost" id="ar" style="margin-top:14px">${svg('photo')}Les portraits des mois passés</button>`}
 ${canEdit(t)?`<button class="btn ghost" id="rm" style="margin-top:8px">${svg('trash')}Supprimer</button>`:''}`;
 wirePieces(t.id);
 const ar=document.getElementById('ar');if(ar)ar.onclick=()=>go('moispasses');
 const rm=document.getElementById('rm');if(rm)rm.onclick=()=>trDelete(t,'portraitmois');
};
VIEWS.moispasses=async()=>{
 await loadTr();const past=TR.filter(t=>t.kind==='mois'&&(t.data||{}).month!==monthKey()).sort((a,b)=>String((b.data||{}).month).localeCompare(String((a.data||{}).month)));
 app.innerHTML=`${bar('Les portraits des mois passés','portraitmois')}${past.length?`<div class="ogrid">${past.map(moisCard).join('')}</div>`:'<p class="hint" style="margin:12px 4px">C\'est le premier portrait. Les suivants viendront ici, mois après mois.</p>'}`;
 app.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>go('mois',b.dataset.mo));
};

/* ---------- La boîte aux lettres des petits : dessins et lettres pour les grands-parents ---------- */
const lusGet=()=>{try{return JSON.parse(localStorage.getItem('cp-lus')||'[]')}catch(e){return[]}};
const lusAdd=id=>{const l=lusGet();if(!l.includes(id)){l.push(id);localStorage.setItem('cp-lus',JSON.stringify(l.slice(-500)))}};
const nonLues=()=>TR.filter(t=>t.kind==='lettre'&&!t.mine&&!lusGet().includes(t.id));
VIEWS.lettres=async()=>{
 if(!F){app.innerHTML=bar(face('lettres').name)+needFam('La boîte aux lettres des petits');return}
 await loadTr();const all=TR.filter(t=>t.kind==='lettre'),lus=lusGet();
 app.innerHTML=`${bar(face('lettres').name)}
 <div class="qday panel glass"><h2>La boîte aux lettres des petits</h2><p class="hint">Les petits-enfants envoient un dessin, une lettre ou un message vocal. Ils arrivent ici, comme sur la porte du frigo. Mamie et Papy répondent avec leur voix.</p>
 <button class="btn" id="nw">${svg('lettre')}Envoyer un dessin ou une lettre</button></div>
 <div class="ogrid frigo" style="margin-top:12px">${all.map(t=>`<button class="obj panel glass${!t.mine&&!lus.includes(t.id)?' neuf':''}" data-le="${t.id}">${t.media&&/^image/.test(t.media_type||'')?`<img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="" loading="lazy">`:`<span class="lic">${svg(/^audio/.test(t.media_type||'')?'mic':'lettre')}</span>`}<b>${esc(t.author||'?')}${t.to?' → '+esc(t.to):''}</b><small>${new Date(t.created).toLocaleDateString(LOC(),{day:'numeric',month:'long'})}${kids(t.id).length?' · ✓ Réponse':''}</small></button>`).join('')||'<p class="hint" style="margin:12px 4px">La boîte est vide. Le premier dessin, c\'est pour bientôt !</p>'}</div>`;
 app.querySelectorAll('[data-le]').forEach(b=>b.onclick=()=>go('lettre',b.dataset.le));
 document.getElementById('nw').onclick=lettreNew;
};
function lettreNew(){
 modal(`<h2>Pour Mamie et Papy</h2>
 <button class="btn" id="ph">${svg('cam')}Un dessin en photo</button>
 <button class="btn ghost" id="dr">${svg('pen')}Dessiner ici avec le doigt</button>
 <button class="btn ghost" id="vx">${svg('mic')}Un message avec ma voix</button>
 <button class="btn ghost" id="tx">${svg('pen')}Écrire une lettre</button>
 <button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ph').onclick=async()=>{close();const f=await pickPhoto('Le dessin');if(f)lettreSend({blob:f})};
  el.querySelector('#dr').onclick=()=>{close();drawPad(b=>lettreSend({blob:b}))};
  el.querySelector('#vx').onclick=()=>{close();voiceSheet(b=>lettreSend({blob:b}))};
  el.querySelector('#tx').onclick=()=>{close();textSheet('',false,t=>lettreSend({text:t}))};
 })}
function lettreSend(l){
 modal(`<h2>Envoyer</h2>${l.blob&&/^image/.test(l.blob.type)?`<img loading="lazy" decoding="async" src="${URL.createObjectURL(l.blob)}" alt="" style="width:100%;max-height:34vh;object-fit:contain;border-radius:14px">`:''}
 ${l.text?`<p class="souvtxt">${esc(l.text)}</p>`:''}
 <label class="field" style="margin-top:12px">Pour qui ?<input id="lt" value="${esc(l.to||'')}" placeholder="Mamie et Papy" autocomplete="off"></label>
 <label class="field">Un petit mot (facultatif)<input id="lm" placeholder="Je t'aime fort !" autocomplete="off"></label>
 <button class="btn" id="ok">${svg('send')}Mettre dans la boîte</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{const b=el.querySelector('#ok');b.disabled=true;const m=el.querySelector('#lm').value.trim();
   const text=[l.text,m].filter(Boolean).join('\n\n');
   if(await sendTr({kind:'lettre',title:'Lettre',to:el.querySelector('#lt').value.trim(),text},l.blob,l.blob?'lettre.'+extOf(l.blob):null)){close();toast('Dans la boîte aux lettres !');if(view==='lettres')render()}else b.disabled=false};
 })}
VIEWS.lettre=async()=>{
 if(!F){go('lettres');return}
 await loadTr();const t=TR.find(x=>x.id===param&&x.kind==='lettre');if(!t){go('lettres');return}
 lusAdd(t.id);
 app.innerHTML=`${bar('Lettre de '+(t.author||'?'),'lettres')}
 <div class="caps panel glass lettre">${trMedia(t)}${t.text?`<p class="souvtxt">${esc(t.text)}</p>`:''}<small>${t.to?`Pour ${esc(t.to)} · `:''}De ${esc(t.author||'?')} · ${new Date(t.created).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}</small></div>
 <div class="label">Les réponses</div>${piecesHTML(t.id)}
 <button class="btn" id="rv" style="margin-top:12px">${svg('mic')}Répondre avec ma voix</button>
 <div class="row"><button class="btn ghost" id="rp">${svg('photo')}Une photo</button><button class="btn ghost" id="rt">${svg('pen')}Écrire</button></div>
 ${canEdit(t)?`<button class="btn ghost" id="rm" style="margin-top:14px">${svg('trash')}Supprimer</button>`:''}`;
 wirePieces(t.id);
 document.getElementById('rv').onclick=()=>addPiece(t.id,'voix');
 document.getElementById('rp').onclick=()=>addPiece(t.id,'photo');
 document.getElementById('rt').onclick=()=>addPiece(t.id,'texte');
 const rm=document.getElementById('rm');if(rm)rm.onclick=()=>trDelete(t,'lettres');
};

/* ---------- Les mots de la famille : le dictionnaire créole, avec la voix ---------- */
let motQ='';
const dayIndex=n=>{const d=new Date();return n?Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)%n:0};
VIEWS.mots=async()=>{
 if(!F){app.innerHTML=bar(face('mots').name)+needFam('Les mots de la famille');return}
 await loadTr();const all=TR.filter(t=>t.kind==='mot').sort((a,b)=>a.title.localeCompare(b.title,'fr'));
 const nq=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const list=motQ?all.filter(t=>nq(t.title+' '+(t.text||'')).includes(nq(motQ))):all,jour=all.length?all[dayIndex(all.length)]:null;
 const card=t=>`<div class="caps panel glass mot"><b>${esc(t.title)}</b>${t.text?`<p style="margin:0">${esc(t.text)}</p>`:''}${(t.data||{}).ex?`<p class="hint" style="margin:0">« ${esc(t.data.ex)} »</p>`:''}
  <div class="row">${t.media?`<button class="mini" data-pl="${t.id}">${svg('play')} Écouter ${esc(t.author||'')}</button>`:`<button class="mini" data-vx="${t.id}">${svg('mic')} Ajouter la voix</button>`}${canEdit(t)?`<button class="mini" data-del="${t.id}">${svg('trash')}</button>`:''}</div></div>`;
 app.innerHTML=`${bar(face('mots').name)}
 ${jour?`<div class="qday panel glass"><small>Le mot du jour</small>${card(jour).replace('caps panel glass mot','mot')}</div>`:`<div class="qday panel glass"><h2>Les mots et expressions de la famille</h2><p class="hint">La langue de nos anciens (${esc(oldLang())}), les dictons de Mamie, les mots qu'on ne dit que chez nous. Avec sa voix, pour que les petits apprennent à bien les dire.</p></div>`}
 <button class="btn" id="nw">${svg('mic')}Ajouter un mot ou une expression</button>
 ${all.length>4?`<label class="field" style="margin-top:12px"><input id="mq" value="${esc(motQ)}" placeholder="Chercher un mot…" autocomplete="off"></label>`:''}
 <div class="stackv" style="margin-top:12px">${list.map(card).join('')||(all.length?'<p class="hint">Aucun mot trouvé.</p>':'')}</div>`;
 const au=new Audio();
 app.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const t=all.find(x=>x.id===b.dataset.pl);au.src=trSrc(t);au.play().catch(()=>toast('Le son ne marche pas ici'))});
 app.querySelectorAll('[data-vx]').forEach(b=>b.onclick=()=>{const t=all.find(x=>x.id===b.dataset.vx);voiceSheet(async bl=>{toast('Envoi…');if(await sendTr({kind:'mot',title:t.title,text:t.text,data:JSON.stringify(t.data||{})},bl,'mot.'+extOf(bl))){await api('/api/tresors/'+t.id,{method:'DELETE'}).catch(()=>{});render()}})});
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer ce mot ?','Il sera effacé pour toute la famille.','Oui, supprimer',true))return;try{await api('/api/tresors/'+b.dataset.del,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
 const mq=document.getElementById('mq');if(mq)mq.oninput=()=>{motQ=mq.value;clearTimeout(mq._t);mq._t=setTimeout(async()=>{await render();const m=document.getElementById('mq');if(m){m.focus();m.setSelectionRange(m.value.length,m.value.length)}},500)};
 document.getElementById('nw').onclick=()=>motSheet({});
};
function motSheet(m){
 modal(`<h2>Un mot de la famille</h2>
 <label class="field">Le mot ou l'expression<input id="mw" value="${esc(m.title||'')}" placeholder="${esc(EX('mot'))}" autocomplete="off"></label>
 <label class="field">Ce que ça veut dire<input id="mm" value="${esc(m.text||'')}" placeholder="${esc(EX('sens'))}" autocomplete="off"></label>
 <label class="field">Un exemple (facultatif)<input id="me" value="${esc(m.ex||'')}" placeholder="${esc(EX('motEx'))}" autocomplete="off"></label>
 ${m.blob?'<p class="hint">✓ Voix enregistrée</p>':''}
 <button class="btn ${m.blob?'ghost':''}" id="vx">${svg('mic')}${m.blob?'Réenregistrer':'Le dire avec ma voix'}</button>
 <button class="btn" id="ok">${svg('send')}Garder pour la famille</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{m.title=el.querySelector('#mw').value.trim();m.text=el.querySelector('#mm').value.trim();m.ex=el.querySelector('#me').value.trim()};
  el.querySelector('#vx').onclick=()=>{keep();close();voiceSheet(b=>{m.blob=b;motSheet(m)})};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!m.title){toast('Écrivez le mot');return}const b=el.querySelector('#ok');b.disabled=true;
   if(await sendTr({kind:'mot',title:m.title,text:m.text,data:JSON.stringify({ex:m.ex})},m.blob,m.blob?'mot.'+extOf(m.blob):null)){close();toast('Mot gardé');if(view==='mots')render()}else b.disabled=false};
 });
}

/* ---------- Qui est-ce ? Le jeu des photos de famille ---------- */
let QZ={score:0,tour:0,last:null};
VIEWS.quiz=async()=>{
 if(!F){app.innerHTML=bar('Qui est-ce ?')+needFam('Les photos du jeu');return}
 await loadTr();const ps=TR.filter(t=>t.kind==='portrait'&&t.media),names=[...new Set(ps.map(t=>t.title))];
 const mineN=ps.length;
 if(names.length<2){app.innerHTML=`${bar('Qui est-ce ?')}
  <div class="qday panel glass"><h2>Le jeu des photos de famille</h2><p class="hint">Ajoutez des photos (des anciennes, c'est encore mieux : Papy à 20 ans, Mamie petite…) et dites qui c'est. Ensuite, toute la famille joue à deviner.</p><p class="hint"><b>${mineN} photo${mineN>1?'s':''}</b> pour l'instant. Il faut au moins 2 personnes différentes pour jouer.</p>
  <button class="btn" id="ad">${svg('plus')}Ajouter une photo au jeu</button></div>`;
  document.getElementById('ad').onclick=portraitAdd;return}
 let t;do{t=ps[Math.floor(Math.random()*ps.length)]}while(ps.length>1&&QZ.last&&t.id===QZ.last);QZ.last=t.id;
 const choices=shuffle([t.title,...shuffle(names.filter(n=>n!==t.title)).slice(0,3)]);
 app.innerHTML=`${bar('Qui est-ce ?')}
 <div class="quiz panel glass"><img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="Photo mystère"><small>${QZ.tour?`Score : ${QZ.score} sur ${QZ.tour}`:'Qui est sur cette photo ?'}</small>
 <div class="qch">${choices.map(c=>`<button class="btn ghost" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
 <div class="row" style="margin-top:12px"><button class="btn ghost" id="ad">${svg('plus')}Ajouter une photo</button><button class="btn ghost" id="ls">${svg('photo')}Toutes les photos</button></div>`;
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const ok=b.dataset.c===t.title;QZ.tour++;if(ok)QZ.score++;
  app.querySelectorAll('[data-c]').forEach(x=>{x.disabled=true;if(x.dataset.c===t.title)x.classList.add('good');else if(x===b)x.classList.add('bad')});
  const hint=(t.data||{}).hint;const msg=ok?`Bravo ! C'est ${t.title}${hint?', '+hint:''}.`:`Eh non, c'est ${t.title}${hint?', '+hint:''}.`;
  const q=app.querySelector('.quiz small');q.innerHTML=`<b style="font-size:1.2rem;color:var(--ink)">${ok?'🎉 ':''}${esc(msg)}</b>`;say(msg);
  const nx=document.createElement('button');nx.className='btn';nx.innerHTML=`${svg('next')}Photo suivante`;nx.onclick=()=>render();app.querySelector('.quiz').append(nx)});
 document.getElementById('ad').onclick=portraitAdd;
 document.getElementById('ls').onclick=()=>go('portraits');
};
async function portraitAdd(){const ph=await pickPhoto('Une photo pour le jeu');if(!ph)return;
 modal(`<h2>Qui est-ce ?</h2><img loading="lazy" decoding="async" src="${URL.createObjectURL(ph)}" alt="" style="width:100%;max-height:36vh;object-fit:contain;border-radius:14px">
 <label class="field" style="margin-top:12px">Qui est sur la photo<input id="qn" placeholder="Papy, Mamie, tonton Jacques…" autocomplete="off" list="qnl"><datalist id="qnl">${[...new Set(TR.filter(t=>t.kind==='portrait').map(t=>t.title))].map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
 <label class="field">Un indice (facultatif)<input id="qh" placeholder="à 20 ans, au mariage de 1972…" autocomplete="off"></label>
 <button class="btn" id="ok">${svg('send')}Ajouter au jeu</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{const n=el.querySelector('#qn').value.trim();if(!n){toast('Dites qui c\'est');return}const b=el.querySelector('#ok');b.disabled=true;
   if(await sendTr({kind:'portrait',title:n,data:JSON.stringify({hint:el.querySelector('#qh').value.trim()})},ph,'portrait.jpg')){close();toast('Ajoutée au jeu');render()}else b.disabled=false};
 })}
VIEWS.portraits=async()=>{
 if(!F){go('quiz');return}
 await loadTr();const ps=TR.filter(t=>t.kind==='portrait'&&t.media);
 app.innerHTML=`${bar('Les photos du jeu','quiz')}<button class="btn" id="ad">${svg('plus')}Ajouter une photo</button>
 <div class="ogrid" style="margin-top:12px">${ps.map(t=>`<div class="obj panel glass"><img loading="lazy" decoding="async" src="${esc(trSrc(t))}" alt="" loading="lazy"><b>${esc(t.title)}</b>${(t.data||{}).hint?`<small>${esc(t.data.hint)}</small>`:''}${canEdit(t)?`<button class="mini" data-del="${t.id}" aria-label="Supprimer">${svg('trash')}</button>`:''}</div>`).join('')}</div>`;
 document.getElementById('ad').onclick=portraitAdd;
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!await ask('Retirer cette photo du jeu ?','Elle sera effacée pour toute la famille.','Oui, retirer',true))return;try{await api('/api/tresors/'+b.dataset.del,{method:'DELETE'});render()}catch(e){toast('Pas de réseau')}});
};

/* ---------- Cuisine à quatre mains : le petit-enfant cuisine en vidéo avec Mamie ou Papy ---------- */
const DUOCAT='À quatre mains';
const PLATS_RE=['Rougail saucisses','Cari poulet','Bonbons piment','Samoussas','Bouchons','Gâteau patate','Macatia','Achards de légumes','Riz chauffé','Gâteau marbré','Crêpes','Confiture de goyavier'];
VIEWS.quatremains=async()=>{
 if(!F){app.innerHTML=bar('Cuisine à quatre mains')+needFam('Les vidéos de cuisine');return}
 await loadTr();const list=TR.filter(t=>t.kind==='savoir'&&(t.data||{}).cat===DUOCAT),done=new Set(list.map(t=>(t.data||{}).plat||t.title));
 const PL=regionPlats(),idee=PL.filter(p=>!done.has(p));const defi=idee.length?idee[dayIndex(idee.length)]:null;
 app.innerHTML=`${bar('Cuisine à quatre mains')}
 <div class="duo"><h2>${svg('pot')} On cuisine ensemble</h2><p>Un petit-enfant et Mamie (ou Papy) préparent un plat. On filme, et la recette reste à la famille pour toujours.</p>
 ${defi?`<p><b>Idée de la semaine : ${esc(defi)}</b></p>`:''}<button class="btn" id="nw">${svg('cam')}Filmer notre recette</button></div>
 <div class="stackv">${list.map(t=>`<button class="place panel glass" data-sv="${t.id}"><span class="pin" style="background:#b9432a">${svg('pot')}</span><span><b>${esc(t.title)}</b><small>${esc((t.data||{}).duo||t.author||'')}</small></span></button>`).join('')||'<p class="hint" style="margin:12px 4px">Pas encore de recette à quatre mains.</p>'}</div>
 <div class="label">Des idées de plats</div><div class="chips">${PL.map(p=>`<button data-p="${esc(p)}" aria-pressed="${done.has(p)}">${done.has(p)?'✓ ':''}${esc(p)}</button>`).join('')}</div>`;
 app.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>go('transmission',b.dataset.sv));
 document.getElementById('nw').onclick=()=>duoSheet({plat:defi||''});
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>duoSheet({plat:b.dataset.p}));
};
function duoSheet(s){
 modal(`<h2>Notre recette</h2>
 <label class="field">Le plat<input id="dp" value="${esc(s.plat||'')}" placeholder="${esc(regionPlats()[0])}" autocomplete="off"></label>
 <label class="field">Qui cuisine ?<input id="dd" value="${esc(s.duo||'')}" placeholder="Mamie et Léa" autocomplete="off"></label>
 ${s.blob?`<p class="hint">✓ Vidéo prête (${Math.round(s.blob.size/1e6)} Mo)</p>`:''}
 <button class="btn ${s.blob?'ghost':''}" id="vd">${svg('cam')}${s.blob?'Changer la vidéo':'Filmer ou choisir la vidéo'}</button>
 ${s.ingr?`<p class="souvtxt"><b>Ingrédients :</b> ${esc(s.ingr)}</p>`:''}<button class="btn ghost" id="in">${svg('mic')}${s.ingr?'Changer':'Dire'} les ingrédients</button>
 ${s.steps?`<p class="souvtxt">${esc(s.steps)}</p>`:''}<button class="btn ghost" id="st">${svg('mic')}${s.steps?'Changer':'Dire'} les étapes</button>
 <button class="btn" id="ok">${svg('send')}Garder pour la famille</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{s.plat=el.querySelector('#dp').value.trim();s.duo=el.querySelector('#dd').value.trim()};
  el.querySelector('#vd').onclick=async()=>{keep();close();const f=await pickVideo();if(f)s.blob=f;duoSheet(s)};
  el.querySelector('#in').onclick=()=>{keep();close();textSheet(s.ingr||'',true,t=>{s.ingr=t;duoSheet(s)})};
  el.querySelector('#st').onclick=()=>{keep();close();textSheet(s.steps||'',true,t=>{s.steps=t;duoSheet(s)})};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!s.plat){toast('Quel plat ?');return}if(!s.blob){toast('Ajoutez la vidéo');return}
   const b=el.querySelector('#ok');b.disabled=true;b.textContent='Envoi… gardez l\'appli ouverte';
   const text=[s.ingr?'Ingrédients : '+s.ingr:'',s.steps||''].filter(Boolean).join('\n\n');
   const r=await sendTr({kind:'savoir',title:s.plat+(s.duo?' · '+s.duo:''),text,data:JSON.stringify({cat:DUOCAT,plat:s.plat,duo:s.duo})},s.blob,'recette.'+extOf(s.blob));
   if(r){close();if(F.role!=='proche'&&await ask('Dans Mes recettes aussi ?','La recette s\'ajoute au livre de cuisine de ce téléphone.','Oui, l\'ajouter')){await put('recettes',{id:uid(),date:Date.now(),title:s.plat,cat:'Plats',ingr:s.ingr||'',steps:s.steps||''});toast('Ajoutée à Mes recettes')}go('transmission',r.id)}
   else{b.disabled=false;b.textContent='Garder pour la famille'}};
 });
}

/* ---------- Ma vie : une question par jour, la réponse devient un livre ---------- */
const VIE=[
 ['enfance','Mon enfance',['Où êtes-vous né, et comment était la maison de votre enfance ?','Quel est votre plus vieux souvenir ?','Comment s\'appelaient vos parents, et que faisaient-ils ?','À quoi jouiez-vous quand vous étiez petit ?','Quel plat de votre enfance vous manque le plus ?','Racontez une bêtise que vous avez faite enfant.','Comment se passait l\'école ? Un maître ou une maîtresse vous a marqué ?','Comment fêtait-on Noël ou les fêtes dans votre famille ?']],
 ['jeunesse','Ma jeunesse',['Quelle musique écoutiez-vous à vingt ans ?','Quel a été votre premier travail ?','Quel était votre rêve quand vous étiez jeune ?','Racontez une sortie ou une fête inoubliable.','Qui était votre meilleur ami, et que faisiez-vous ensemble ?']],
 ['amour','L\'amour',['Comment avez-vous rencontré l\'amour de votre vie ?','Racontez votre mariage, ou un grand jour à deux.','Quel conseil donneriez-vous à un jeune couple ?']],
 ['famille','Ma famille',['Racontez la naissance de votre premier enfant.','Quel souvenir drôle gardez-vous de vos enfants petits ?','Qu\'avez-vous appris de vos parents ?','Quelle tradition de famille voulez-vous transmettre ?','Qu\'aimeriez-vous dire à vos petits-enfants ?']],
 ['travail','Mon travail',['Quel métier avez-vous fait, et qu\'aimiez-vous dedans ?','Quelle a été votre plus grande fierté au travail ?','Racontez un collègue ou un patron qui vous a marqué.']],
 ['voyages','Voyages et lieux',['Quel est le plus beau voyage de votre vie ?','Quel endroit vous rend heureux ?','Avez-vous déménagé ? Racontez les maisons de votre vie.']],
 ['origines','Nos origines',['D\'où vient notre famille ? Que savez-vous de vos grands-parents ?','Connaissez-vous l\'histoire de notre nom de famille ?','Quels mots ou expressions de chez nous faut-il garder ?','Quelle recette vient de vos ancêtres ?']],
 ['sagesse','Ce que j\'ai appris',['Quel est le meilleur conseil qu\'on vous ait donné ?','Qu\'est-ce qui compte vraiment dans la vie ?','De quoi êtes-vous le plus fier ?','Si vous pouviez revivre une journée, laquelle choisiriez-vous ?','Que voulez-vous qu\'on retienne de vous ?']],
];
const VIEQ=VIE.flatMap(c=>c[2].map(q=>({q,ch:c[0]})));
const chName=id=>(VIE.find(c=>c[0]===id)||[0,'Autres souvenirs'])[1];
async function nextQuestion(skip=0){const done=new Set((await all('souvenirs')).map(s=>s.q));const left=VIEQ.filter(x=>!done.has(x.q));if(!left.length)return null;
 const day=Math.floor(Date.now()/864e5);return left[(day+skip)%left.length]}
let vieSkip=0;
VIEWS.memoire=async()=>{
 freeURLs(); const list=(await all('souvenirs')).sort((a,b)=>a.date-b.date);const q=await nextQuestion(vieSkip);
 app.innerHTML=`${bar('Ma vie')}
 ${q?`<div class="qday panel glass"><small>Question du jour · ${esc(chName(q.ch))}</small><h2>${esc(q.q)}</h2>
  <button class="btn" id="rp">${svg('mic')}Répondre</button><button class="btn ghost" id="ot">Une autre question</button></div>`:`<div class="qday panel glass"><h2>Toutes les questions ont une réponse. Bravo !</h2></div>`}
 <button class="btn ghost" id="fr" style="margin-bottom:12px">${svg('pen')}Raconter autre chose</button>
 ${list.length?`<button class="btn" id="bk" style="margin-bottom:12px">${svg('book')}Mon livre de souvenirs (${list.length})</button>`:''}
 ${VIE.concat([['libre','Autres souvenirs',[]]]).map(c=>{const it=list.filter(s=>(s.ch||'libre')===c[0]);if(!it.length)return'';return `<div class="label">${esc(c[1])}</div><div class="stackv">${it.map(s=>`<button class="doc souv" data-s="${s.id}">${s.photo?`<img loading="lazy" decoding="async" src="${objURL(s.photo)}" alt="">`:`<span class="ric">${svg(s.audio?'wave':'pen')}</span>`}<span><b>${esc(s.q)}</b><small>${esc((s.text||(s.audio?'Votre voix':'')).slice(0,90))}</small></span></button>`).join('')}</div>`}).join('')}
 ${list.length?'':`<p class="note">Chaque jour, une question. Vous répondez en parlant, et vos souvenirs deviennent un livre pour la famille.</p>`}`;
 const q$=s=>document.getElementById(s);
 if(q){q$('rp').onclick=()=>souvSheet({q:q.q,ch:q.ch});q$('ot').onclick=()=>{vieSkip++;render()}}
 q$('fr').onclick=()=>voiceAsk('Raconter un souvenir','Donnez-lui un titre : « Mon service militaire », « '+EX('souv')+' »…','Le titre du souvenir',t=>souvSheet({q:t,ch:'libre'}));
 const bk=q$('bk');if(bk)bk.onclick=()=>go('livre','vie');
 app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=list.find(x=>x.id===b.dataset.s);souvSheet(s)});
};
/* Répondre : parler (ça s'écrit), s'enregistrer (on garde la voix), photo. Plusieurs fois si on veut. */
function souvSheet(s){
 const it={...s};const isNew=!it.id;
 const draw=el=>{el.querySelector('#parts').innerHTML=`${it.text?`<p class="souvtxt">${esc(it.text)}</p>`:''}${it.audio?`<audio controls src="${objURL(it.audio)}" style="width:100%"></audio>`:''}${it.photo?`<img loading="lazy" decoding="async" src="${objURL(it.photo)}" style="width:100%;border-radius:14px" alt="">`:''}${!it.text&&!it.audio&&!it.photo?'<p class="hint">Choisissez comment répondre. Vous pouvez faire les trois.</p>':''}`};
 modal(`<p class="hint" style="margin:0">${esc(chName(it.ch))}</p><h2>${esc(it.q)}</h2><div id="parts"></div>
 <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button id="tx">${svg('mic')}<br>${it.text?'Compléter':'Parler'}</button><button id="vx">${svg('wave')}<br>Ma voix</button><button id="ph">${svg('cam')}<br>Photo</button></div>
 ${F&&F.role==='parent'?`<label class="check"><input type="checkbox" id="fam"${isNew?' checked':''}>L'envoyer aussi à la famille</label>`:''}
 <button class="btn" id="ok">${isNew?'Garder ce souvenir':'Enregistrer'}</button>
 ${isNew?'':`<button class="btn danger" id="rm">${svg('trash')}Supprimer</button>`}<button class="btn ghost" id="cx">${isNew?'Annuler':'Fermer'}</button>`,(el,close)=>{
  draw(el);
  // on ferme la feuille pendant la dictée ou l'enregistrement, puis on la rouvre avec la réponse
  el.querySelector('#tx').onclick=()=>{close();textSheet(it.text||'',true,t=>{it.text=t;souvSheet(it)})};
  el.querySelector('#vx').onclick=()=>{close();voiceSheet(b=>{it.audio=b;souvSheet(it)})};
  el.querySelector('#ph').onclick=async()=>{const f=await readFile(document.getElementById('fileImg'));if(!f.length)return;try{const im=await loadImg(f[0]);it.photo=await toBlob(fit(im,1600),.85);URL.revokeObjectURL(im.src);draw(el)}catch(e){toast("Cette photo n'a pas pu être ouverte")}};
  el.querySelector('#cx').onclick=close;
  const rm=el.querySelector('#rm');if(rm)rm.onclick=async()=>{close();if(await ask('Supprimer ce souvenir ?','Il sera effacé de ce téléphone.','Oui, supprimer',true)){await del('souvenirs',it.id);render()}};
  el.querySelector('#ok').onclick=async()=>{if(!it.text&&!it.audio&&!it.photo){toast('Répondez d\'abord, en parlant ou en photo');return}
   if(!it.id){it.id=uid();it.date=Date.now()}await put('souvenirs',it);const fam=el.querySelector('#fam');close();toast('Souvenir gardé');
   if(fam&&fam.checked)sendToFamily('📖 '+it.q+(it.text?'\n\n'+it.text:''),it.audio||it.photo,it.audio?'souvenir.m4a':'souvenir.jpg');
   if(view==='memoire')render()};
 });
}
async function sendToFamily(text,blob,name){
 if(!F)return;try{const fd=new FormData();fd.append('text',text.slice(0,2000));if(blob&&blob.size<25e6)fd.append('file',blob,name);await api('/api/posts',{method:'POST',body:fd});toast('Envoyé à la famille');famSync()}catch(e){toast("Pas envoyé à la famille : pas de réseau")}}

/* ---------- Mes recettes : le livre de cuisine de la famille ---------- */
const RCATS=['Entrées','Plats','Caris et rougails','Desserts','Gâteaux','Boissons','Autres'];
VIEWS.recettes=async()=>{
 freeURLs(); const list=(await all('recettes')).sort((a,b)=>a.title.localeCompare(b.title,'fr'));
 app.innerHTML=`${bar('Mes recettes')}
 <button class="btn" id="ad">${svg('plus')}Ajouter une recette</button>
 ${list.length?`<button class="btn ghost" id="bk" style="margin-top:12px">${svg('book')}Mon livre de cuisine (${list.length})</button>`:''}
 ${RCATS.map(c=>{const it=list.filter(r=>(r.cat||'Autres')===c);if(!it.length)return'';return `<div class="label">${c}</div><div class="stackv">${it.map(r=>`<button class="doc souv" data-r="${r.id}">${r.photo?`<img loading="lazy" decoding="async" src="${objURL(r.photo)}" alt="">`:`<span class="ric">${svg('heart')}</span>`}<span><b>${esc(r.title)}</b><small>${esc((r.ingr||'').split('\n')[0].slice(0,70))}</small></span></button>`).join('')}</div>`}).join('')}
 ${list.length?'':`<p class="note">Dictez vos recettes de famille, ajoutez une photo du plat. Elles forment un livre de cuisine à offrir.</p>`}`;
 document.getElementById('ad').onclick=()=>recEdit({});
 const bk=document.getElementById('bk');if(bk)bk.onclick=()=>go('livre','cuisine');
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>recView(list.find(x=>x.id===b.dataset.r)));
};
function recEdit(r0){
 const r={cat:'Plats',...r0};
 modal(`<h2>${r.id?'Modifier la recette':'Nouvelle recette'}</h2>
 <label class="field">Nom du plat<input id="rt" value="${esc(r.title||'')}" placeholder="${esc(regionPlats()[1])} de Mamie" autocomplete="off"></label>
 <label class="field">Sorte<select id="rc">${RCATS.map(c=>`<option${c===r.cat?' selected':''}>${c}</option>`).join('')}</select></label>
 <label class="field">Ingrédients<textarea id="ri" rows="4" placeholder="1 poulet&#10;3 tomates&#10;…">${esc(r.ingr||'')}</textarea></label>
 <label class="field" style="margin-top:12px">Préparation<textarea id="rs" rows="5" placeholder="Faire revenir les oignons…">${esc(r.steps||'')}</textarea></label>
 <div id="rp" style="margin:12px 0">${r.photo?`<img loading="lazy" decoding="async" src="${objURL(r.photo)}" style="width:100%;border-radius:14px" alt="">`:''}</div><button class="btn ghost" id="ph">${svg('cam')}${r.photo?'Changer la photo':'Photo du plat'}</button>
 ${F&&F.role==='parent'?`<label class="check"><input type="checkbox" id="fam"${r.id?'':' checked'}>L'envoyer aussi à la famille</label>`:''}
 <button class="btn" id="ok">Enregistrer</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const keep=()=>{r.title=el.querySelector('#rt').value.trim();r.cat=el.querySelector('#rc').value;r.ingr=el.querySelector('#ri').value.trim();r.steps=el.querySelector('#rs').value.trim()};
  el.querySelector('#ph').onclick=async()=>{const f=await readFile(document.getElementById('fileImg'));if(!f.length)return;try{const im=await loadImg(f[0]);r.photo=await toBlob(fit(im,1600),.85);URL.revokeObjectURL(im.src);el.querySelector('#rp').innerHTML=`<img loading="lazy" decoding="async" src="${objURL(r.photo)}" style="width:100%;border-radius:14px" alt="">`}catch(e){toast("Cette photo n'a pas pu être ouverte")}};
  el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{keep();if(!r.title){toast('Donnez un nom au plat');return}const isNew=!r.id;if(isNew){r.id=uid();r.date=Date.now()}await put('recettes',r);const fam=el.querySelector('#fam');close();toast('Recette gardée');
   if(fam&&fam.checked)sendToFamily('🍲 '+r.title+(r.ingr?'\n\nIngrédients :\n'+r.ingr:'')+(r.steps?'\n\nPréparation :\n'+r.steps:''),r.photo,'recette.jpg');
   if(view==='recettes')render()};
 });
}
function recView(r){
 modal(`${r.photo?`<img loading="lazy" decoding="async" src="${objURL(r.photo)}" style="width:100%;border-radius:16px" alt="">`:''}<h2 style="font-size:1.5rem">${esc(r.title)}</h2>
 ${r.ingr?`<h3>Ingrédients</h3><p class="souvtxt">${esc(r.ingr)}</p>`:''}${r.steps?`<h3>Préparation</h3><p class="souvtxt">${esc(r.steps)}</p>`:''}
 <button class="btn" id="rd">${svg('wave')}Me la lire</button><button class="btn ghost" id="ed">${svg('pen')}Modifier</button><button class="btn ghost" id="sh">${svg('share')}Envoyer</button>
 <button class="btn danger" id="rm">${svg('trash')}Supprimer</button><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=()=>{speechSynthesis&&speechSynthesis.cancel();close()};
  el.querySelector('#rd').onclick=()=>say(`${r.title}. ${r.ingr?'Ingrédients : '+r.ingr+'.':''} ${r.steps?'Préparation : '+r.steps:''}`);
  el.querySelector('#ed').onclick=()=>{close();recEdit(r)};
  el.querySelector('#sh').onclick=async()=>{const t=`${r.title}\n\n${r.ingr?'Ingrédients :\n'+r.ingr+'\n\n':''}${r.steps?'Préparation :\n'+r.steps:''}`;try{if(navigator.share){const files=r.photo?[new File([r.photo],'recette.jpg',{type:'image/jpeg'})]:[];await navigator.share(files.length&&navigator.canShare&&navigator.canShare({files})?{title:r.title,text:t,files}:{title:r.title,text:t});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast('Recette copiée')}catch(e){}};
  el.querySelector('#rm').onclick=async()=>{close();if(await ask('Supprimer cette recette ?','Elle sera effacée de ce téléphone.','Oui, supprimer',true)){await del('recettes',r.id);render()}};
 });
}
function say(t){t=trS(t);if(!('speechSynthesis' in window)){toast('La lecture à voix haute ne marche pas ici');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=VLANG();u.rate=.92;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith(VLANG().slice(0,2).toLowerCase()));if(v)u.voice=v;speechSynthesis.speak(u)}

/* ---------- Le livre : souvenirs ou cuisine, à feuilleter, imprimer et transmettre ---------- */
const blobData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function bookData(kind){
 const who=S.name||'Maman';
 if(kind==='cuisine'){const list=(await all('recettes')).sort((a,b)=>a.title.localeCompare(b.title,'fr'));
  return{title:'Les recettes de '+who,sub:'Le livre de cuisine de la famille',cover:(list.find(r=>r.photo)||{}).photo,
   chapters:RCATS.map(c=>({name:c,items:list.filter(r=>(r.cat||'Autres')===c).map(r=>({h:r.title,photo:r.photo,blocks:[r.ingr&&['Ingrédients',r.ingr],r.steps&&['Préparation',r.steps]].filter(Boolean)}))})).filter(c=>c.items.length)}}
 const list=(await all('souvenirs')).sort((a,b)=>a.date-b.date);
 return{title:'La vie de '+who,sub:'Racontée par '+who+', pour sa famille',cover:(list.find(s=>s.photo)||{}).photo,
  chapters:VIE.concat([['libre','Autres souvenirs']]).map(c=>({name:c[1],items:list.filter(s=>(s.ch||'libre')===c[0]).map(s=>({h:s.q,photo:s.photo,audio:s.audio,date:s.date,blocks:s.text?[['',s.text]]:[]}))})).filter(c=>c.items.length)}}
function bookHTML(b,src){ // src : fonction qui donne l'adresse d'une image ou d'un son
 return `<section class="bpage bcover"${b.cover?` style="background-image:linear-gradient(transparent 40%,rgba(0,0,0,.65)),url('${src(b.cover)}')"`:''}><div><h1>${esc(b.title)}</h1><p>${esc(b.sub)}</p><p class="bdate">${new Date().toLocaleDateString(LOC(),{month:'long',year:'numeric'})}</p></div></section>
 <section class="bpage"><h2>Sommaire</h2><ol class="btoc">${b.chapters.map(c=>`<li>${esc(c.name)} <span>${c.items.length}</span></li>`).join('')}</ol></section>
 ${b.chapters.map(c=>`<section class="bpage bch"><h2>${esc(c.name)}</h2></section>${c.items.map(it=>`<section class="bpage"><h3>${esc(it.h)}</h3>${it.photo?`<img loading="lazy" decoding="async" src="${src(it.photo)}" alt="">`:''}${it.audio?`<p class="bvoice">🎙️ Sa voix :</p><audio controls src="${src(it.audio)}"></audio>`:''}${it.blocks.map(x=>`${x[0]?`<h4>${esc(x[0])}</h4>`:''}<p>${esc(x[1]).replace(/\n/g,'<br>')}</p>`).join('')}${it.date?`<p class="bdate">${new Date(it.date).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'})}</p>`:''}</section>`).join('')}`).join('')}`}
const BOOKCSS=`.book{font-family:Georgia,'Times New Roman',serif;color:#2b2118}.bpage{background:#fffaf0;border-radius:6px;box-shadow:0 4px 18px rgba(0,0,0,.18);padding:28px 24px;margin:0 auto 18px;max-width:640px;min-height:300px}
.bpage h2{font-size:1.7rem;text-align:center;margin:40px 0}.bpage h3{font-size:1.35rem;margin:0 0 14px;color:#6b3e1e}.bpage h4{margin:14px 0 4px;color:#6b3e1e}.bpage p{font-size:1.1rem;line-height:1.6}.bpage img{width:100%;border-radius:4px;margin:8px 0}.bpage audio{width:100%}
.bcover{min-height:480px;display:flex;align-items:flex-end;background:#6b3e1e center/cover;color:#fff}.bcover h1{font-size:2.2rem;margin:0 0 6px}.bcover p{margin:0}.bdate{color:#8a7560;font-size:.9rem!important;text-align:right}.bcover .bdate{color:#fff;text-align:left}
.bch{display:flex;align-items:center;justify-content:center;background:#f3e6cf}.btoc{font-size:1.15rem;line-height:2}.btoc span{color:#8a7560;font-size:.9rem}.bvoice{margin:8px 0 2px;font-style:italic}
@media print{.bpage{box-shadow:none;break-after:page;max-width:none;min-height:auto}}`;
VIEWS.livre=async()=>{
 freeURLs(); const kind=param==='cuisine'?'cuisine':'vie';const b=await bookData(kind);
 app.innerHTML=`${bar(kind==='cuisine'?'Mon livre de cuisine':'Mon livre de souvenirs',kind==='cuisine'?'recettes':'memoire')}
 <div class="row" style="margin-bottom:14px"><button class="btn" id="sh">${svg('share')}Offrir le livre</button><button class="btn ghost" id="pr">${svg('book')}Imprimer</button></div>
 <style>${BOOKCSS}</style><div class="book">${bookHTML(b,objURL)}</div>
 <p class="note">« Offrir le livre » crée un fichier à envoyer par WhatsApp ou mail : il s'ouvre sur n'importe quel téléphone, avec les photos et la voix.</p>`;
 document.getElementById('pr').onclick=()=>window.print();
 document.getElementById('sh').onclick=()=>{if(!F)return offer(false);modal(`<h2>Offrir le livre</h2><button class="btn" id="o1">${svg('send')}Dans la discussion de famille</button><button class="btn ghost" id="o2">${svg('share')}Ailleurs : Drive, mail…</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{el.querySelector('#o1').onclick=()=>{close();offer(true)};el.querySelector('#o2').onclick=()=>{close();offer(false)};el.querySelector('#cx').onclick=close})};
 const offer=async toFam=>{const bt=document.getElementById('sh');bt.disabled=true;bt.textContent='Préparation…';
  try{const cache=new Map();const blobs=[];b.chapters.forEach(c=>c.items.forEach(it=>{if(it.photo)blobs.push(it.photo);if(it.audio)blobs.push(it.audio)}));if(b.cover)blobs.push(b.cover);
   for(const x of blobs)if(!cache.has(x))cache.set(x,await blobData(x));
   const html=`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(b.title)}</title><style>body{margin:0;padding:16px;background:#e9dcc6}${BOOKCSS}</style></head><body><div class="book">${bookHTML(b,x=>cache.get(x))}</div><p style="text-align:center;font-family:sans-serif;color:#6b5a48">Fait avec Cap Proches</p></body></html>`;
   const file=new File([html],fileName(b.title).replace(/\.pdf$/,'.html'),{type:'text/html'});
   if(toFam){if(file.size>25e6)toast('Livre trop gros pour la discussion (25 Mo). Utilisez « Ailleurs ».');else if(await chatSend('📖 '+b.title+' : je vous ai préparé ce livre.',file,file.name))toast('Livre envoyé à la famille')}
   else await shareFile(file)}
  catch(e){toast("Le livre n'a pas pu être préparé")}
  bt.disabled=false;bt.innerHTML=`${svg('share')}Offrir le livre`};
};

/* ---------- Discussion de famille : notre propre messagerie ---------- */
let chatDraft='';
function bubble(p){return `<div class="msg${p.mine?' me':''}${isUrg(p)?' urg':''}"><small>${p.mine?'':esc(p.author||'Famille')+' · '}${esc(ago(p.created))}</small>${postMedia(p)}${p.text?`<p>${esc(p.text)}</p>${p.mine?'':'<button class="txbtn" data-txm>Traduire</button>'}`:''}</div>`}
async function chatSend(text,blob,name,urgent){
 const fd=new FormData();if(urgent)fd.append('urgent','1');if(text)fd.append('text',text.slice(0,2000));if(blob)fd.append('file',blob,name);
 try{await api('/api/posts',{method:'POST',body:fd});await famSync();if(view==='discussion')render();return true}
 catch(e){toast(e.status===413?'Trop gros (25 Mo maximum)':"Pas envoyé : vérifiez le réseau");return false}}
VIEWS.discussion=async()=>{
 if(!F){toast("Créez d'abord l'espace famille dans les réglages");go('accueil');return}
 const msgs=[...FD.feed].reverse();
 app.innerHTML=`${bar('Discussion de famille',F.role==='proche'?'proche':'accueil')}
 <div class="chat">${msgs.map(bubble).join('')||`<div class="panel empty"><b>Pas encore de message</b>Écrivez, parlez ou envoyez une photo à toute la famille.</div>`}</div>
 <div class="composer panel glass"><button class="cbtn" id="cp" aria-label="Envoyer une photo">${svg('cam')}</button><button class="cbtn" id="cv" aria-label="Message vocal">${svg('mic')}</button>
 <textarea id="ct" rows="1" placeholder="Écrire un message…">${esc(chatDraft)}</textarea><button class="cbtn urgb" id="cu" aria-pressed="false" aria-label="Urgent">🚨</button><button class="cbtn send" id="cs" aria-label="Envoyer">${svg('send')}</button></div>`;
 const ct=document.getElementById('ct');
 ct.oninput=()=>{chatDraft=ct.value;ct.style.height='auto';ct.style.height=Math.min(140,ct.scrollHeight)+'px'};
 const cu=document.getElementById('cu');cu.onclick=()=>{const on=cu.getAttribute('aria-pressed')!=='true';cu.setAttribute('aria-pressed',on);if(on)toast(trS('Message urgent : il clignotera chez toute la famille'))};
 document.getElementById('cs').onclick=async()=>{const t=ct.value.trim();if(!t)return;const u=cu.getAttribute('aria-pressed')==='true';ct.disabled=true;chatDraft='';if(!await chatSend(t,null,null,u)){chatDraft=t;ct.disabled=false}};
 document.getElementById('cv').onclick=()=>voiceSheet(b=>chatSend('',b,'message-vocal.'+(b.type.includes('mp4')?'m4a':'webm')));
 document.getElementById('cp').onclick=async()=>{const f=await readFile(document.getElementById('fileFam'));if(!f.length)return;let up=f[0];
  if(/^image/.test(up.type)&&!/gif/.test(up.type)){try{const im=await loadImg(up);up=await toBlob(fit(im,1600),.85);URL.revokeObjectURL(im.src)}catch(e){}}
  toast('Envoi…');chatSend('',up,f[0].name||'photo.jpg')};
 feedWire(app);txChatWire(app);
 if(FD.feed.length)kvSet('famSeen',Math.max(...FD.feed.map(x=>x.created)));
 setTimeout(()=>scrollTo(0,document.body.scrollHeight),60);
};
setInterval(()=>{if(view==='discussion'&&document.visibilityState==='visible')famSync()},10e3);

/* ---------- Espace famille en ligne (serveur Cloudflare) ---------- */
// Adresse du serveur : remplie après la mise en ligne. On peut aussi la donner avec ?api=https://...
const API_URL='https://cap-proches-api.jimmypouniandy.workers.dev';
const LEGAL=()=>`<p class="note legal"><a href="legal.html#mentions">Mentions légales</a> · <a href="legal.html#conditions">Conditions</a> · <a href="legal.html#confidentialite">Confidentialité</a> · <a href="legal.html#cookies">Cookies</a></p>`;
const LEGAL_OK=()=>`<p class="hint">En continuant, vous acceptez les <a href="legal.html#conditions">conditions d'utilisation</a> et la <a href="legal.html#confidentialite">politique de confidentialité</a>. Les rappels et volontés que vous écrivez peuvent concerner la santé : ils servent seulement à votre famille.</p>`;
let F=null,FD={me:null,feed:[],rem:[]},famSig='',famBusy=false;
const apiBase=()=>((F&&F.api)||localStorage.getItem('capApi')||API_URL||'').replace(/\/$/,'');
async function api(path,o={}){
 const h={};if(F&&F.token)h.Authorization='Bearer '+F.token;let body=o.body;
 if(o.json!==undefined){h['Content-Type']='application/json';body=JSON.stringify(o.json)}
 const r=await fetch(apiBase()+path,{method:o.method||'GET',headers:h,body});
 const d=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(d.error||String(r.status));e.status=r.status;throw e}return d}
const mediaSrc=p=>apiBase()+p.media+'?t='+encodeURIComponent(F.token);
const famTz=()=>(FD.me&&FD.me.family.tz)||Intl.DateTimeFormat().resolvedOptions().timeZone;
const parentName=()=>(FD.me&&FD.me.family.parentName)||(F&&F.parentName)||'votre parent';
function zparts(tz,t=Date.now()){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(t)).map(x=>[x.type,x.value]));return{day:`${p.year}-${p.month}-${p.day}`,hm:`${p.hour}:${p.minute}`,p}}
// heure "chez le parent" -> instant réel
function zoned(day,hm,tz){const [y,m,d]=day.split('-').map(Number),[H,M]=hm.split(':').map(Number);let t=Date.UTC(y,m-1,d,H,M);for(let i=0;i<2;i++){const q=zparts(tz,t).p;const asUTC=Date.UTC(+q.year,q.month-1,+q.day,+q.hour,+q.minute);t+=Date.UTC(y,m-1,d,H,M)-asUTC}return t}
const fmtAt=t=>new Date(t).toLocaleString(LOC(),{timeZone:famTz(),weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const fmtHM=t=>new Date(t).toLocaleTimeString(LOC(),{timeZone:famTz(),hour:'2-digit',minute:'2-digit'});
function ago(t){const s=(Date.now()-t)/1000;if(s<90)return"à l'instant";if(s<3600)return'il y a '+Math.round(s/60)+' min';if(s<86400)return'il y a '+Math.round(s/3600)+' h';if(s<172800)return'hier';return new Date(t).toLocaleDateString(LOC(),{day:'numeric',month:'long'})}
const b64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');const b=atob(s+'='.repeat((4-s.length%4)%4));return Uint8Array.from(b,c=>c.charCodeAt(0))};
const famSave=()=>kvSet('fam',F);

async function famSync(){
 if(!F||!apiBase()||famBusy)return;famBusy=true;
 try{const [me,fd,rm]=await Promise.all([api('/api/me'),api('/api/feed?limit=40'),api('/api/reminders')]);FD={me,feed:fd.posts,rem:rm.reminders};kvSet('famcache',FD)}
 catch(e){if(e.status===401)toast("Ce téléphone n'est plus relié à l'espace famille")}
 finally{famBusy=false}
 const sig=JSON.stringify([FD.me&&FD.me.today,FD.feed.map(p=>p.id),FD.rem.map(r=>r.id+r.done_at)]);
 if(sig!==famSig){famSig=sig;if(['accueil','famille','proche','discussion'].includes(view)&&!(document.activeElement&&document.activeElement.id==='ct')&&!document.querySelector('.modal')&&!document.querySelector('.ovl')){const y=scrollY;await render();scrollTo(0,y)}}
 famAlerts();
}

/* Écrans plein écran chez le parent : check du matin, rappels, nouvelle photo */
let ovlOn=false;
function bell(){try{navigator.vibrate&&navigator.vibrate([350,150,350,150,350]);const a=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach((d,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=[660,880,990][i];g.gain.setValueAtTime(.0001,a.currentTime+d);g.gain.exponentialRampToValueAtTime(.3,a.currentTime+d+.03);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d+.3);o.connect(g).connect(a.destination);o.start(a.currentTime+d);o.stop(a.currentTime+d+.32)})}catch(e){}}
function overlay(html,mount){ovlOn=true;const o=document.createElement('div');o.className='ovl';o.setAttribute('role','alertdialog');o.innerHTML=html;document.body.append(o);bell();const close=()=>{o.remove();ovlOn=false;setTimeout(famAlerts,400)};mount(o,close)}
async function famAlerts(){
 if(await urgAlert().catch(()=>false))return;
 if(!F||F.role!=='parent'||!FD.me||ovlOn)return;
 const tz=famTz(),now=zparts(tz),fam=FD.me.family;
 // 1. le « Tout va bien » du matin
 if(!FD.me.today.checkAt&&now.hm>=fam.checkTime){
  overlay(`<div class="ovl-ic">${svg('heart')}</div><h1>Bonjour${S.name?' '+esc(S.name):''} !</h1><p>Dites à votre famille que tout va bien.</p>
   <button class="big" id="ok">Tout va bien</button>${S.help.tel?`<button class="small" id="hp">J'ai besoin d'aide</button>`:''}`,(o,close)=>{
   o.querySelector('#ok').onclick=async()=>{const b=o.querySelector('#ok');b.disabled=true;b.textContent='Envoi…';
    try{const r=await api('/api/check',{method:'POST'});FD.me.today.checkAt=r.at;o.innerHTML=`<div class="ovl-ic">${svg('heart')}</div><h1>Merci !</h1><p>Votre famille est prévenue. Belle journée.</p>`;setTimeout(close,2500)}
    catch(e){b.disabled=false;b.textContent='Tout va bien';toast("Pas de réseau. Réessayez dans un instant.")}};
   const hp=o.querySelector('#hp');if(hp)hp.onclick=()=>{close();helpSheet()};
  });return}
 // 2. les rappels envoyés par les proches
 const snz=(await kvGet('snooze'))||{};
 const r=FD.rem.find(x=>!x.done_at&&x.at<=Date.now()&&!(snz[x.id]>Date.now()));
 if(r){overlay(`<div class="ovl-ic">${svg('bell')}</div><p class="who">Rappel de ${esc(r.author||'la famille')}</p><h1>${esc(r.title)}</h1><p>${esc(fmtHM(r.at))}</p>
   <button class="big" id="ok">C'est fait</button><button class="small" id="lt">Dans 15 minutes</button>`,(o,close)=>{
   o.querySelector('#ok').onclick=async()=>{try{await api('/api/reminders/'+r.id+'/done',{method:'POST'});r.done_at=Date.now();close();toast('Bravo ! '+(r.author||'')+' est prévenu.');famSync()}catch(e){toast('Pas de réseau. Réessayez.')}};
   o.querySelector('#lt').onclick=async()=>{snz[r.id]=Date.now()+15*60e3;await kvSet('snooze',snz);close();setTimeout(famAlerts,15*60e3+2000)};
  });return}
 // 3. une nouvelle photo ou un mot de la famille
 if(view==='discussion')return;
 const seen=(await kvGet('famSeen'))||0,useen=(await kvGet('urgSeen'))||0;const p=FD.feed.find(x=>!x.mine&&x.created>seen&&!(isUrg(x)&&x.created<=useen));
 if(p){overlay(`<p class="who">Nouvelle de ${esc(p.author||'la famille')}</p>${postMedia(p,true)}${p.text?`<h1 class="txt">${esc(p.text)}</h1>`:''}
   <button class="big" id="ok">Merci !</button><button class="small" id="all">Voir toutes les nouvelles</button>`,(o,close)=>{
   const done=async()=>{await kvSet('famSeen',Math.max(...FD.feed.map(x=>x.created)));close()};
   o.querySelector('#ok').onclick=done;o.querySelector('#all').onclick=async()=>{await done();go('famille')};
  })}
}
setInterval(()=>{if(document.visibilityState==='visible')famSync()},60e3);
setInterval(()=>{if(document.visibilityState==='visible')famAlerts()},20e3);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')famSync()});
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='sync')famSync()});

/* Alertes (notifications) sur ce téléphone */
async function famNotif(silent){
 try{
  if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){if(!silent)toast(isIOS?"Sur iPhone : ajoutez d'abord Cap Proches à l'écran d'accueil, puis ouvrez-le depuis l'icône.":"Ce téléphone ne peut pas recevoir les alertes.");return false}
  const perm=silent?Notification.permission:await Notification.requestPermission();
  if(perm!=='granted'){if(!silent)toast("Alertes refusées. On peut les autoriser dans les réglages du téléphone.");return false}
  const key=FD.me&&FD.me.vapid;if(!key)return false;
  const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(key)});
  await api('/api/push',{method:'POST',json:sub.toJSON()});if(!silent)toast('Alertes activées sur ce téléphone');return true
 }catch(e){if(!silent)toast("Les alertes n'ont pas pu être activées");return false}
}

/* Le fil : affichage */
function postMedia(p,big){if(!p.media)return'';const src=esc(mediaSrc(p));
 if(/^video/.test(p.media_type))return `<video src="${src}" controls playsinline preload="metadata"${big?' autoplay muted':''}></video>`;
 if(/^audio/.test(p.media_type))return `<audio src="${src}" controls></audio>`;
 if(/html/.test(p.media_type))return `<a class="btn ghost booklink" href="${src}" target="_blank" rel="noopener">${svg('book')}Ouvrir le livre</a>`;
 return `<img loading="lazy" decoding="async" src="${src}" alt="Photo de ${esc(p.author||'la famille')}" loading="lazy" data-zoom>`}
function feedHTML(list){if(!list.length)return `<div class="panel empty"><b>Pas encore de nouvelles</b>Les photos, vidéos et mots de la famille arriveront ici.</div>`;
 return list.map(p=>`<div class="post panel glass"><div class="meta"><b>${esc(p.author||'Famille')}</b><span>${ago(p.created)}</span></div>${postMedia(p)}${p.text?`<p>${esc(p.text)}</p>`:''}${p.mine||(F&&F.role==='parent')?`<button class="mini" data-delp="${p.id}">${svg('trash')}Retirer</button>`:''}</div>`).join('')}
function feedWire(root){
 root.querySelectorAll('[data-zoom]').forEach(im=>im.onclick=()=>modal(`<img loading="lazy" decoding="async" src="${im.src}" style="width:100%;border-radius:16px" alt=""><button class="btn ghost" data-x>Fermer</button>`,(el,close)=>el.querySelector('[data-x]').onclick=close));
 root.querySelectorAll('[data-delp]').forEach(b=>b.onclick=async()=>{if(!await ask('Retirer cette nouvelle ?','Elle disparaît pour toute la famille.','Oui, retirer',true))return;try{await api('/api/posts/'+b.dataset.delp,{method:'DELETE'});await famSync();render()}catch(e){toast('Pas de réseau')}});
}

/* Envoyer une photo, une vidéo ou un mot */
function postSheet(){
 let file=null;
 modal(`<h2>Envoyer une nouvelle</h2><p class="hint">${F.role==='parent'?'À toute la famille.':'Elle s\'affiche en grand chez '+esc(parentName())+'.'}</p>
 <div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button id="pp">${svg('photo')}Photo ou vidéo</button><button id="pc">${svg('cam')}Prendre une photo</button></div>
 <div id="pv" style="margin:10px 0"></div>
 <label class="field">Un petit mot (facultatif)<textarea id="tx" rows="3" maxlength="2000" placeholder="Coucou ! Regarde ce qu'on a fait aujourd'hui…"></textarea></label>
 <button class="btn" id="go">${svg('send')}Envoyer</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  const pick=async inp=>{const f=await readFile(inp);if(!f.length)return;file=f[0];const u=URL.createObjectURL(file);el.querySelector('#pv').innerHTML=/^video/.test(file.type)?`<video src="${u}" controls playsinline style="width:100%;border-radius:14px"></video>`:`<img loading="lazy" decoding="async" src="${u}" style="width:100%;border-radius:14px" alt="">`};
  el.querySelector('#pp').onclick=()=>pick(document.getElementById('fileFam'));el.querySelector('#pc').onclick=()=>pick(document.getElementById('fileCam'));
  el.querySelector('#cx').onclick=close;
  el.querySelector('#go').onclick=async()=>{const text=el.querySelector('#tx').value.trim();if(!file&&!text){toast('Choisissez une photo ou écrivez un mot');return}
   const b=el.querySelector('#go');b.disabled=true;b.textContent='Envoi en cours…';
   try{const fd=new FormData();if(text)fd.append('text',text);
    if(file){let up=file;if(/^image/.test(file.type)&&!/gif/.test(file.type)){try{const im=await loadImg(file);up=await toBlob(fit(im,1600),.85);URL.revokeObjectURL(im.src)}catch(e){}}
     if(up.size>25e6){toast("Vidéo trop longue (25 Mo maximum, environ 1 minute)");b.disabled=false;b.textContent='Envoyer';return}fd.append('file',up,file.name||'photo.jpg')}
    await api('/api/posts',{method:'POST',body:fd});close();toast('Envoyé !');await famSync();render()}
   catch(e){b.disabled=false;b.textContent='Envoyer';toast("L'envoi n'a pas marché. Vérifiez le réseau.")}};
 });
}

/* Programmer un rappel (côté proche) */
const REM_IDEAS=['Prendre les médicaments','Boire un verre d\'eau','Rendez-vous chez le médecin','Sortir marcher un peu','M\'appeler'];
function remSheet(){
 const tz=famTz(),n=zparts(tz,Date.now()+60*60e3);
 modal(`<h2>Programmer un rappel</h2><p class="hint">À l'heure dite, il s'affiche en grand chez ${esc(parentName())}, avec un bouton « C'est fait ». Vous êtes prévenu quand c'est fait.</p>
 <label class="field">Quoi ?<input id="rt" maxlength="200" placeholder="Prendre les médicaments" autocomplete="off"></label>
 <div class="chips">${REM_IDEAS.map(x=>`<button data-idea="${esc(x)}">${esc(x)}</button>`).join('')}</div>
 <label class="field">Quel jour ?<input type="date" id="rd" value="${n.day}"></label>
 <label class="field">À quelle heure (heure chez ${esc(parentName())}) ?<input type="time" id="rh" value="${n.hm.slice(0,2)}:00"></label>
 <label class="check"><input type="checkbox" id="rr">Tous les jours</label>
 <button class="btn" id="go">${svg('bell')}Programmer</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelectorAll('[data-idea]').forEach(b=>b.onclick=()=>{el.querySelector('#rt').value=b.dataset.idea});
  el.querySelector('#cx').onclick=close;
  el.querySelector('#go').onclick=async()=>{const title=el.querySelector('#rt').value.trim(),d=el.querySelector('#rd').value,h=el.querySelector('#rh').value;
   if(!title||!d||!h){toast('Il faut le texte, le jour et l\'heure');return}
   const at=zoned(d,h,tz);if(at<Date.now()-60e3){toast('Cette heure est déjà passée');return}
   try{await api('/api/reminders',{method:'POST',json:{title,at,repeat:el.querySelector('#rr').checked?'day':null}});close();toast('Rappel programmé');await famSync();render()}
   catch(e){toast("Le rappel n'a pas pu être enregistré")}};
 });
}
function remHTML(list){const up=list.filter(r=>!r.done_at).sort((a,b)=>a.at-b.at),done=list.filter(r=>r.done_at).sort((a,b)=>b.done_at-a.done_at).slice(0,5);
 if(!up.length&&!done.length)return `<p class="hint">Aucun rappel pour l'instant.</p>`;
 return up.map(r=>`<div class="rem"><span class="ric">${svg('bell')}</span><div><b>${esc(r.title)}</b><small>${esc(fmtAt(r.at))}${r.repeat==='day'?' · tous les jours':''}${r.at<Date.now()?' · <span style="color:var(--alert)">pas encore fait</span>':''}</small></div><button class="mini" data-delr="${r.id}" aria-label="Supprimer">${svg('trash')}</button></div>`).join('')
  +done.map(r=>`<div class="rem done"><span class="ric">✓</span><div><b>${esc(r.title)}</b><small>Fait ${esc(ago(r.done_at))}</small></div></div>`).join('')}

/* Accueil du parent : carte « Nouvelles de la famille » */
function famCard(){
 if(!F||F.role!=='parent')return'';
 const last=FD.feed.find(p=>p.media&&/^image/.test(p.media_type))||FD.feed[0];
 const todayRem=FD.rem.filter(r=>!r.done_at&&zparts(famTz(),r.at).day===zparts(famTz()).day).sort((a,b)=>a.at-b.at);
 return `<button class="famcard panel glass" data-go="famille">${last&&last.media&&/^image/.test(last.media_type)?`<img loading="lazy" decoding="async" src="${esc(mediaSrc(last))}" alt="">`:`<span class="ic">${svg('heart')}</span>`}
  <span><b>Nouvelles de la famille</b><small>${last?esc((last.author||'')+' · '+ago(last.created)):'Les photos de la famille arriveront ici'}</small></span></button>
 ${todayRem.length?`<div class="panel glass sec" style="padding:12px 16px"><b>Aujourd'hui</b>${todayRem.map(r=>`<div class="rem"><span class="ric">${svg('bell')}</span><div><b>${esc(fmtHM(r.at))}</b> ${esc(r.title)}</div></div>`).join('')}</div>`:''}`}

VIEWS.famille=async()=>{
 if(!F){go('accueil');return}
 app.innerHTML=`${bar('Nouvelles de la famille',F.role==='proche'?'proche':'accueil')}<button class="btn" id="snd" style="margin-bottom:12px">${svg('send')}Envoyer une photo ou un mot</button><div id="fd">${feedHTML(FD.feed)}</div>`;
 document.getElementById('snd').onclick=postSheet;feedWire(app);
 if(F.role==='parent'&&FD.feed.length)kvSet('famSeen',Math.max(...FD.feed.map(x=>x.created)));
};

/* Accueil d'un proche (enfant, petit-enfant) */
VIEWS.proche=async()=>{
 if(!F){go('bienvenue');return}
 const me=FD.me,pn=parentName();
 let st;if(!me)st=`<span class="dot"></span><div><b>Connexion…</b><small>Un instant</small></div>`;
 else if(me.today.checkAt)st=`<span class="dot ok">✓</span><div><b>${esc(pn)} va bien</b><small>Confirmé à ${esc(fmtHM(me.today.checkAt))} (heure chez ${esc(pn)})</small></div>`;
 else{const late=zparts(famTz()).hm>=me.family.alertTime;st=`<span class="dot ${late?'ko':''}">${late?'!':'…'}</span><div><b>${late?'Pas encore de nouvelles':'En attente du « Tout va bien »'}</b><small>Demandé chaque jour à ${esc(me.family.checkTime)}, vous êtes alerté à ${esc(me.family.alertTime)} sans réponse</small></div>`}
 const notifOk='Notification' in window&&Notification.permission==='granted';
 app.innerHTML=`${instBtn()}<div class="top panel glass"><div><div class="hello" style="margin:0">Espace famille</div><div class="date">${esc(pn)}</div></div><button class="icon-btn" data-go="preg" aria-label="Réglages">${svg('gear')}</button></div>
 <div class="stat panel glass">${st}</div>
 ${notifOk?'':`<button class="btn ghost" id="nt" style="margin-bottom:12px">${svg('bell')}Recevoir les alertes sur ce téléphone</button>`}
 <div class="tiles">
  <button class="tile" data-go="discussion"><span class="ic">${svg('send')}</span><b>Discussion</b><small>Messages, voix, photos</small></button>
  <button class="tile" id="sr"><span class="ic">${svg('bell')}</span><b>Un rappel</b><small>S'affiche en grand chez ${esc(pn)}</small></button>
  <button class="tile" data-go="histoires"><span class="ic">${svg('nuit')}</span><b>Histoires du soir</b><small>La voix de la famille</small></button>
  <button class="tile" data-go="futur"><span class="ic">${svg('lettre')}</span><b>Messages du futur</b><small>À ouvrir plus tard</small></button>
  <button class="tile" data-go="fetes"><span class="ic">${svg('bougie')}</span><b>Fêtes et dates</b><small>Anniversaires, fêtes</small></button>
  <button class="tile" data-go="carte"><span class="ic">${svg('monde')}</span><b>Carte de vie</b><small>Lieux, photos, récits</small></button>
  <button class="tile" data-go="objets"><span class="ic">${svg('cadeau')}</span><b>Boîte à objets</b><small>Leur histoire</small></button>
  <button class="tile" data-go="savoir"><span class="ic">${svg('mains')}</span><b>Transmissions</b><small>Savoir-faire en vidéo</small></button>
  <button class="tile" data-go="dimanche"><span class="ic">${svg('soleil')}</span><b>Rituel du dimanche</b><small>La photo de ma semaine</small></button>
  <button class="tile" data-go="coffre"><span class="ic">${svg('coffre')}</span><b>Coffre des volontés</b><small>Ouvert en douceur</small></button>
  <button class="tile" data-go="cejour"><span class="ic">${svg('horloge')}</span><b>Ce jour-là</b><small>Les autres années</small></button>
  <button class="tile" data-go="mots"><span class="ic">${svg('bulle')}</span><b>Les mots de la famille</b><small>Langues, dictons</small></button>
  <button class="tile" data-go="quatremains"><span class="ic">${svg('pot')}</span><b>Cuisine à quatre mains</b><small>En vidéo avec les petits</small></button>
  <button class="tile" data-go="quiz"><span class="ic">${svg('sourire')}</span><b>Qui est-ce ?</b><small>Le jeu des photos</small></button>
  <button class="tile" data-go="lettres"><span class="ic">${svg('lettre')}</span><b>Boîte aux lettres</b><small>Dessins et lettres des petits</small></button>
  <button class="tile" data-go="portraitmois"><span class="ic">${svg('etoile')}</span><b>Le portrait du mois</b><small>Quelqu'un à l'honneur</small></button>
  <button class="tile" data-go="chansons"><span class="ic">${svg('music')}</span><b>Chansons de la famille</b><small>Les paroles et nos voix</small></button>
 </div>
 <div class="label">Rappels</div><div class="panel glass sec">${remHTML(FD.rem)}</div>
`;
 const nt=document.getElementById('nt');if(nt)nt.onclick=async()=>{if(await famNotif())render()};
 document.getElementById('sr').onclick=remSheet;instWire();
 app.querySelectorAll('[data-delr]').forEach(b=>b.onclick=async()=>{if(!await ask('Supprimer ce rappel ?','Il ne s\'affichera pas chez '+pn+'.','Oui, supprimer',true))return;try{await api('/api/reminders/'+b.dataset.delr,{method:'DELETE'});await famSync();render()}catch(e){toast('Pas de réseau')}});
 feedWire(app);
};
VIEWS.preg=async()=>{
 if(!F){go('bienvenue');return}
 const me=FD.me;
 app.innerHTML=`${bar('Réglages','proche')}
 <div class="sec panel"><h2>Mon prénom</h2><p class="hint">Affiché sur vos photos et rappels.</p><label class="field">Prénom<input id="nm" value="${esc(F.name||'')}" autocomplete="off"></label><button class="btn ghost" id="snm">Enregistrer</button></div>
 <div class="sec panel"><h2>Alertes</h2><p class="hint">Pour savoir chaque matin que tout va bien, et être prévenu sinon.</p><button class="btn ghost" id="nt">${svg('bell')}Activer les alertes</button></div>
 ${me?`<div class="sec panel"><h2>Inviter un autre proche</h2><p class="hint">Donnez-lui ce code famille.</p><div class="code">${esc(me.family.code)}</div><button class="btn ghost" id="sh">Partager le code</button>
 <h2 style="margin-top:14px">La famille</h2>${me.members.map(m=>`<div class="rem"><span class="ric">${m.role==='parent'?svg('heart'):initial(m.name)}</span><div><b>${esc(m.name)}</b><small>${m.role==='parent'?'Parent':'Proche'}${m.notif?' · alertes activées':''}</small></div></div>`).join('')}</div>`:''}
 <div class="sec panel"><h2>Quitter l'espace famille</h2><button class="btn danger" id="qt">Quitter sur ce téléphone</button>
 <p class="hint" style="margin-top:12px">Ou effacer aussi de notre serveur ce que vous avez envoyé (messages, photos, voix).</p><button class="btn danger" id="qdel">Effacer mes envois et quitter</button></div>${LEGAL()}`;
 const q=s=>document.getElementById(s);
 q('snm').onclick=async()=>{const n=q('nm').value.trim();if(!n)return;try{await api('/api/name',{method:'PUT',json:{name:n}});F.name=n;await famSave();toast('Enregistré');famSync()}catch(e){toast('Pas de réseau')}};
 q('nt').onclick=()=>famNotif();
 const sh=q('sh');if(sh)sh.onclick=()=>shareCode(me.family.code);
 q('qdel').onclick=async()=>{if(!await ask('Effacer vos envois ?','Vos messages, photos et voix seront effacés pour toute la famille, puis vous quitterez l\'espace famille.','Oui, effacer',true))return;
  try{await api('/api/me',{method:'DELETE'})}catch(e){if(e.status!==401){toast('Pas de réseau');return}}F=null;FD={me:null,feed:[],rem:[]};await kvSet('fam',null);await kvSet('famcache',null);S.mode='';S.setup=false;await save();go('bienvenue')};
 q('qt').onclick=async()=>{if(!await ask('Quitter l\'espace famille ?','Vous ne recevrez plus les nouvelles sur ce téléphone. Vous pourrez revenir avec le code.','Oui, quitter',true))return;F=null;FD={me:null,feed:[],rem:[]};await kvSet('fam',null);S.mode='';S.setup=false;await save();go('bienvenue')};
};
function shareCode(code){const link=location.origin+location.pathname+'?join='+code;const t=`Rejoins l'espace famille Cap Proches de ${parentName()} : ouvre ${link} (code ${code})`;
 if(navigator.share)navigator.share({title:'Cap Proches',text:t}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(t);toast('Message copié, collez-le dans WhatsApp')}}

/* Premier lancement : à qui est ce téléphone ? */
/* ---------- Installer l'appli sur l'écran d'accueil ---------- */
let instEvt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e;document.querySelectorAll('.instb').forEach(b=>b.classList.add('ready'))});
window.addEventListener('appinstalled',()=>{instEvt=null;document.querySelectorAll('.instb').forEach(b=>b.remove());toast('Cap Proches est sur l\'écran d\'accueil !')});
if(document.referrer.startsWith('android-app://'))try{localStorage.setItem('cp-app','1')}catch(e){}
const isApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||localStorage.getItem('cp-app')==='1';
/* ---------- Sauvegarde automatique en ligne, chiffrée sur le téléphone ----------
   Ce qui part : album (photos, vidéos), papiers (SAUF le dossier Santé, qui reste sur le téléphone), carnets et notes,
   souvenirs, recettes, réglages et photo de fond. La musique importée n'est pas sauvegardée (trop lourde).
   Chaque élément est chiffré ici (AES-GCM) avant l'envoi : le serveur ne garde que des données illisibles.
   La clé reste sur ce téléphone et dans le « code de secours », que la famille garde pour tout récupérer sur un nouveau téléphone. */
const BK_STORES=['media','docs','carnets','notes','souvenirs','recettes'],BK_MAX=24e6,BK_DAY=300;
let BK=null,bkBusy=false;
const b64e=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function bkState(){if(!BK)BK=await kvGet('bk')||{on:true,done:{},last:0,day:'',n:0};if(!BK.key){BK.key=b64e(crypto.getRandomValues(new Uint8Array(16)));await kvSet('bk',BK)}return BK}
const bkSave=()=>kvSet('bk',BK);
const bkCK=async k=>crypto.subtle.importKey('raw',b64u(k),'AES-GCM',false,['encrypt','decrypt']);
async function bkEnc(buf,k){const iv=crypto.getRandomValues(new Uint8Array(12));const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},await bkCK(k),buf);return new Blob([iv,c])}
async function bkDec(buf,k){return crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(buf,0,12)},await bkCK(k),new Uint8Array(buf,12))}
async function bkPack(rec){const bl=[];const w=v=>v instanceof Blob?(bl.push(v),{__b:bl.length-1,type:v.type}):Array.isArray(v)?v.map(w):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,w(x)])):v;
 const h=new TextEncoder().encode(JSON.stringify({r:w(rec),s:bl.map(b=>b.size)})),n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,h.length);return new Blob([n,h,...bl]).arrayBuffer()}
function bkUnpack(buf){const n=new DataView(buf).getUint32(0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n)));let o=4+n;const bl=h.s.map(z=>{const b=buf.slice(o,o+z);o+=z;return b});
 const w=v=>Array.isArray(v)?v.map(w):v&&typeof v==='object'?('__b' in v?new Blob([bl[v.__b]],{type:v.type}):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,w(x)]))):v;return w(h.r)}
function bkSig(rec){let size=0;const j=JSON.stringify(rec,(k,v)=>v instanceof Blob?(size+=v.size,'b'+v.size):v);let h=5381;for(let i=0;i<j.length;i++)h=(h*33^j.charCodeAt(i))>>>0;return h.toString(36)+'.'+size}
async function bkItems(){const out=[];
 for(const st of BK_STORES)for(const r of await all(st)){if(st==='docs'&&r.folder==='sante')continue;out.push({name:st+'.'+String(r.id).replace(/[^\w-]/g,'_'),st,rec:r})}
 out.push({name:'kv.settings',st:'kv',rec:S});const bg=await kvGet('bg');if(bg instanceof Blob)out.push({name:'kv.bg',st:'kv',rec:{bg}});return out}
const bkCode=()=>BK&&F?`CP1.${BK.key}.${F.token}`:'';
async function bkRun(manual){
 if(bkBusy||!F||!F.token||!apiBase()||!navigator.onLine)return;await bkState();if(!BK.on&&!manual)return;if(!manual&&Date.now()-BK.last<20*60e3)return;
 bkBusy=true;let sent=0,skipped=0,err=0;const today=new Date().toISOString().slice(0,10);if(BK.day!==today){BK.day=today;BK.n=0}
 try{const items=await bkItems(),names=new Set(items.map(i=>i.name));
  for(const it of items){const sig=bkSig(it.rec);if(BK.done[it.name]===sig)continue;if(BK.n>=BK_DAY)break;
   const buf=await bkPack(it.rec);if(buf.byteLength>BK_MAX){skipped++;continue}
   try{const body=await bkEnc(buf,BK.key);const r=await fetch(apiBase()+'/api/backup/'+it.name,{method:'PUT',headers:{Authorization:'Bearer '+F.token},body});
    if(r.status===401)break;if(!r.ok){err++;continue}BK.done[it.name]=sig;BK.n++;sent++;if(sent%10===0)await bkSave()}catch(e){err++;break}}
  for(const nm of Object.keys(BK.done))if(!names.has(nm)){try{const r=await fetch(apiBase()+'/api/backup/'+nm,{method:'DELETE',headers:{Authorization:'Bearer '+F.token}});if(r.ok)delete BK.done[nm]}catch(e){}}
  BK.total=items.length;BK.skipped=skipped;BK.pending=items.filter(i=>!BK.done[i.name]).length-skipped;if(!err)BK.last=Date.now();await bkSave()}
 finally{bkBusy=false}
 if(manual)toast(err?"Sauvegarde pas terminée : vérifiez le réseau":BK.pending>0?`Sauvegarde en cours : il reste ${BK.pending} éléments, la suite se fera toute seule`:'Tout est sauvegardé');
 const el=document.getElementById('bksec');if(el)bkSettings(el)}
async function bkSettings(el){
 if(!F){el.innerHTML=`<h2>Sauvegarde automatique</h2><p class="hint">Pour sauvegarder les photos, les papiers et les carnets en ligne, créez d'abord l'espace famille (juste au-dessus).</p>`;return}
 await bkState();const d=BK.last?ago(BK.last):'jamais';
 el.innerHTML=`<h2>Sauvegarde automatique</h2><p class="hint">Les photos, vidéos, papiers, carnets, souvenirs, recettes et réglages sont copiés en ligne, chiffrés sur ce téléphone : personne d'autre que la famille ne peut les lire. Le dossier Santé reste uniquement sur le téléphone.</p>
 <div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button data-bk="1" aria-pressed="${BK.on}">Activée</button><button data-bk="0" aria-pressed="${!BK.on}">Arrêtée</button></div>
 <p style="margin:12px 0 4px"><b>Dernière sauvegarde : ${esc(d)}</b>${BK.total?`<br><small>${BK.total-(BK.pending||0)-(BK.skipped||0)} éléments sur ${BK.total}${BK.skipped?` · ${BK.skipped} vidéos trop longues (plus de 24 Mo) restent sur le téléphone`:''}</small>`:''}</p>
 <button class="btn" id="bkn">${svg('send')}Sauvegarder maintenant</button><button class="btn ghost" id="bkc">${svg('cle')}Le code de secours</button>`;
 el.querySelectorAll('[data-bk]').forEach(b=>b.onclick=async()=>{BK.on=b.dataset.bk==='1';await bkSave();bkSettings(el);if(BK.on)bkRun(true)});
 el.querySelector('#bkn').onclick=()=>{toast('Sauvegarde en cours…');bkRun(true)};
 el.querySelector('#bkc').onclick=bkCodeSheet}
function bkCodeSheet(){const c=bkCode();
 modal(`<h2>Le code de secours</h2><p class="hint">Avec ce code, on récupère tout sur un nouveau téléphone : photos, papiers, carnets, réglages. Gardez-le précieusement (par exemple chez un enfant), ne le donnez qu'à la famille.</p>
 <div class="code" style="font-size:.95rem;letter-spacing:0;word-break:break-all;user-select:all">${esc(c)}</div>
 <button class="btn" id="cs">${svg('share')}Envoyer à un proche</button><button class="btn ghost" id="cc">Copier</button><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#cc').onclick=async()=>{try{await navigator.clipboard.writeText(c);toast('Code copié')}catch(e){toast('Copie impossible ici')}};
  el.querySelector('#cs').onclick=async()=>{const t=trS('Code de secours Cap Proches (à garder, ne pas partager hors de la famille) : ')+c;if(navigator.share){try{await navigator.share({text:t})}catch(e){}}else location.href='https://wa.me/?text='+encodeURIComponent(t)}})}
function bkRestoreSheet(){
 modal(`<h2>Tout récupérer</h2><p class="hint">Collez le code de secours de l'ancien téléphone (il commence par CP1). On le trouve dans les réglages de l'ancien téléphone, ou chez le proche qui l'a reçu.</p>
 <label class="field" data-nomic>Code de secours<textarea id="rc" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label>
 <div id="rp" class="hint"></div><button class="btn" id="go">${svg('cle')}Récupérer</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#go').onclick=async()=>{const m=el.querySelector('#rc').value.replace(/\s+/g,'').match(/^CP1\.([\w-]{20,24})\.([\w-]{10,64})$/);if(!m){toast('Ce code ne semble pas complet');return}
   const [,key,token]=m,rp=el.querySelector('#rp'),btn=el.querySelector('#go');btn.disabled=true;
   try{const H={Authorization:'Bearer '+token};const r=await fetch(apiBase()+'/api/backup',{headers:H});if(r.status===401){toast("Ce code n'est plus valable");btn.disabled=false;return}if(!r.ok)throw 0;
    const {items}=await r.json();let i=0,bad=0;const dn={};
    for(const it of items){rp.textContent=trS('Récupération : ')+(++i)+' / '+items.length;
     try{const b=await fetch(apiBase()+'/api/backup/'+it.name,{headers:H});const rec=bkUnpack(await bkDec(await b.arrayBuffer(),key));const st=it.name.split('.')[0];
      if(it.name==='kv.settings')S={...DEFAULTS,...rec,tiles:{...DEFAULTS.tiles,...(rec.tiles||{})},help:{...DEFAULTS.help,...(rec.help||{})}};else if(it.name==='kv.bg')await kvSet('bg',rec.bg);else if(BK_STORES.includes(st))await put(st,rec);dn[it.name]=bkSig(it.name==='kv.settings'?null:rec)}catch(e){bad++}}
    if(bad&&bad===items.length){toast('Le code ne correspond pas à cette sauvegarde');btn.disabled=false;return}
    F={api:apiBase(),token};try{const me=await api('/api/me');F.role=me.me.role;F.name=me.me.name;F.parentName=me.family.parentName;if(me.me.role==='parent')F.code=me.family.code}catch(e){F.role='parent'}
    await famSave();BK={on:true,key,done:dn,last:Date.now(),day:'',n:0};delete dn['kv.settings'];await bkSave();S.setup=true;S.mode=F.role==='proche'?'proche':'parent';await save();await loadBg();apply();
    close();toast(trS('Tout est récupéré : ')+items.length+trS(' éléments'));await famSync().catch(()=>{});go(F.role==='proche'?'proche':'accueil');setTimeout(()=>bkRun(true),3000)}
   catch(e){toast('Pas de réseau, réessayez');btn.disabled=false}}})}
setTimeout(()=>bkRun(false),15000);setInterval(()=>bkRun(false),30*60e3);

/* ---------- Apprendre une langue : 5 minutes par jour, en images, gratuit et sans réseau ----------
   On écoute la voix du téléphone, on répète au micro (l'appli vérifie), puis un petit quiz donne des étoiles.
   « Le créole de la famille » utilise les mots enregistrés par la famille, avec leur vraie voix. */
let LD=null; // contenu des leçons (learn.json) : thèmes, images et mots dans 17 langues, chargé seulement quand on ouvre le module
async function lgData(){if(!LD)LD=await (await fetch('learn.json')).json();return LD}
const lgLang=c=>(LD&&LD.langs.find(x=>x[0]===c))||null;
const lgW=(code,i)=>{const w=(LD.words[code]||[])[i]||'';const [n,r]=w.split('|');return{n,r:r||''}};
let LG=null;const lq=id=>document.getElementById(id); // leçon en cours
const lgSt=()=>{S.lang=S.lang||{to:null,stars:{},streak:0,last:''};if(!S.lang.to){const u=S.ui||'fr';S.lang.to=u==='en'?'es':'en'}return S.lang};
const lgFam=()=>{const o=String(oldLang()||'');return o&&o.length<=14&&!o.includes(',')?o[0].toUpperCase()+o.slice(1)+' '+trS('de la famille'):trS('La langue de la famille')};
const lgFrom=()=>['fr','en','es','pt'].includes(S.ui)?S.ui:'fr';
const lgNorm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lgSim(a,b){a=lgNorm(a);b=lgNorm(b);if(!a||!b)return 0;if(a===b||a.includes(b)||b.includes(a))return 1;const m=[];for(let i=0;i<=a.length;i++){m[i]=[i];for(let j=1;j<=b.length;j++)m[i][j]=i?Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1)):j}return 1-m[a.length][b.length]/Math.max(a.length,b.length)}
function lgSay(t,code){if(!('speechSynthesis' in window)){toast('La lecture à voix haute ne marche pas ici');return}speechSynthesis.cancel();const L=lgLang(code);const u=new SpeechSynthesisUtterance(t);u.lang=L?L[3]:code;u.rate=.8;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith(code));if(v)u.voice=v;speechSynthesis.speak(u)}
function lgListen(code){return new Promise(res=>{const SRc=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SRc){res(null);return}
 const r=new SRc();const L=lgLang(code);r.lang=L?L[3]:code;r.maxAlternatives=5;r.interimResults=false;let out=[];
 r.onresult=e=>{for(const a of e.results[0])out.push(a.transcript)};r.onerror=()=>{};r.onend=()=>res(out);try{r.start()}catch(e){res(null)}})}
const lgShuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function lgStreak(){const st=lgSt(),d=zparts(Intl.DateTimeFormat().resolvedOptions().timeZone).day;if(st.last===d)return;const y=zparts(Intl.DateTimeFormat().resolvedOptions().timeZone,Date.now()-864e5).day;st.streak=st.last===y?st.streak+1:1;st.last=d}
VIEWS.langues=async()=>{
 await lgData();const st=lgSt(),from=lgFrom(),langs=LD.langs.filter(l=>l[0]!==from);if(st.to!=='famille'&&!langs.some(l=>l[0]===st.to))st.to=langs[0][0];
 const stars=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0)),fam=st.to==='famille',cur=lgLang(st.to);
 const next=LD.themes.find(t=>(st.stars[st.to+'.'+t[0]]||0)<3)||LD.themes[0];
 app.innerHTML=`${bar(face('langues').name)}
 <div class="lgchips"><button aria-pressed="true" id="lgcur"><span>${fam?'⭐':cur[2]}</span>${esc(fam?lgFam():cur[1])}</button><button id="lgch"><span>🌍</span>Changer de langue</button></div>
 ${st.streak?`<p class="lgstreak">🔥 ${st.streak} ${st.streak>1?'jours de suite':'jour'}</p>`:''}
 ${fam?`<div class="panel glass qday"><h2>${esc(lgFam())}</h2><p class="hint">Les mots enregistrés par la famille dans « Les mots de la famille », avec leur vraie voix. On écoute, on répète, puis on devine le sens.</p><button class="btn" id="lgf">${svg('play')}Commencer</button><button class="btn ghost" data-go="mots">${svg('mic')}Ajouter des mots</button></div>`
 :`<button class="btn ghost lgalpha" data-go="alphabet"><span>${st.to==='zh'?'字':'🔤'}</span>${st.to==='zh'?'Les caractères : écouter et écrire':'L\'alphabet : écouter et écrire'}</button><button class="btn lgday" id="lgd"><span>${next[2]}</span>Leçon du jour : ${esc(next[1])}</button>
 <div class="lgthemes">${LD.themes.map(t=>`<button class="panel glass" data-th="${t[0]}"><span class="lge">${t[2]}</span><b>${esc(t[1])}</b><small translate="no">${stars(st.stars[st.to+'.'+t[0]])}</small></button>`).join('')}</div>`}`;
 const pick=()=>modal(`<h2>Quelle langue apprendre ?</h2><div class="lggrid">${langs.map(l=>`<button data-lg="${l[0]}" aria-pressed="${st.to===l[0]}"><span>${l[2]}</span>${esc(l[1])}</button>`).join('')}<button data-lg="famille" aria-pressed="${fam}"><span>⭐</span>${esc(lgFam())}</button></div><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;
  el.querySelectorAll('[data-lg]').forEach(b=>b.onclick=async()=>{st.to=b.dataset.lg;close();await save();render()})});
 lq('lgch').onclick=pick;lq('lgcur').onclick=pick;
 app.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>lgStart(b.dataset.th));
 const d=lq('lgd');if(d)d.onclick=()=>lgStart(next[0]);
 const f=lq('lgf');if(f)f.onclick=lgFamStart;
};
async function lgStart(th){await lgData();const ti=LD.themes.findIndex(x=>x[0]===th),t=LD.themes[ti],st=lgSt(),from=lgFrom();
 const items=t[3].map((e,k)=>{const w=lgW(st.to,ti*8+k);return{e,to:w.n,ro:w.r,src:lgW(from,ti*8+k).n}});LG={th,title:t[1],to:st.to,items,i:0,phase:'learn',ok:0,qs:[]};go('lecon')}
async function lgFamStart(){await loadTr();const mots=TR.filter(t=>t.kind==='mot'&&t.text&&t.title);
 if(mots.length<4){toast('Il faut au moins 4 mots avec leur sens dans « Les mots de la famille »');return}
 const pick=lgShuffle(mots).slice(0,8);LG={th:'famille',title:lgFam(),to:'famille',fam:true,pool:mots,items:pick.map(m=>({e:'⭐',to:m.title,src:m.text,media:m.media?trSrc(m):null,who:m.author})),i:0,phase:'learn',ok:0,qs:[]};go('lecon')}
const lgPlay=it=>{if(it.media){const a=new Audio(it.media);a.play().catch(()=>lgSay(it.to,'fr'))}else lgSay(it.to,LG.to==='famille'?'fr':LG.to)};
VIEWS.lecon=async()=>{
 if(!LG){go('langues');return}
 const n=LG.items.length,tot=n*2;
 if(LG.phase==='learn'){const it=LG.items[LG.i];
  app.innerHTML=`${bar(LG.title,'langues')}<div class="lgprog"><i style="width:${Math.round(LG.i/tot*100)}%"></i></div>
  <div class="panel glass lgcard"><span class="lgbig">${it.e}</span><b class="lgword" translate="no" dir="auto" id="lgwd">${esc(it.to)}</b>${LG.fam?'':lgChips(it.to)}${it.ro?`<span class="lgro" translate="no">${esc(it.ro)}</span>`:''}<span class="lgsrc" translate="no">${esc(it.src)}</span>${it.who?`<small>${esc(trS('La voix de'))} ${esc(it.who)}</small>`:''}</div>
  <div class="seg" style="grid-template-columns:repeat(${LG.fam?2:3},minmax(0,1fr))"><button id="lgl">${svg('play')}Écouter</button><button id="lgr">${svg('mic')}Je répète</button>${LG.fam?'':`<button id="lgwr">${svg('pen')}J'écris</button>`}</div><p class="lgfb" id="fb"></p>
  <button class="btn" id="lgn">Suivant${svg('next')}</button>`;
  setTimeout(()=>lgPlay(it),250);
  lq('lgl').onclick=()=>lgPlay(it);lq('lgwd').onclick=()=>lgPlay(it);lgChipsWire(LG.to);const wr=lq('lgwr');if(wr)wr.onclick=()=>lgWrite(it.to,LG.to,it.ro);
  lq('lgr').onclick=async()=>{const fb=lq('fb');fb.textContent=trS('Je vous écoute…');const r=await lgListen(LG.to==='famille'?'fr':LG.to);
   if(r===null){fb.textContent=trS('Répétez à voix haute, puis touchez « Suivant ».');return}
   const best=Math.max(0,...r.map(x=>Math.max(lgSim(x,it.to),it.ro?lgSim(x,it.ro):0)));fb.textContent=best>=.6?trS('Bravo, très bien dit !')+' 👏':trS('Presque ! Écoutez encore et réessayez.');fb.className='lgfb '+(best>=.6?'ok':'ko')};
  lq('lgn').onclick=()=>{LG.i++;if(LG.i>=n){LG.phase='quiz';LG.i=0;LG.qs=lgShuffle(LG.items).map((it,k)=>({it,type:k%2}))}render()};return}
 if(LG.phase==='quiz'){const Q=LG.qs[LG.i];if(!Q){LG.phase='end';render();return}
  const pool=LG.fam?LG.pool.map(m=>({e:'⭐',to:m.title,src:m.text})):LG.items;
  const wrong=lgShuffle(pool.filter(x=>x.to!==Q.it.to)).slice(0,3),opts=lgShuffle([Q.it,...wrong]);
  const askListen=Q.type===0||LG.fam;
  app.innerHTML=`${bar(LG.title,'langues')}<div class="lgprog"><i style="width:${Math.round((n+LG.i)/tot*100)}%"></i></div>
  <div class="panel glass lgcard">${askListen?`<p class="hint">${LG.fam?'Écoutez : que veut dire ce mot ?':'Écoutez et touchez la bonne image.'}</p><button class="btn ghost" id="lgl">${svg('play')}Réécouter</button>`
   :`<span class="lgbig">${Q.it.e}</span><span class="lgsrc" translate="no">${esc(Q.it.src)}</span><p class="hint">Comment dit-on ce mot ?</p>`}</div>
  <div class="lgopts ${askListen&&!LG.fam?'pics':''}">${opts.map((o,k)=>`<button class="panel glass" data-o="${k}" translate="no">${askListen&&!LG.fam?`<span class="lgbig">${o.e}</span>`:(LG.fam?esc(o.src):esc(o.to)+(o.ro?`<small class="lgro">${esc(o.ro)}</small>`:''))}</button>`).join('')}</div>`;
  if(askListen){setTimeout(()=>lgPlay(Q.it),250);lq('lgl').onclick=()=>lgPlay(Q.it)}
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(LG.lock)return;LG.lock=true;const o=opts[+b.dataset.o],good=o.to===Q.it.to;
   b.classList.add(good?'ok':'ko');if(!good)app.querySelectorAll('[data-o]').forEach(x=>{if(opts[+x.dataset.o].to===Q.it.to)x.classList.add('ok')});
   if(good)LG.ok++;lgPlay(Q.it);setTimeout(()=>{LG.lock=false;LG.i++;render()},1300)});return}
 const st=lgSt(),sc=LG.ok>=n?3:LG.ok>=n*.7?2:1,k=LG.to+'.'+LG.th;
 if(!LG.fam)st.stars[k]=Math.max(st.stars[k]||0,sc);lgStreak();await save();
 app.innerHTML=`${bar(LG.title,'langues')}<div class="panel glass lgcard"><span class="lgbig">${sc===3?'🎉':sc===2?'👏':'🌱'}</span><b class="lgword" translate="no">${'★'.repeat(sc)}${'☆'.repeat(3-sc)}</b>
  <p>${LG.ok} / ${n} ${esc(trS('bonnes réponses'))}</p><p class="lgstreak">🔥 ${st.streak} ${st.streak>1?'jours de suite':'jour'}</p></div>
  <button class="btn" id="lga">${svg('play')}Recommencer</button><button class="btn ghost" data-go="langues">Autres leçons</button>`;
 lq('lga').onclick=()=>LG.fam?lgFamStart():lgStart(LG.th)};

/* Écouter chaque lettre d'un mot, l'alphabet, et apprendre à écrire (tracé animé des caractères chinois, modèle à suivre au doigt pour les autres écritures) */
const lgGraph=t=>{try{return [...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(t)].map(x=>x.segment)}catch(e){return [...t]}};
function lgChips(t){const g=lgGraph(t).filter(x=>x.trim()&&!/[\p{P}…]/u.test(x));if(g.length<2||g.length>16)return'';return `<span class="lgchip" translate="no" dir="auto">${g.map(x=>`<button data-ch="${esc(x)}">${esc(x)}</button>`).join('')}</span>`}
function lgChipsWire(code){app.querySelectorAll('[data-ch]').forEach(b=>b.onclick=e=>{e.stopPropagation();app.querySelectorAll('[data-ch]').forEach(x=>x.classList.remove('on'));b.classList.add('on');lgSay(b.dataset.ch,code)})}
let HZ=null;
async function lgHanzi(){if(HZ)return HZ;await new Promise((res,rej)=>{if(window.HanziWriter)return res();const sc=document.createElement('script');sc.src='lib/hanzi-writer.min.js';sc.onload=res;sc.onerror=rej;document.head.append(sc)});HZ=await (await fetch('lib/traits-hanzi.json')).json();return HZ}
async function lgWrite(text,code,ro){
 const chars=lgGraph(text).filter(x=>x.trim()&&!/[\p{P}…]/u.test(x));let hz=null;
 if(code==='zh'||code==='ja'){try{const d=await lgHanzi();if(chars.length&&chars.length<=6&&chars.every(c=>d[c]))hz=d}catch(e){}}
 const m=modal(`<h2>J'écris : <span translate="no" dir="auto">${esc(text)}</span></h2>${ro?`<p class="lgro" translate="no">${esc(ro)}</p>`:''}
  ${hz?`<p class="hint">Regardez le tracé, trait par trait, puis écrivez au doigt : l'appli vérifie chaque trait.</p><div class="hzrow" translate="no">${chars.map((c,i)=>`<div class="hzbox" id="hz${i}"></div>`).join('')}</div>`
   :`<p class="hint">Suivez le modèle avec le doigt. « Montrer » fait apparaître le mot lettre par lettre.</p><canvas class="lgpad" id="lgpad"></canvas>`}
  <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button id="wsh">${svg('eye')}Montrer</button><button id="wme">${svg('pen')}${hz?'À moi':'Effacer'}</button><button id="wsa">${svg('play')}Écouter</button></div>
  <button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close});
 const el=m.firstChild,ink=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#8a5a22';
 el.querySelector('#wsa').onclick=()=>lgSay(text,code);
 if(hz){const W=chars.map((c,i)=>HanziWriter.create(el.querySelector('#hz'+i),c,{width:120,height:120,padding:6,showOutline:true,strokeColor:ink,radicalColor:ink,outlineColor:'#ddd',drawingColor:'#333',drawingWidth:8,showHintAfterMisses:2,charDataLoader:(ch,ok)=>ok(hz[ch])}));
  const show=async()=>{for(let i=0;i<W.length;i++){lgSay(chars[i],code);await W[i].animateCharacter()}};
  el.querySelector('#wsh').onclick=show;setTimeout(show,300);
  el.querySelector('#wme').onclick=()=>{let i=0;const next=()=>{if(i>=W.length){lgSay(text,code);toast(trS('Bravo, très bien écrit !'));return}W[i].quiz({onComplete:()=>{i++;next()}})};next()};return}
 const cv=el.querySelector('#lgpad'),dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=Math.max(170,Math.min(260,w*.55));cv.style.height=h+'px';cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const rtl=code==='ar';let fs=Math.min(h*.6,w*1.6/Math.max(2,chars.length));const fam='"Noto Sans","Segoe UI",system-ui,sans-serif';
 const guide=(alpha)=>{g.clearRect(0,0,w,h);g.font=`600 ${fs}px ${fam}`;let tw=g.measureText(text).width;while(tw>w*.92&&fs>14){fs*=.9;g.font=`600 ${fs}px ${fam}`;tw=g.measureText(text).width}
  g.textAlign='center';g.textBaseline='middle';g.direction=rtl?'rtl':'ltr';g.fillStyle=`rgba(120,120,120,${alpha})`;g.fillText(text,w/2,h/2);
  g.strokeStyle='rgba(120,120,120,.25)';g.setLineDash([6,6]);g.beginPath();g.moveTo(10,h/2+fs*.35);g.lineTo(w-10,h/2+fs*.35);g.stroke();g.setLineDash([])};
 guide(.22);let drawing=false;g.lineCap='round';g.lineJoin='round';
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{drawing=true;cv.setPointerCapture(e.pointerId);const[x,y]=pos(e);g.strokeStyle=ink;g.lineWidth=Math.max(5,fs/12);g.beginPath();g.moveTo(x,y)};
 cv.onpointermove=e=>{if(!drawing)return;const[x,y]=pos(e);g.lineTo(x,y);g.stroke()};cv.onpointerup=cv.onpointercancel=()=>drawing=false;
 el.querySelector('#wme').onclick=()=>guide(.22);
 el.querySelector('#wsh').onclick=()=>{guide(.22);const tw=g.measureText(text).width,x0=(w-tw)/2;let t0=null;const dur=Math.max(900,chars.length*450);let said=-1;
  const step=ts=>{if(!t0)t0=ts;const k=Math.min(1,(ts-t0)/dur);g.save();g.beginPath();if(rtl)g.rect(x0+tw*(1-k),0,tw*k+2,h);else g.rect(x0-2,0,tw*k+2,h);g.clip();g.fillStyle=ink;g.fillText(text,w/2,h/2);g.restore();
   const ci=Math.min(chars.length-1,Math.floor(k*chars.length));if(ci!==said&&chars.length<=12){said=ci;lgSay(chars[ci],code)}if(k<1)requestAnimationFrame(step);else setTimeout(()=>{lgSay(text,code);guide(.22)},900)};requestAnimationFrame(step)}}
VIEWS.alphabet=async()=>{
 await lgData();const st=lgSt(),code=st.to,L=lgLang(code);if(!L){go('langues');return}
 let list=(LD.alpha||{})[code];
 if(!list){const set=new Set();(LD.words[code]||[]).forEach(w=>lgGraph(w.split('|')[0]).forEach(c=>{if(/\p{L}/u.test(c))set.add(c)}));list=[...set].join(' ')}
 const items=list.split(' ').map(x=>{const[a,b]=x.split('|');return{a,say:b||a}});let cur=items[0];
 app.innerHTML=`${bar((code==='zh'?trS('Les caractères'):trS('L\'alphabet'))+' · '+trS(L[1]),'langues')}<p class="hint">Touchez une lettre pour l'entendre, puis « J'écris » pour apprendre à la tracer.</p>
 <div class="lgalph" translate="no" dir="auto">${items.map((x,i)=>`<button data-al="${i}">${esc(x.a)}</button>`).join('')}</div>
 <div class="lgalphbar"><span class="lgbigl" id="alc" translate="no">${esc(cur.a)}</span><button class="btn" id="alw">${svg('pen')}J'écris</button></div>`;
 app.querySelectorAll('[data-al]').forEach(b=>b.onclick=()=>{cur=items[+b.dataset.al];app.querySelectorAll('[data-al]').forEach(x=>x.classList.toggle('on',x===b));lq('alc').textContent=cur.a;lgSay(cur.say,code)});
 lq('alw').onclick=()=>lgWrite(cur.a,code)};

/* ---------- Traducteur en direct : parler ou écrire, l'appli traduit et lit à voix haute ---------- */
const TX_MORE=[['mg','Malgache','🇲🇬','mg-MG'],['ta','Tamoul','🇮🇳','ta-IN'],['uk','Ukrainien','🇺🇦','uk-UA'],['el','Grec','🇬🇷','el-GR'],['ro','Roumain','🇷🇴','ro-RO'],['sv','Suédois','🇸🇪','sv-SE'],['cs','Tchèque','🇨🇿','cs-CZ'],['hu','Hongrois','🇭🇺','hu-HU'],['id','Indonésien','🇮🇩','id-ID'],['ms','Malais','🇲🇾','ms-MY'],['sw','Swahili','🇰🇪','sw-KE'],['he','Hébreu','🇮🇱','he-IL'],['fa','Persan','🇮🇷','fa-IR'],['bn','Bengali','🇧🇩','bn-BD'],['ur','Ourdou','🇵🇰','ur-PK'],['ht','Créole haïtien','🇭🇹','ht-HT']];
const txLangs=()=>[...((LD&&LD.langs)||[['fr','Français','🇫🇷','fr-FR'],['en','Anglais','🇬🇧','en-GB']]),...TX_MORE];
const txL=c=>txLangs().find(l=>l[0]===c)||[c,c,'🌐',c];
const txMe=()=>{const u=S.ui||'fr';return u==='rcf'?'fr':u};
const txSt=()=>{S.trad=S.trad||{a:txMe(),b:txMe()==='en'?'es':'en'};return S.trad};
const TXC=new Map();let TXLOG=[];
async function txDo(text,from,to){
 text=String(text||'').trim();if(!text||from===to)return text;const k=from+'>'+to+':'+text;if(TXC.has(k))return TXC.get(k);let out=null;
 try{if(self.Translator&&await Translator.availability({sourceLanguage:from,targetLanguage:to})==='available'){const t=await Translator.create({sourceLanguage:from,targetLanguage:to});out=await t.translate(text)}}catch(e){}
 if(!out){if(!navigator.onLine)throw new Error('offline');const r=await fetch(apiBase()+'/api/translate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,from,to})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.text)throw new Error(d.error||String(r.status));out=d.text}
 TXC.set(k,out);return out}
const txErr=e=>toast(e.message==='offline'?'Pas de réseau : la traduction a besoin d\'internet':e.message==='limit'?'Trop de phrases d\'un coup : attendez une minute':'Traduction impossible pour le moment, réessayez');
function txSay(t,c){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),loc=txL(c)[3];u.lang=loc;u.rate=.9;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').toLowerCase().startsWith(c));if(v)u.voice=v;speechSynthesis.speak(u)}
function txHear(c){return new Promise(res=>{const SRc=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SRc){res(null);return}const r=new SRc();r.lang=txL(c)[3];r.interimResults=false;let out='';r.onresult=e=>{out=e.results[0][0].transcript};r.onerror=()=>{};r.onend=()=>res(out);try{r.start()}catch(e){res(null)}})}
// devine la langue d'un message (écriture, puis petits mots fréquents)
function txDetect(t){const s=t.toLowerCase();const sc=[[/[Ѐ-ӿ]/,'ru'],[/[؀-ۿ]/,'ar'],[/[฀-๿]/,'th'],[/[぀-ヿ]/,'ja'],[/[가-힯]/,'ko'],[/[一-鿿]/,'zh'],[/[ऀ-ॿ]/,'hi'],[/[஀-௿]/,'ta'],[/[֐-׿]/,'he'],[/[Ͱ-Ͽ]/,'el']];for(const[r,c]of sc)if(r.test(s))return c;
 const W={fr:'le la les et est un une des du que qui pas pour avec je tu vous nous on ce',en:'the and is are you to of in it that for with my we this have',es:'el la los las y es un una que de en por con mi muy para',pt:'o a os as e é um uma que de em não com meu você para',de:'der die das und ist ein eine nicht ich du mit zu wir',it:'il lo la gli e è un una che di non per con sono',nl:'de het een en is niet ik je met van dat wij',pl:'i w nie się jest to na że z do jak',tr:'ve bir bu için çok ne da de ben sen',vi:'và là của không có tôi bạn được một những'};
 const ws=s.split(/[^\p{L}]+/u);let best='',bn=0;for(const[c,l]of Object.entries(W)){const set=new Set(l.split(' '));const n=ws.filter(w=>set.has(w)).length;if(n>bn){bn=n;best=c}}
 if(!best){if(/[ãõç]/.test(s))return'pt';if(/[ñ¿¡]/.test(s))return'es';if(/[àèéêç]/.test(s))return'fr';if(/[äöüß]/.test(s))return'de';return'en'}return best}
VIEWS.traduire=async()=>{
 await lgData().catch(()=>{});const st=txSt(),A=txL(st.a),B=txL(st.b);if(!TXLOG.length){const ss=await txSess();TXLOG=ss.items.slice(-30).reverse()}
 app.innerHTML=`${bar(face('traduire').name)}
 <div class="txpair"><button class="txl" id="txa" translate="no"><span>${A[2]}</span>${esc(trS(A[1]))}</button><button class="cbtn" id="txsw" aria-label="Inverser les langues">⇄</button><button class="txl" id="txb" translate="no"><span>${B[2]}</span>${esc(trS(B[1]))}</button></div>
 <div class="txmics"><button class="btn txmic" id="m1">${svg('mic')}<b>Je parle</b><small translate="no">${A[2]} ${esc(trS(A[1]))}</small></button><button class="btn txmic alt" id="m2">${svg('mic')}<b id="m2t">L'autre personne parle</b><small translate="no">${B[2]} ${esc(trS(B[1]))}</small></button></div>
 <div class="panel glass txwrite"><textarea id="txt" rows="2" placeholder="Ou écrivez une phrase…"></textarea><div class="row"><button class="btn ghost" id="txgo">${svg('send')}Traduire</button><button class="btn ghost" id="txface">${svg('wave')}Face à face</button></div></div>
 <div class="txrec"><button class="txl" id="txrec" aria-pressed="${!!st.rec}">${st.rec?'⏺ Échange gardé sur le téléphone':'○ Garder l\'échange'}</button><button class="txl" id="txcr">${svg('book')}Compte rendu</button></div>
 <div id="txlog" class="txlog">${TXLOG.map(txCard).join('')||`<p class="hint">Touchez « Je parle », dites une phrase : l'appli la traduit, l'écrit en grand et la lit à voix haute. Tendez ensuite le téléphone : l'autre personne touche le second bouton et répond dans sa langue.</p>`}</div>`;
 const pick=side=>modal(`<h2>Choisir la langue</h2><div class="lggrid">${txLangs().map(l=>`<button data-x="${l[0]}" aria-pressed="${st[side]===l[0]}" translate="no"><span>${l[2]}</span>${esc(trS(l[1]))}</button>`).join('')}</div><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{st[side]=b.dataset.x;if(st.a===st.b)st[side==='a'?'b':'a']=side==='a'?(st.a==='en'?'fr':'en'):(st.b==='fr'?'en':'fr');save();close();render()})});
 lq('txa').onclick=()=>pick('a');lq('txb').onclick=()=>pick('b');
 lq('txsw').onclick=()=>{[st.a,st.b]=[st.b,st.a];save();render()};
 txDo("L'autre personne parle",'fr',st.b).then(t=>{const e=lq('m2t');if(e&&t){e.textContent=t;e.setAttribute('translate','no')}}).catch(()=>{});
 lq('m1').onclick=()=>txTurn(st.a,st.b,lq('m1'));lq('m2').onclick=()=>txTurn(st.b,st.a,lq('m2'));
 lq('txgo').onclick=async()=>{const t=lq('txt').value.trim();if(!t)return;const from=txDetect(t)===st.b?st.b:st.a;await txAdd(t,from,from===st.a?st.b:st.a);lq('txt').value=''};
 lq('txface').onclick=()=>txFace();
 lq('txrec').onclick=async()=>{st.rec=!st.rec;save();const s=await txSess();if(st.rec)kvSet('txsess',s);else kvSet('txsess',{start:0,items:[]});toast(st.rec?'L\'échange est gardé sur ce téléphone (pas sur internet)':'L\'échange ne sera plus gardé');render()};
 lq('txcr').onclick=()=>go('txcr');
 txWire()};
const txCard=(x,i)=>`<div class="panel glass txcard${x.from===txSt().b?' other':''}"><small translate="no" dir="auto">${txL(x.from)[2]} ${esc(x.src)}</small><b translate="no" dir="auto">${txL(x.to)[2]} ${esc(x.out)}</b><button class="cbtn" data-txs="${i}" aria-label="Réécouter">${svg('play')}</button></div>`;
function txWire(){app.querySelectorAll('[data-txs]').forEach(b=>b.onclick=()=>{const x=TXLOG[+b.dataset.txs];if(x)txSay(x.out,x.to)})}
async function txAdd(src,from,to){try{const out=await txDo(src,from,to);TXLOG.unshift({src,out,from,to});txRecord({src,out,from,to});TXLOG=TXLOG.slice(0,30);txSay(out,to);if(view==='traduire'){const l=lq('txlog');l.innerHTML=TXLOG.map(txCard).join('');txWire()}document.dispatchEvent(new Event('txnew'));return out}catch(e){txErr(e);return null}}
async function txTurn(from,to,btn){if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){toast('Ce téléphone ne reconnaît pas la voix ici : écrivez la phrase');return}
 btn&&btn.classList.add('rec');const t=await txHear(from);btn&&btn.classList.remove('rec');if(t===null){toast('Micro indisponible');return}if(!t){toast("Je n'ai rien entendu, réessayez");return}return txAdd(t,from,to)}
// face à face : le haut de l'écran est retourné pour la personne en face
function txFace(){const st=txSt(),A=txL(st.a),B=txL(st.b);const d=document.createElement('div');d.className='txface';
 d.innerHTML=`<div class="txhalf top" dir="auto"><p class="txbig" id="fb2" translate="no">…</p><button class="btn txmic alt" id="f2">${svg('mic')}<b translate="no" id="f2t">${B[2]}</b></button></div>
 <div class="txhalf"><p class="txbig" id="fb1" translate="no">…</p><div class="row"><button class="btn txmic" id="f1">${svg('mic')}<b>Je parle</b></button><button class="btn ghost" id="fx">Fermer</button></div></div>`;
 document.body.append(d);const upd=()=>{const x=TXLOG[0];if(!x||![st.a,st.b].includes(x.from)||![st.a,st.b].includes(x.to))return;const forB=x.to===st.b;d.querySelector(forB?'#fb2':'#fb1').textContent=x.out;d.querySelector(forB?'#fb1':'#fb2').textContent=x.src};
 txDo('Appuyez et parlez','fr',st.b).then(t=>{d.querySelector('#f2t').textContent=B[2]+' '+t}).catch(()=>{});
 d.querySelector('#f1').onclick=e=>txTurn(st.a,st.b,e.currentTarget);d.querySelector('#f2').onclick=e=>txTurn(st.b,st.a,e.currentTarget);
 document.addEventListener('txnew',upd);d.querySelector('#fx').onclick=()=>{document.removeEventListener('txnew',upd);d.remove();if(view==='traduire')render()};upd()}
// Discussion : bouton « Traduire » sous les messages des autres
function txChatWire(root){root.querySelectorAll('[data-txm]').forEach(b=>b.onclick=async()=>{const p=b.previousElementSibling;if(!p)return;const t=p.textContent,from=txDetect(t),to=txMe();
 if(from===to){toast('Ce message est déjà dans votre langue');return}b.disabled=true;try{const out=await txDo(t,from,to);b.insertAdjacentHTML('afterend',`<p class="txout" translate="no" dir="auto">${esc(out)}</p>`);b.remove()}catch(e){b.disabled=false;txErr(e)}})}

// Compte rendu de l'échange : gardé sur le téléphone seulement si on le choisit
let TXS=null;
async function txSess(){if(!TXS){TXS=(txSt().rec&&await kvGet('txsess').catch(()=>null))||{start:0,items:[]}}return TXS}
async function txRecord(x){const s=await txSess();if(!s.start)s.start=Date.now();s.items.push({...x,at:Date.now()});if(txSt().rec)kvSet('txsess',s)}
const TX_KEY=/\d|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|demain|rendez-vous|adresse|\brue\b|€|\$|monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|address|street|appointment/i;
function txReport(s,title,who){const st=txSt(),me=st.a,d=new Date(s.start||Date.now()),end=s.items.length?s.items[s.items.length-1].at:Date.now(),min=Math.max(1,Math.round((end-(s.start||end))/60000));
 const mine=x=>x.from===me?x.src:x.to===me?x.out:x.src;const keys=s.items.map(mine).filter(t=>TX_KEY.test(t));
 const langs=[...new Set(s.items.flatMap(x=>[x.from,x.to]))].map(c=>txL(c)[2]+' '+trS(txL(c)[1])).join(' · ');
 return `<h1>${esc(title)}</h1><p><b>${esc(d.toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</b>, ${esc(d.toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'}))} · ${min} min · ${s.items.length} ${esc(trS('phrases'))}</p>
 <p>${esc(trS('Avec'))} : ${esc(who||trS("L'autre personne"))} · ${esc(langs)}</p>
 ${keys.length?`<h2>${esc(trS('À retenir'))}</h2><ul>${keys.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>`:''}
 <h2>${esc(trS("L'échange"))}</h2><ol>${s.items.map(x=>`<li><b>${esc(x.from===me?trS('Moi'):(who||trS("L'autre personne")))}</b> <small>${esc(new Date(x.at).toLocaleTimeString(LOC(),{hour:'2-digit',minute:'2-digit'}))}</small><br><span dir="auto">${txL(x.from)[2]} ${esc(x.src)}</span><br><i dir="auto">${txL(x.to)[2]} ${esc(x.out)}</i></li>`).join('')}</ol>`}
function txReportText(s,title,who){const t=document.createElement('div');t.innerHTML=txReport(s,title,who);return [...t.querySelectorAll('h1,p,h2,li')].map(e=>(e.tagName==='LI'?'• ':'')+e.innerText.replace(/\n/g,' / ')).join('\n')}
VIEWS.txcr=async()=>{const s=await txSess();if(!s.items.length){toast("Pas encore d'échange à résumer");go('traduire');return}
 const d=new Date(s.start);let title=trS('Échange du')+' '+d.toLocaleDateString(LOC(),{day:'numeric',month:'long'}),who='';
 app.innerHTML=`${bar('Compte rendu','traduire')}<div class="panel glass"><label class="field">Titre<input id="crt" value="${esc(title)}"></label><label class="field">Avec qui ?<input id="crw" placeholder="Ex. : le médecin, la mairie, Maria…"></label></div>
 <div class="panel glass book txrep" id="crb" translate="no">${txReport(s,title,who)}</div>
 <div class="stackv"><button class="btn" id="crs">${svg('book')}Garder dans Mes idées</button><button class="btn ghost" id="crp">${svg('share')}Envoyer ou imprimer</button><button class="btn ghost" id="crl">${svg('play')}Lire à voix haute</button><button class="btn ghost danger" id="crn">Commencer un nouvel échange</button></div>`;
 const up=()=>{title=lq('crt').value.trim()||title;who=lq('crw').value.trim();lq('crb').innerHTML=txReport(s,title,who)};lq('crt').oninput=up;lq('crw').oninput=up;
 lq('crs').onclick=async()=>{let nb=(await all('carnets')).find(b=>norm(b.name)==='comptes rendus');if(!nb){nb={id:uid(),name:'Comptes rendus',date:Date.now(),color:NBCOL[1]};await put('carnets',nb)}nb.date=Date.now();await put('carnets',nb);await put('notes',{id:uid(),nb:nb.id,type:'texte',text:txReportText(s,title,who),date:Date.now()});toast('Gardé dans le carnet « Comptes rendus »')};
 lq('crp').onclick=()=>{const html=`<!doctype html><html lang="${txMe()}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>body{font:17px/1.5 system-ui,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#222}h1{font-size:1.5rem}h2{font-size:1.15rem;margin-top:1.4em}li{margin:.5em 0}i{color:#555}</style><body>${txReport(s,title,who)}<p style="color:#888;font-size:.85rem">Cap Proches</p></body></html>`;shareFile(new File([html],(title.replace(/[^\p{L}\p{N} -]/gu,'').trim()||'compte-rendu')+'.html',{type:'text/html'}))};
 lq('crl').onclick=()=>{const me=txSt().a;txSay(txReportText(s,title,who).split('\n').join('. '),me)};
 lq('crn').onclick=async()=>{if(await ask('Nouvel échange ?',"L'échange en cours sera effacé de cet écran. Ce que vous avez gardé dans Mes idées reste.",'Oui, recommencer',true)){TXS={start:0,items:[]};TXLOG=[];await kvSet('txsess',TXS);go('traduire')}}};

/* ---------- Mes démarches : remplir un document à la voix, signer, parapher, dater, joindre les pièces ---------- */
let PDFJS=null;
async function pdfjs(){if(!PDFJS){PDFJS=await import(new URL('lib/pdf.min.mjs',location.href).href);PDFJS.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.min.mjs',location.href).href}return PDFJS}
const cvBlob=(c,q=.85)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
// PDF -> pages en image + cases à remplir trouvées dans le PDF
async function pdfPages(file,max=20){const lib=await pdfjs();const doc=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;const out=[];
 for(let i=1;i<=Math.min(doc.numPages,max);i++){const pg=await doc.getPage(i),v0=pg.getViewport({scale:1}),sc=1400/v0.width,v=pg.getViewport({scale:sc});
  const c=document.createElement('canvas');c.width=Math.round(v.width);c.height=Math.round(v.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:g,viewport:v,annotationMode:lib.AnnotationMode?lib.AnnotationMode.ENABLE:1}).promise;
  let fields=[];try{fields=(await pg.getAnnotations()).filter(a=>a.subtype==='Widget'&&!a.readOnly&&!a.hidden&&(a.fieldType==='Tx'||(a.fieldType==='Btn'&&(a.checkBox||a.radioButton)))).map(a=>{const r=v.convertToViewportRectangle(a.rect),x=Math.min(r[0],r[2]),y=Math.min(r[1],r[3]),w=Math.abs(r[2]-r[0]),h=Math.abs(r[3]-r[1]);
   return{n:a.fieldName||'',label:(a.alternativeText||a.fieldName||'').replace(/[_.\[\]0-9]+/g,' ').replace(/\s+/g,' ').trim(),t:a.fieldType==='Tx'?'tx':'cb',x:x/c.width,y:y/c.height,w:w/c.width,h:h/c.height,v:''}}).filter(f=>f.w>0&&f.h>0)}catch(e){}
  let hints=[];try{const tc=await pg.getTextContent();for(const it of tc.items){const str=it.str||'';if(!str.trim())continue;const [e,f]=[it.transform[4],it.transform[5]],pt=v.convertToViewportPoint(e,f),fh=Math.hypot(it.transform[2],it.transform[3])*sc,wd=(it.width||0)*sc,nn=norm(str);
   const at=(re,k)=>{const m=re.exec(nn);if(m){const i=m.index+m[0].length;hints.push({k,x:(pt[0]+wd*i/Math.max(1,nn.length))/c.width,y:(pt[1]-fh*.35)/c.height,w:0})}};
   if(/signature/.test(nn))hints.push({k:'sig',x:pt[0]/c.width,y:(pt[1]-fh*.35)/c.height,w:wd/c.width});at(/fait a\s*:?/,'faita');at(/fait le\s*:?/,'le');if(/^(le|date)\s*:?\s*$/.test(nn.trim()))at(/^\s*(le|date)\s*:?/,'le')}}catch(e){}
  out.push({blob:await cvBlob(c),w:c.width,h:c.height,fields,hints})}
 return out}
async function photoPage(file){const im=await loadImg(file);const c0=fit(im,2000);URL.revokeObjectURL(im.src);const keep={...scan};scan.cur=c0;scan.rot=0;scan.mode='auto';const c=processed();Object.assign(scan,keep);return{blob:await cvBlob(c),w:c.width,h:c.height,fields:[]}}
async function filesToPages(files){const pages=[];for(const f of files){try{if(/pdf/.test(f.type)||/\.pdf$/i.test(f.name))pages.push(...await pdfPages(f));else if(/^image/.test(f.type))pages.push(await photoPage(f))}catch(e){toast("Ce fichier n'a pas pu être ouvert")}}return pages}
// choisir une source : photo, fichier, ou Mes papiers
function pickPages(title){return new Promise(res=>{modal(`<h2>${esc(title)}</h2><button class="btn" id="pc">${svg('cam')}Prendre en photo</button><button class="btn ghost" id="pf">${svg('folder')}Un fichier (PDF ou image)</button><button class="btn ghost" id="pp">${svg('book')}Depuis Mes papiers</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
 el.querySelector('#cx').onclick=()=>{close();res(null)};
 el.querySelector('#pc').onclick=async()=>{close();const f=await readFile(document.getElementById('fileScan'));if(!f.length)return res(null);toast('Préparation…');res({name:'Photo',pages:await filesToPages(f)})};
 el.querySelector('#pf').onclick=async()=>{close();const f=await readFile(document.getElementById('fileDoc'));if(!f.length)return res(null);toast('Ouverture du document…');res({name:f[0].name.replace(/\.[^.]+$/,''),pages:await filesToPages(f)})};
 el.querySelector('#pp').onclick=async()=>{close();const docs=(await all('docs')).sort((a,b)=>b.date-a.date);if(!docs.length){toast('Mes papiers est vide');return res(null)}
  modal(`<h2>Mes papiers</h2><div class="stackv">${docs.map(d=>`<button class="doc" data-d="${d.id}"><span class="pv" style="background-image:url('${d.thumb}')"></span><span><b>${esc(d.name)}</b><small>${esc(FOLDERS.find(f=>f[0]===d.folder)[1])} · ${d.pages.length} p.</small></span></button>`).join('')}</div><button class="btn ghost" id="cx">Annuler</button>`,(e2,c2)=>{e2.querySelector('#cx').onclick=()=>{c2();res(null)};e2.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=docs.find(x=>x.id===b.dataset.d);c2();res({name:d.name,pages:d.pages.map(p=>({blob:p.blob,w:p.w,h:p.h,fields:[]}))})})})}})})}
const demGet=async id=>(await all('demarches')).find(d=>d.id===id);
VIEWS.demarches=async()=>{const ds=(await all('demarches')).sort((a,b)=>b.date-a.date);
 app.innerHTML=`${bar(face('demarches').name)}<p class="hint">Un papier à remplir, à signer, avec des pièces à joindre ? L'appli vous guide, et tout part en un seul PDF.</p>
 <button class="btn" id="dnew">${svg('plus')}Nouvelle démarche</button>
 <div class="stackv" style="margin-top:12px">${ds.map(d=>`<button class="doc" data-go="demarche" data-p="${d.id}"><span class="pv"${d.thumb?` style="background-image:url('${d.thumb}')"`:''}></span><span><b>${esc(d.title)}</b><small>${d.done?'✅ '+esc(trS('Envoyée')):esc(trS('En cours'))} · ${new Date(d.date).toLocaleDateString(LOC())}</small></span></button>`).join('')}</div>
 <div class="dquick"><button class="btn ghost" data-go="pieces">🪪 <span>Mes pièces<small>RIB, identité, justificatif</small></span></button><button class="btn ghost" data-go="mesinfos">👤 <span>Mes infos<small>Pour remplir tout seul</small></span></button></div>
 <button class="btn ghost" data-go="organismes" style="margin-top:8px">${svg('home')}Mes organismes et mes accès</button>`;
 lq('dnew').onclick=()=>modal(`<h2>Nouvelle démarche</h2><label class="field">De quoi s'agit-il ?<input id="dt" placeholder="Ex. : dossier CAF, demande de carte, mutuelle…"></label><button class="btn" id="ok">Continuer</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;
  el.querySelector('#ok').onclick=async()=>{const t=el.querySelector('#dt').value.trim()||trS('Ma démarche');close();const d={id:uid(),title:t,date:Date.now(),pages:[],items:[],att:[],done:false,step:0};await put('demarches',d);go('assist',d.id)}})};
async function demThumb(d){if(!d.pages.length){d.thumb='';return}try{const im=await loadImg(d.pages[0].blob);d.thumb=fit(im,240).toDataURL('image/jpeg',.7);URL.revokeObjectURL(im.src)}catch(e){}}
VIEWS.demarche=async()=>{const d=await demGet(param);if(!d){go('demarches');return}freeURLs&&freeURLs();
 const nf=d.pages.reduce((n,p)=>n+p.fields.length,0),filled=d.pages.reduce((n,p)=>n+p.fields.filter(f=>f.v).length,0),attN=d.att.reduce((n,a)=>n+a.pages.length,0);
 app.innerHTML=`${bar(d.title,'demarches')}
 ${d.done?'':`<button class="btn abtn" data-go="assist" data-p="${d.id}">${svg('mic')}Continuer avec l'assistant</button>`}
 <div class="panel glass demstep"><b>1. ${esc(trS('Le document à remplir'))}</b>${d.pages.length?`<small>${d.pages.length} page(s)${nf?` · ${filled}/${nf} ${esc(trS('cases remplies'))}`:''} · ${d.items.length} ${esc(trS('ajout(s)'))}</small><button class="btn" data-go="remplir" data-p="${d.id}">${svg('pen')}Remplir, signer, dater</button><button class="btn ghost" id="dch">Changer de document</button>`:`<small>Photo du papier, fichier PDF, ou un papier déjà rangé.</small><button class="btn" id="dch">${svg('plus')}Ajouter le document</button>`}</div>
 <div class="panel glass demstep"><b>2. ${esc(trS('Les pièces à joindre'))}</b><small>Carte d'identité, justificatif de domicile, RIB…</small>
  <div class="stackv">${d.att.map((a,i)=>`<div class="demat"><span>📎 ${esc(a.name)} <small>(${a.pages.length} p.)</small></span><button class="cbtn" data-rm="${i}" aria-label="Retirer">${svg('trash')}</button></div>`).join('')}</div><button class="btn ghost" id="dat">${svg('plus')}Ajouter une pièce</button></div>
 <div class="panel glass demstep"><b>3. ${esc(trS('Terminer'))}</b><small>Un seul PDF : le document rempli puis les ${attN} page(s) de pièces.</small>
  <button class="btn" id="dpdf">${svg('share')}Créer le dossier et l'envoyer</button><button class="btn ghost" id="dkeep">${svg('folder')}Ranger dans Mes papiers</button>
  <button class="btn ghost" id="ddone">${d.done?'↩ Remettre « en cours »':'✅ Marquer comme envoyée'}</button></div>
 <button class="btn ghost danger" id="ddel">${svg('trash')}Supprimer cette démarche</button>`;
 const sv=async()=>{d.date=Date.now();await put('demarches',d)};
 lq('dch').onclick=async()=>{const r=await pickPages('Le document à remplir');if(!r||!r.pages.length)return;d.pages=r.pages;d.items=[];await demThumb(d);await sv();const n=r.pages.reduce((n,p)=>n+p.fields.length,0);toast(n?n+' '+trS('cases à remplir trouvées'):trS('Document ajouté'));render()};
 lq('dat').onclick=async()=>{const r=await pickPages('Ajouter une pièce');if(!r||!r.pages.length)return;modal(`<h2>Nom de la pièce</h2><label class="field">Nom<input id="an" value="${esc(r.name)}"></label><button class="btn" id="ok">Ajouter</button>`,(el,close)=>{el.querySelector('#ok').onclick=async()=>{d.att.push({name:el.querySelector('#an').value.trim()||r.name,pages:r.pages.map(p=>({blob:p.blob,w:p.w,h:p.h}))});close();await sv();render()}})};
 app.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{d.att.splice(+b.dataset.rm,1);await sv();render()});
 lq('dpdf').onclick=()=>{if(!d.pages.length&&!d.att.length){toast('Ajoutez d\'abord un document ou une pièce');return}exportSheet(d.title,()=>demPageImgs(d))};
 lq('dkeep').onclick=()=>modal(`<h2>Ranger dans Mes papiers</h2><label class="field">Dossier<select id="fo">${FOLDERS.filter(f=>f[0]!=='sante').map(f=>`<option value="${f[0]}"${f[0]==='divers'?' selected':''}>${f[1]}</option>`).join('')}</select></label><button class="btn" id="ok">Ranger</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#ok').onclick=async()=>{const pages=await demPageImgs(d);if(!pages.length)return;const im=await loadImg(pages[0].blob);const thumb=fit(im,240).toDataURL('image/jpeg',.7);URL.revokeObjectURL(im.src);await put('docs',{id:uid(),folder:el.querySelector('#fo').value,name:d.title,date:Date.now(),pages,thumb});close();toast('Rangé dans Mes papiers')}});
 lq('ddone').onclick=async()=>{d.done=!d.done;await sv();render()};
 lq('ddel').onclick=async()=>{if(await ask('Supprimer « '+d.title+' » ?','La démarche et ses pièces seront effacées de l\'appli. Ce qui est rangé dans Mes papiers reste.','Oui, supprimer',true)){await del('demarches',d.id);go('demarches')}}};
// dessine une page avec ce qu'on a écrit, signé, coché
async function demDraw(d,i){const p=d.pages[i],im=await loadImg(p.blob),c=document.createElement('canvas');c.width=p.w;c.height=p.h;const g=c.getContext('2d');g.drawImage(im,0,0,p.w,p.h);URL.revokeObjectURL(im.src);
 const ink='#13306b';g.fillStyle=ink;g.strokeStyle=ink;g.textBaseline='middle';
 for(const f of p.fields){if(!f.v)continue;const x=f.x*p.w,y=f.y*p.h,w=f.w*p.w,h=f.h*p.h;
  if(f.t==='cb'){g.lineWidth=Math.max(2,h*.12);g.beginPath();g.moveTo(x+w*.2,y+h*.2);g.lineTo(x+w*.8,y+h*.8);g.moveTo(x+w*.8,y+h*.2);g.lineTo(x+w*.2,y+h*.8);g.stroke();continue}
  let fs=Math.min(h*.72,p.w*.022);g.font=`${fs}px Helvetica,Arial,sans-serif`;while(g.measureText(f.v).width>w-4&&fs>8){fs*=.92;g.font=`${fs}px Helvetica,Arial,sans-serif`}g.fillText(f.v,x+3,y+h/2,w-4)}
 for(const it of d.items.filter(x=>x.p===i)){const x=it.x*p.w,y=it.y*p.h;
  if(it.t==='sig'||it.t==='par'){const src=await kvGet(it.t);if(!src)continue;const si=await new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>r(null);m.src=src});if(!si)continue;const w=it.s*p.w,h=w*si.height/si.width;g.drawImage(si,x-w/2,y-h/2,w,h);continue}
  if(it.t==='x'){const s=it.s*p.w;g.lineWidth=Math.max(2,s*.12);g.beginPath();g.moveTo(x-s/2,y-s/2);g.lineTo(x+s/2,y+s/2);g.moveTo(x+s/2,y-s/2);g.lineTo(x-s/2,y+s/2);g.stroke();continue}
  g.font=`${it.s*p.w}px Helvetica,Arial,sans-serif`;String(it.v).split('\n').forEach((l,k)=>g.fillText(l,x,y+k*it.s*p.w*1.25))}
 return c}
async function demPageImgs(d){const out=[];for(let i=0;i<d.pages.length;i++){const c=await demDraw(d,i);out.push({blob:await cvBlob(c),w:c.width,h:c.height})}for(const a of d.att)out.push(...a.pages);return out}
async function demPdf(d){return makePdf(await demPageImgs(d))}
// Remplir : outils puis toucher la page
let DEMP=0,DEMT='';
const DTOOLS=[['txt','Écrire','pen'],['date','Date','cal'],['sig','Signer','sign'],['par','Parapher','sign'],['x','Cocher','check']];
VIEWS.remplir=async()=>{const d=await demGet(param);if(!d||!d.pages.length){go('demarche',param);return}DEMP=Math.min(DEMP,d.pages.length-1);const p=d.pages[DEMP],url=URL.createObjectURL(p.blob);
 const empty=d.pages.reduce((n,q)=>n+q.fields.filter(f=>!f.v&&f.t==='tx').length,0);
 app.innerHTML=`${bar(trS('Remplir')+' · '+d.title,'demarche')}
 ${empty?`<button class="btn" id="dguide">${svg('mic')}Remplir les cases une par une (${empty})</button>`:''}
 <div class="demtools">${DTOOLS.map(t=>`<button data-tool="${t[0]}" aria-pressed="${DEMT===t[0]}">${svg(t[2])}<span>${t[1]}</span></button>`).join('')}</div>
 <p class="hint" id="dhint">${DEMT?'Touchez l\'endroit de la page où le mettre.':'Choisissez un outil, puis touchez l\'endroit de la page. Touchez un ajout pour le changer. Vous pouvez aussi le faire glisser.'}</p>
 <div class="dempage" id="dpg"><img src="${url}" alt="Page ${DEMP+1}" draggable="false"><div class="demov" id="dov"></div></div>
 <div class="row dempager"><button class="btn ghost" id="dpv"${DEMP?'':' disabled'}>‹</button><b>Page ${DEMP+1} / ${d.pages.length}</b><button class="btn ghost" id="dnx"${DEMP<d.pages.length-1?'':' disabled'}>›</button></div>
 <button class="btn ghost" id="dparall">${svg('sign')}Parapher toutes les pages</button><button class="btn ghost" id="dsigs">Refaire ma signature ou mon paraphe</button>`;
 {const bk=app.querySelector('.bar [data-go]');if(bk)bk.dataset.p=d.id}
 const sv=async()=>{d.date=Date.now();await put('demarches',d)};const pg=lq('dpg'),ov=lq('dov');
 const draw=async()=>{const W=pg.clientWidth;let h='';
  p.fields.forEach((f,k)=>{h+=`<button class="demf${f.v?' on':''}" data-f="${k}" style="left:${f.x*100}%;top:${f.y*100}%;width:${f.w*100}%;height:${f.h*100}%;font-size:${Math.min(f.h*W*p.h/p.w*.7,W*.022)}px" title="${esc(f.label)}">${f.t==='cb'?(f.v?'✕':''):esc(f.v)}</button>`});
  for(const[k,it]of d.items.entries()){if(it.p!==DEMP)continue;const st=`left:${it.x*100}%;top:${it.y*100}%`;
   if(it.t==='sig'||it.t==='par'){const src=await kvGet(it.t);h+=`<div class="demi img" data-i="${k}" style="${st};width:${it.s*100}%"><img src="${src||''}" alt=""></div>`}
   else if(it.t==='x')h+=`<div class="demi x" data-i="${k}" style="${st};font-size:${it.s*W}px">✕</div>`;
   else h+=`<div class="demi txt" data-i="${k}" style="${st};font-size:${it.s*W}px">${esc(it.v).replace(/\n/g,'<br>')}</div>`}
  ov.innerHTML=h;
  ov.querySelectorAll('[data-f]').forEach(b=>b.onclick=e=>{e.stopPropagation();fieldSheet(+b.dataset.f)});
  ov.querySelectorAll('[data-i]').forEach(el=>{const it=d.items[+el.dataset.i];let moved=false,sx,sy,ox,oy;
   el.onpointerdown=e=>{e.stopPropagation();el.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=it.x;oy=it.y;moved=false;
    el.onpointermove=m=>{const r=pg.getBoundingClientRect(),dx=(m.clientX-sx)/r.width,dy=(m.clientY-sy)/r.height;if(Math.abs(dx)+Math.abs(dy)>.01)moved=true;if(moved){it.x=Math.max(0,Math.min(1,ox+dx));it.y=Math.max(0,Math.min(1,oy+dy));el.style.left=it.x*100+'%';el.style.top=it.y*100+'%'}};
    el.onpointerup=async()=>{el.onpointermove=null;if(moved)await sv();else itemSheet(+el.dataset.i)}}})};
 const fieldSheet=k=>{const f=p.fields[k];if(f.t==='cb'){f.v=f.v?'':'x';sv();draw();return}
  modal(`<h2>${esc(f.label||trS('Case à remplir'))}</h2><label class="field">Votre réponse<textarea id="fv" rows="2">${esc(f.v)}</textarea></label><button class="btn" id="ok">C'est bon</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#ok').onclick=async()=>{f.v=el.querySelector('#fv').value.trim();close();await sv();draw()};setTimeout(()=>el.querySelector('#fv').focus(),100)})};
 const itemSheet=k=>{const it=d.items[k];modal(`<h2>${it.t==='txt'?esc(trS('Texte')):it.t==='date'?'Date':it.t==='x'?esc(trS('Croix')):it.t==='sig'?esc(trS('Signature')):esc(trS('Paraphe'))}</h2>${it.t==='txt'||it.t==='date'?`<label class="field">Texte<textarea id="iv" rows="2">${esc(it.v)}</textarea></label>`:''}
  <div class="row"><button class="btn ghost" id="sm">${esc(trS('Plus petit'))}</button><button class="btn ghost" id="bg">${esc(trS('Plus grand'))}</button></div><button class="btn" id="ok">C'est bon</button><button class="btn ghost danger" id="rm">${svg('trash')}Enlever</button>`,(el,close)=>{
  el.querySelector('#sm').onclick=()=>{it.s*=.85;sv();draw()};el.querySelector('#bg').onclick=()=>{it.s*=1.18;sv();draw()};
  el.querySelector('#ok').onclick=async()=>{const t=el.querySelector('#iv');if(t)it.v=t.value;close();await sv();draw()};
  el.querySelector('#rm').onclick=async()=>{d.items.splice(k,1);close();await sv();draw()}})};
 app.querySelectorAll('[data-tool]').forEach(b=>b.onclick=async()=>{const t=b.dataset.tool;if((t==='sig'||t==='par')&&!await kvGet(t)){if(!await sigPad(t))return}DEMT=DEMT===t?'':t;app.querySelectorAll('[data-tool]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tool===DEMT));lq('dhint').textContent=trS(DEMT?'Touchez l\'endroit de la page où le mettre.':'Choisissez un outil, puis touchez l\'endroit de la page.')});
 pg.onclick=async e=>{if(!DEMT)return;const r=pg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;const t=DEMT;
  const add=async it=>{d.items.push({p:DEMP,x,y,...it});await sv();draw()};
  if(t==='date')return add({t:'txt',v:new Date().toLocaleDateString(LOC(),{day:'2-digit',month:'2-digit',year:'numeric'}),s:.022});
  if(t==='x')return add({t:'x',s:.025});if(t==='sig')return add({t:'sig',s:.28});if(t==='par')return add({t:'par',s:.1});
  modal(`<h2>Écrire ici</h2><label class="field">Dites ou écrivez le texte<textarea id="iv" rows="2"></textarea></label><button class="btn" id="ok">Mettre sur la page</button><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#ok').onclick=async()=>{const v=el.querySelector('#iv').value.trim();close();if(v)await add({t:'txt',v,s:.022})};setTimeout(()=>el.querySelector('#iv').focus(),100)})};
 lq('dpv').onclick=()=>{DEMP--;render()};lq('dnx').onclick=()=>{DEMP++;render()};
 lq('dparall').onclick=async()=>{if(!await kvGet('par')&&!await sigPad('par'))return;d.items=d.items.filter(x=>!(x.t==='par'&&x.auto));d.pages.forEach((_,i)=>d.items.push({p:i,x:.88,y:.95,t:'par',s:.1,auto:1}));await sv();toast(trS('Paraphe ajouté sur')+' '+d.pages.length+' page(s)');draw()};
 lq('dsigs').onclick=()=>modal(`<h2>Refaire</h2><button class="btn" id="s1">${svg('sign')}Ma signature</button><button class="btn ghost" id="s2">${svg('sign')}Mon paraphe</button><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#s1').onclick=async()=>{close();if(await sigPad('sig'))draw()};el.querySelector('#s2').onclick=async()=>{close();if(await sigPad('par'))draw()}});
 if(lq('dguide'))lq('dguide').onclick=()=>demGuide(d,sv);
 const img=pg.querySelector('img');if(img.complete)draw();else img.onload=draw};
// pas à pas : chaque case vide, son nom lu à voix haute, réponse dictée
async function demGuide(d,sv){const list=[];d.pages.forEach((p,i)=>p.fields.forEach((f,k)=>{if(!f.v&&f.t==='tx')list.push([i,k])}));if(!list.length){toast('Toutes les cases sont remplies');return}let n=0;
 const step=()=>{if(n>=list.length){toast('Fini ! Vérifiez la page, puis signez.');render();return}const[i,k]=list[n],f=d.pages[i].fields[k];
  modal(`<p class="hint">${n+1} / ${list.length} · Page ${i+1}</p><h2>${esc(f.label||trS('Case à remplir'))}</h2><label class="field">Votre réponse<textarea id="fv" rows="2"></textarea></label><button class="btn" id="ok">Suivant</button><button class="btn ghost" id="sk">Passer cette case</button><button class="btn ghost" id="cx">Arrêter</button>`,(el,close)=>{
   if(f.label&&S.speak!==false)txSay(f.label,txMe());
   el.querySelector('#ok').onclick=async()=>{f.v=el.querySelector('#fv').value.trim();await sv();close();n++;step()};el.querySelector('#sk').onclick=()=>{close();n++;step()};el.querySelector('#cx').onclick=()=>{close();render()};setTimeout(()=>el.querySelector('#fv').focus(),100)})};step()}
// signature ou paraphe au doigt, gardé sur le téléphone seulement
function sigPad(kind){return new Promise(res=>{modal(`<h2>${kind==='sig'?esc(trS('Votre signature')):esc(trS('Votre paraphe (vos initiales)'))}</h2><p class="hint">Signez avec le doigt dans le cadre. Elle reste sur ce téléphone.</p><canvas class="lgpad sigpad" id="sp"></canvas><div class="row"><button class="btn ghost" id="er">Effacer</button><button class="btn" id="ok">C'est ma signature</button></div><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
 const cv=el.querySelector('#sp'),dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=kind==='sig'?Math.min(240,w*.5):Math.min(200,w*.45);cv.style.height=h+'px';cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#13306b';g.lineWidth=3.2;let on=false,any=false;
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{on=true;any=true;cv.setPointerCapture(e.pointerId);const[x,y]=pos(e);g.beginPath();g.moveTo(x,y)};cv.onpointermove=e=>{if(!on)return;const[x,y]=pos(e);g.lineTo(x,y);g.stroke()};cv.onpointerup=cv.onpointercancel=()=>on=false;
 el.querySelector('#er').onclick=()=>{g.clearRect(0,0,w,h);any=false};el.querySelector('#cx').onclick=()=>{close();res(false)};
 el.querySelector('#ok').onclick=async()=>{if(!any){toast('Signez d\'abord dans le cadre');return}
  const d=g.getImageData(0,0,cv.width,cv.height).data;let x0=cv.width,y0=cv.height,x1=0,y1=0;for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(y*cv.width+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const m=8,c=document.createElement('canvas');c.width=Math.max(1,x1-x0+2*m);c.height=Math.max(1,y1-y0+2*m);c.getContext('2d').drawImage(cv,x0-m,y0-m,c.width,c.height,0,0,c.width,c.height);
  await kvSet(kind,c.toDataURL('image/png'));close();toast(trS('Enregistré sur ce téléphone'));res(true)}})})}
/* Mes organismes : site, téléphone, numéro d'adhérent ; le mot de passe reste dans le coffre du téléphone */
const ORG_FR=[['FranceConnect (un seul accès : impôts, Ameli, CAF, retraite…)','https://franceconnect.gouv.fr',''],['CAF','https://www.caf.fr','3230'],['Ameli (Assurance maladie)','https://www.ameli.fr','3646'],['Impôts','https://www.impots.gouv.fr','0809 401 401'],['Assurance retraite','https://www.lassuranceretraite.fr','3960'],['France Travail','https://www.francetravail.fr','3949'],['ANTS (carte, passeport, permis)','https://ants.gouv.fr','3400'],['Service-public.fr','https://www.service-public.fr','']];
const orgFr=()=>['fr','re','antilles'].includes(S.region||'fr');
VIEWS.organismes=async()=>{if(S.orgs&&!S.orgFC&&orgFr()){S.orgFC=1;if(!S.orgs.some(o=>/franceconnect/i.test(o.url)))S.orgs.unshift({id:uid(),name:ORG_FR[0][0],url:ORG_FR[0][1],tel:'',num:'',login:'',note:''});save()}
 if(!S.orgs){S.orgFC=1;S.orgs=orgFr()?ORG_FR.map(o=>({id:uid(),name:o[0],url:o[1],tel:o[2],num:'',login:'',note:''})):[];save()}
 app.innerHTML=`${bar('Mes organismes','demarches')}
 <button class="panel glass pwtip" id="pwg"><span>🔐</span><span><b>Vos mots de passe : un seul geste</b><small>Rangez-les dans le coffre du téléphone (Google ou Bitwarden). Ensuite, votre empreinte, votre visage ou un code suffit pour vous connecter. Touchez pour le guide.</small></span></button>
 <div class="stackv">${S.orgs.map((o,i)=>`<div class="panel glass org"><b>${esc(o.name)}</b>${o.num?`<small>N° : <span translate="no">${esc(o.num)}</span></small>`:''}${o.login?`<small>${esc(trS('Identifiant'))} : <span translate="no">${esc(o.login)}</span></small>`:''}${o.note?`<small>${esc(o.note)}</small>`:''}
  <div class="orgbtns">${o.url?`<a class="btn" href="${esc(o.url)}" target="_blank" rel="noopener">${svg('eye')}Se connecter</a>`:''}${o.tel?`<a class="btn ghost" href="${telHref(o.tel)}">${svg('phone')}Appeler</a>`:''}${o.num||o.login?`<button class="btn ghost" data-cp="${i}">Copier mon n°</button>`:''}<button class="btn ghost" data-ed="${i}">${svg('pen')}Modifier</button></div></div>`).join('')}</div>
 <button class="btn" id="oadd" style="margin-top:12px">${svg('plus')}Ajouter un organisme</button>`;
 lq('pwg').onclick=pwGuide;
 app.querySelectorAll('[data-cp]').forEach(b=>b.onclick=async()=>{const o=S.orgs[+b.dataset.cp];try{await navigator.clipboard.writeText(o.num||o.login);toast('Copié : collez-le sur le site')}catch(e){toast(o.num||o.login)}});
 const edit=i=>{const o=i>=0?S.orgs[i]:{id:uid(),name:'',url:'',tel:'',num:'',login:'',note:''};
  modal(`<h2>${i>=0?esc(o.name):esc(trS('Nouvel organisme'))}</h2><label class="field">Nom<input id="on" value="${esc(o.name)}" placeholder="Ex. : ma mutuelle"></label><label class="field">Site internet<input id="ou" inputmode="url" value="${esc(o.url)}" placeholder="https://…"></label><label class="field">Téléphone<input id="ot" inputmode="tel" value="${esc(o.tel)}"></label>
  <label class="field">Mon numéro (adhérent, allocataire, client…)<input id="om" inputmode="text" value="${esc(o.num)}" data-nomic></label><label class="field">Mon identifiant (pas le mot de passe)<input id="ol" value="${esc(o.login)}" data-nomic></label><label class="field">Note<input id="oo" value="${esc(o.note)}"></label>
  <p class="hint">⚠️ Ne notez jamais votre mot de passe ici : il va dans le coffre du téléphone.</p><button class="btn" id="ok">Enregistrer</button>${i>=0?`<button class="btn ghost danger" id="rm">${svg('trash')}Supprimer</button>`:''}<button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;if(el.querySelector('#rm'))el.querySelector('#rm').onclick=()=>{S.orgs.splice(i,1);save();close();render()};
  el.querySelector('#ok').onclick=()=>{const v=id=>el.querySelector(id).value.trim();o.name=v('#on')||trS('Organisme');let u=v('#ou');if(u&&!/^https?:\/\//.test(u))u='https://'+u;o.url=u;o.tel=v('#ot');o.num=v('#om');o.login=v('#ol');o.note=v('#oo');if(i<0)S.orgs.push(o);save();close();render()}})};
 app.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>edit(+b.dataset.ed));lq('oadd').onclick=()=>edit(-1)};
function pwGuide(){const and=/android/i.test(navigator.userAgent),ios=isIOS;
 modal(`<h2>Vos mots de passe, en sécurité</h2><p>Le plus simple et le plus sûr : un coffre à mots de passe. Il les garde chiffrés, les remplit tout seul sur les sites, et vous ne retenez plus qu'un geste : <b>empreinte, visage ou code</b>.</p>
 <h3>${and?'Sur ce téléphone Android':ios?'Sur cet iPhone':'Sur le téléphone'} (gratuit, déjà installé)</h3>
 <ol class="pwsteps">${ios?`<li>Ouvrez <b>Réglages</b>, puis <b>Mots de passe</b> (ou l'app <b>Mots de passe</b>).</li><li>Activez <b>Face ID</b> ou <b>Touch ID</b> pour les mots de passe.</li><li>Dans <b>Remplissage automatique</b>, laissez « Mots de passe » activé.</li><li>À la prochaine connexion sur un site, acceptez « Enregistrer le mot de passe ».</li>`
 :`<li>Ouvrez <b>Paramètres</b>, puis <b>Google</b>, puis <b>Remplissage automatique</b>.</li><li>Choisissez <b>Gestionnaire de mots de passe Google</b>.</li><li>Dans ses réglages, activez <b>Utiliser le verrouillage de l'écran</b> (empreinte, visage ou code).</li><li>À la prochaine connexion sur un site, touchez « Enregistrer » quand Google le propose.</li>`}</ol>
 <h3>Ou avec Bitwarden (gratuit, sur tous les appareils)</h3><ol class="pwsteps"><li>Installez <b>Bitwarden</b> depuis ${ios?"l'App Store":'le Play Store'}.</li><li>Créez un compte avec <b>un seul mot de passe principal</b>, très long, écrit sur un papier rangé à la maison.</li><li>Activez le déverrouillage par <b>empreinte ou visage</b>.</li><li>Activez le <b>remplissage automatique</b> (Bitwarden vous guide).</li><li>Ajoutez vos comptes : CAF, Ameli, impôts, banque…</li></ol>
 ${orgFr()?`<h3>Impôts, Ameli, CAF, retraite : un seul accès</h3><ol class="pwsteps"><li>Sur ces sites, touchez le bouton bleu <b>« S'identifier avec FranceConnect »</b>.</li><li>Choisissez un compte que vous avez déjà, par exemple <b>impots.gouv</b> ou <b>ameli</b> : un seul mot de passe pour tous ces sites.</li><li>Encore plus simple : l'app <b>France Identité</b> (avec la nouvelle carte d'identité) ou <b>L'Identité Numérique La Poste</b> : on se connecte avec un code à 4 ou 6 chiffres.</li></ol>`:''}
 <p class="hint">Ensuite, dans « Mes organismes », touchez « Se connecter » : le site s'ouvre et le coffre propose de remplir l'identifiant et le mot de passe après votre empreinte. Un enfant peut faire ces réglages une fois pour son parent.</p>
 <button class="btn" id="cx">J'ai compris</button>`,(el,close)=>{el.querySelector('#cx').onclick=close})}

/* ---------- Ma journée : le résumé du jour, la liste à faire, les urgences, le courrier lu à voix haute ---------- */
const URG=/\b(urgent|urgence|au secours|hopital|accident|tombe|tombee|malaise|pompiers|samu|appelle[- ]?moi vite|rappelle[- ]?moi vite|vite|emergency|help|asap|urgente|socorro|ajuda)\b/;
const isUrg=p=>p.kind==='urgent'||(!!p.text&&URG.test(norm(p.text)));
const dayKey=(t=Date.now())=>zparts(Intl.DateTimeFormat().resolvedOptions().timeZone,t).day;
const todos=()=>{S.todo=S.todo||[];return S.todo};
const todoDue=()=>{const d=dayKey();return todos().filter(t=>!t.done&&(!t.due||t.due<=d))};
async function urgAlert(){if(!F||!FD.feed||ovlOn)return false;const seen=(await kvGet('urgSeen'))||0;const p=FD.feed.find(x=>!x.mine&&x.created>seen&&isUrg(x));if(!p)return false;
 const c=S.contacts.find(c=>c.tel&&p.author&&norm(c.name).split(' ')[0]===norm(p.author).split(' ')[0]);
 overlay(`<div class="ovl-ic">🚨</div><p class="who">${esc(trS('Urgent'))} · ${esc(p.author||trS('la famille'))}</p>${postMedia(p,true)}${p.text?`<h1 class="txt">${esc(p.text)}</h1>`:''}
  <button class="big" id="ok">J'ai vu, je m'en occupe</button>${c?`<a class="small" id="cl" href="${telHref(c.tel)}">${esc(trS('Appeler'))} ${esc(c.name)}</a>`:`<button class="small" id="cl">Répondre</button>`}`,(o,close)=>{o.classList.add('urg');
  const ack=async()=>{await kvSet('urgSeen',p.created);try{await chatSend("✅ Message bien reçu, je m'en occupe.")}catch(e){}};
  o.querySelector('#ok').onclick=async()=>{await ack();close()};const cl=o.querySelector('#cl');if(cl.tagName==='BUTTON')cl.onclick=async()=>{await kvSet('urgSeen',p.created);close();go('discussion')};else cl.addEventListener('click',()=>{kvSet('urgSeen',p.created);setTimeout(close,300)})});return true}
async function journeeData(){const d=dayKey(),out={urg:[],rem:[],todo:todoDue(),msgs:0,dem:[],fetes:[]};
 if(F&&FD.feed){const us=(await kvGet('urgSeen'))||0,fs=(await kvGet('famSeen'))||0;out.urg=FD.feed.filter(x=>!x.mine&&isUrg(x)&&x.created>us);out.msgs=FD.feed.filter(x=>!x.mine&&x.created>fs).length;
  out.rem=(FD.rem||[]).filter(r=>!r.done_at&&zparts(famTz(),r.at).day===zparts(famTz()).day).sort((a,b)=>a.at-b.at)}
 out.dem=(await all('demarches')).filter(x=>!x.done);try{out.fetes=upcoming(1)}catch(e){}return out}
async function journeeBan(){if(!S.tiles.journee)return;const el=document.getElementById('hx');if(!el)return;const j=await journeeData();const n=j.urg.length+j.rem.length+j.todo.length;const seen=(await kvGet('jSeen'))===dayKey();
 if(!n&&seen)return;el.insertAdjacentHTML('afterbegin',`<button class="instb soft jban${j.urg.length?' urg':''}" data-go="journee">${svg('soleil')}<span><b>${esc(face('journee').name)}${n?' · '+n+' '+esc(trS(n>1?'choses':'chose')):''}</b><small>${j.urg.length?'🚨 '+esc(trS('Un message urgent')):esc(trS('Touchez pour voir votre journée'))}</small></span></button>`)}
const fmtDue=d=>{if(!d)return'';const t=dayKey(),tm=dayKey(Date.now()+864e5);if(d<t)return trS('En retard');if(d===t)return trS("Aujourd'hui");if(d===tm)return trS('Demain');const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'short'})};
VIEWS.journee=async()=>{kvSet('jSeen',dayKey());const j=await journeeData(),t=dayKey(),later=todos().filter(x=>!x.done&&x.due&&x.due>t).sort((a,b)=>a.due<b.due?-1:1);
 const sec=(ic,title,body)=>`<div class="panel glass jsec"><h2><span>${ic}</span>${esc(trS(title))}</h2>${body}</div>`;
 const tdRow=x=>`<div class="jtodo${x.done?' done':''}"><button class="jchk" data-td="${x.id}" aria-label="Fait">${x.done?'✓':''}</button><span>${esc(x.t)}${x.due?` <small class="${x.due<t?'late':''}">${esc(fmtDue(x.due))}</small>`:''}</span><button class="cbtn" data-tdx="${x.id}" aria-label="Supprimer">${svg('trash')}</button></div>`;
 app.innerHTML=`${bar(face('journee').name)}<p class="jdate">${esc(cap(today()))}</p>
 <button class="btn" id="jsay">${svg('play')}Écouter ma journée</button>
 ${j.urg.length?sec('🚨','Urgent',j.urg.map(p=>`<button class="jline urg" data-go="discussion"><b>${esc(p.author||'')}</b> ${esc(p.text||trS('Message'))}</button>`).join('')):''}
 ${j.rem.length?sec('⏰','Rappels de la famille',j.rem.map(r=>`<div class="jline"><b>${esc(fmtHM(r.at))}</b> ${esc(r.title)}</div>`).join('')):''}
 ${sec('✅','À faire',`${j.todo.map(tdRow).join('')||`<p class="hint">Rien d'urgent à faire aujourd'hui.</p>`}
  <div class="jadd"><input id="tdt" placeholder="Ajouter : appeler la CAF, payer la facture…"><select id="tdd" aria-label="Pour quand ?"><option value="0">Aujourd'hui</option><option value="1">Demain</option><option value="7">Dans une semaine</option><option value="">Sans date</option></select><button class="btn" id="tda">${svg('plus')}Ajouter</button></div>
  ${later.length?`<details class="jlater"><summary>${esc(trS('Plus tard'))} (${later.length})</summary>${later.map(tdRow).join('')}</details>`:''}`)}
 ${F?sec('💬','À répondre',`<button class="jline" data-go="discussion">${j.msgs?`<b>${j.msgs}</b> ${esc(trS(j.msgs>1?'nouveaux messages de la famille':'nouveau message de la famille'))}`:esc(trS('Pas de nouveau message'))}</button>`):''}
 ${j.dem.length?sec('📄','Démarches en cours',j.dem.map(x=>`<button class="jline" data-go="demarche" data-p="${x.id}">${esc(x.title)}</button>`).join('')):''}
 ${j.fetes.length?sec('🎉',"Aujourd'hui",j.fetes.map(e=>`<div class="jline">${esc(e.n)}</div>`).join('')):''}
 ${sec('✉️','Le courrier',`<p class="hint">Une lettre reçue ? Prenez-la en photo : l'appli la lit à voix haute, repère les dates et ce qui semble important.</p><button class="btn" id="jmail">${svg('cam')}Lire un courrier</button>`)}`;
 lq('tda').onclick=()=>{const v=lq('tdt').value.trim();if(!v)return;const o=lq('tdd').value;todos().push({id:uid(),t:v,due:o===''?'':dayKey(Date.now()+(+o)*864e5),done:0});save();render()};
 app.querySelectorAll('[data-td]').forEach(b=>b.onclick=()=>{const x=todos().find(z=>z.id===b.dataset.td);if(!x)return;x.done=x.done?0:Date.now();save();if(x.done)toast(trS('Bravo !'));render()});
 app.querySelectorAll('[data-tdx]').forEach(b=>b.onclick=()=>{S.todo=todos().filter(z=>z.id!==b.dataset.tdx);save();render()});
 lq('jmail').onclick=courrier;
 lq('jsay').onclick=()=>{const p=[`${trS('Bonjour')}${S.name?' '+S.name:''}. ${trS("Nous sommes le")} ${today()}.`];
  if(j.urg.length)p.push(`${trS('Attention, message urgent de')} ${j.urg[0].author||''} : ${j.urg[0].text||''}.`);
  j.rem.forEach(r=>p.push(`${trS('Rappel à')} ${fmtHM(r.at)} : ${r.title}.`));
  if(j.todo.length)p.push(`${trS('À faire')} : ${j.todo.map(x=>x.t).join(', ')}.`);else p.push(trS("Rien d'urgent à faire aujourd'hui."));
  if(j.msgs)p.push(`${j.msgs} ${trS(j.msgs>1?'nouveaux messages de la famille':'nouveau message de la famille')}.`);
  if(j.dem.length)p.push(`${trS('Démarches en cours')} : ${j.dem.map(x=>x.title).join(', ')}.`);
  j.fetes.forEach(e=>p.push(e.n+'.'));txSay(p.join(' '),txMe())}};
// Courrier papier : lecture du texte sur le téléphone (Tesseract, rien n'est envoyé)
let OCRW=null,OCRL='';
async function ocrWorker(){const l={fr:'fra',en:'eng',es:'spa',pt:'por'}[txMe()]||'fra',langs=l==='eng'?'eng':l+'+eng';if(OCRW&&OCRL===langs)return OCRW;if(OCRW){await OCRW.terminate();OCRW=null}
 await new Promise((res,rej)=>{if(window.Tesseract)return res();const sc=document.createElement('script');sc.src='lib/ocr/tesseract.min.js';sc.onload=res;sc.onerror=rej;document.head.append(sc)});
 const base=new URL('lib/ocr/',location.href).href;OCRW=await Tesseract.createWorker(langs,1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',workerBlobURL:false});OCRL=langs;return OCRW}
const MOIS_N={janvier:1,fevrier:2,mars:3,avril:4,mai:5,juin:6,juillet:7,aout:8,septembre:9,octobre:10,novembre:11,decembre:12,january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,enero:1,febrero:2,marzo:3,abril:4,mayo:5,junio:6,julio:7,agosto:8,septiembre:9,octubre:10,noviembre:11,diciembre:12,janeiro:1,fevereiro:2,marco:3,maio:5,junho:6,julho:7,setembro:9,outubro:10,novembro:11,dezembro:12};
function mailDates(text){const n=norm(text),out=[],add=(d,m,y,i)=>{y=+y||new Date().getFullYear();if(y<100)y+=2000;if(m<1||m>12||d<1||d>31)return;const k=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const ctx=n.slice(Math.max(0,i-60),i+30).replace(/\s+/g,' ').trim();if(!out.find(o=>o.k===k))out.push({k,ctx})};
 for(const m of n.matchAll(/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/g))add(+m[1],+m[2],m[3],m.index);
 for(const m of n.matchAll(/\b(1er|\d{1,2})\s+(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|january|february|march|april|may|june|july|august|september|october|november|december|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|janeiro|fevereiro|marco|maio|junho|julho|setembro|outubro|novembro|dezembro)\s*(\d{4})?/g))add(m[1]==="1er"?1:+m[1],MOIS_N[m[2]],m[3],m.index);
 const t=dayKey();return out.sort((a,b)=>(a.k<t)-(b.k<t)||(a.k<b.k?-1:1))}
const IMPORTANT=/(mise en demeure|dernier avis|derniere relance|relance|impaye|huissier|commissaire de justice|resiliation|date limite|avant le|a payer|echeance|penalite|majoration|convocation|rendez-vous|a renvoyer|a retourner|pieces justificatives|controle|redressement|final notice|overdue|deadline|payment due|vencimiento|prazo)/;
async function courrier(){const files=await readFile(document.getElementById('fileScan'));if(!files.length)return;
 const m=modal(`<h2>Lecture du courrier…</h2><p class="hint" id="ocp">La première fois, l'appli prépare son outil de lecture (quelques secondes). Tout reste sur ce téléphone.</p><div class="lgprog"><i id="ocb" style="width:5%"></i></div>`);
 let pages,text='';try{pages=await filesToPages(files);const w=await ocrWorker();for(let i=0;i<pages.length;i++){const b=document.getElementById('ocb');if(b)b.style.width=Math.round(10+80*i/pages.length)+'%';const r=await w.recognize(pages[i].blob);text+=(i?'\n\n':'')+r.data.text}}
 catch(e){m.remove();toast("La lecture n'a pas marché : essayez une photo plus nette, bien à plat");return}
 m.remove();text=text.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();if(!text){toast("Je n'ai pas trouvé de texte : reprenez la photo de plus près");return}
 const dates=mailDates(text),imp=IMPORTANT.test(norm(text)),first=(text.split('\n').find(l=>l.trim().length>3)||trS('Courrier')).slice(0,60),t=dayKey();
 modal(`<h2>${esc(trS('Le courrier'))}</h2>${imp?`<p class="jimp">⚠️ Ce courrier semble important : il parle d'une date limite, d'un paiement ou d'une relance.</p>`:''}
  <button class="btn" id="cs">${svg('play')}Lire à voix haute</button>
  ${dates.length?`<div class="label">Dates trouvées</div>${dates.slice(0,6).map((d,i)=>`<div class="jline jdt"><span><b>${esc(d.k<t?trS('Date passée'):fmtDue(d.k))}</b> <small>${esc(d.k.split('-').reverse().join('/'))}</small><br><small>… ${esc(d.ctx)} …</small></span>${d.k>=t?`<button class="btn ghost" data-dr="${i}">${svg('bell')}Me le rappeler</button>`:''}</div>`).join('')}`:''}
  <details class="jtext"><summary>${esc(trS('Voir le texte lu'))}</summary><pre translate="no">${esc(text)}</pre></details>
  <div class="row"><button class="btn ghost" id="ck">${svg('folder')}Ranger dans Mes papiers</button><button class="btn ghost" id="cd">${svg('sign')}En faire une démarche</button></div><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=()=>{speechSynthesis&&speechSynthesis.cancel();close()};el.querySelector('#cs').onclick=()=>txSay(text.slice(0,4000),txMe());
  el.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>{const d=dates[+b.dataset.dr];todos().push({id:uid(),t:(imp?'⚠️ ':'')+trS('Courrier')+' : '+first,due:d.k<=t?t:dayKey(Date.parse(d.k+'T12:00:00')-864e5),done:0});save();b.disabled=true;b.textContent=trS('Ajouté à « À faire » (la veille)')});
  el.querySelector('#ck').onclick=async()=>{const im=await loadImg(pages[0].blob);const thumb=fit(im,240).toDataURL('image/jpeg',.7);URL.revokeObjectURL(im.src);await put('docs',{id:uid(),folder:'divers',name:first,date:Date.now(),pages:pages.map(p=>({blob:p.blob,w:p.w,h:p.h})),thumb});toast('Rangé dans Mes papiers › Divers')};
  el.querySelector('#cd').onclick=async()=>{const d={id:uid(),title:first,date:Date.now(),pages,items:[],att:[],done:false};await demThumb(d);await put('demarches',d);close();go('demarche',d.id)}})}

/* ---------- Démarches sans stress : Mes infos, Mes pièces (coffre), assistant pas à pas ---------- */
const PROF=[['civ','Civilité (Madame, Monsieur)'],['nom','Nom'],['nomnaiss','Nom de naissance'],['prenom','Prénom'],['naiss','Date de naissance'],['lieunaiss','Lieu de naissance'],['adresse','Adresse (numéro et rue)'],['cp','Code postal'],['ville','Ville'],['pays','Pays'],['tel','Téléphone'],['email','Adresse e-mail'],['iban','IBAN'],['bic','BIC'],['banque','Banque']];
const MAILBOX=[['app',"L'appli mail du téléphone (Mail Orange, Gmail, Outlook…)",''],['orange','Le site Orange (mail.orange.fr)','https://mail.orange.fr'],['sfr','Le site SFR Mail','https://webmail.sfr.fr'],['free','Le site Free (zimbra.free.fr)','https://zimbra.free.fr'],['laposte','Le site La Poste (laposte.net)','https://www.laposte.net/accueil'],['gmail','Le site Gmail','https://mail.google.com'],['outlook','Le site Outlook / Hotmail','https://outlook.live.com/mail/'],['yahoo','Le site Yahoo Mail','https://mail.yahoo.com']];
let PRO=null;const prof=async()=>PRO||(PRO=(await kvGet('profil'))||{});
// reconnaître une case d'après son nom
function fieldKey(label){const l=' '+norm(label).replace(/[^a-z0-9]+/g,' ')+' ';
 if(/ signature| signe /.test(l))return'sig';if(/ paraphe| initiales /.test(l))return'par';
 if(/ nom de naissance| nom de jeune fille| maiden /.test(l))return'nomnaiss';if(/ prenom| first name/.test(l))return'prenom';
 if(/ date de naissance| ne le | nee le | birth date| date of birth| fecha de nacimiento| data de nascimento/.test(l))return'naiss';
 if(/ lieu de naissance| ne a | nee a | place of birth| lugar de nacimiento/.test(l))return'lieunaiss';
 if(/ code postal| cp | postcode| zip /.test(l))return'cp';if(/ fait a | lieu /.test(l))return'faita';
 if(/ ville| commune| localite| city| ciudad| cidade/.test(l))return'ville';if(/ pays| country| pais /.test(l))return'pays';
 if(/ adresse| rue | voie | domicile| address| direccion| morada/.test(l)&&!/ mail| electronique/.test(l))return'adresse';
 if(/ e ?mail| courriel| adresse electronique/.test(l))return'email';if(/ telephone| portable| mobile| tel | phone/.test(l))return'tel';
 if(/ iban /.test(l))return'iban';if(/ bic | swift /.test(l))return'bic';if(/ banque| etablissement bancaire| bank /.test(l))return'banque';
 if(/ civilite| title /.test(l))return'civ';if(/ fait le | date /.test(l))return'date';
 if(/ nom | nom d usage| nom de famille| surname| last name| apellido| apelido/.test(l))return'nom';return''}
async function demAutoFill(d){const P=await prof(),today=new Date().toLocaleDateString(LOC(),{day:'2-digit',month:'2-digit',year:'numeric'});let n=0,sig=[];
 d.pages.forEach((p,i)=>p.fields.forEach(f=>{if(f.v||f.t!=='tx')return;const k=fieldKey(f.label+' '+f.n);if(!k)return;
  if(k==='sig'||k==='par'){f.auto=k;sig.push({p:i,x:f.x+f.w/2,y:f.y+f.h/2,t:k,w:f.w});return}
  const v=k==='date'?today:k==='faita'?(P.ville||''):(P[k]||'');if(v){f.v=v;n++}}));return{n,sig}}
const PIECES=[['identite',"Pièce d'identité",'🪪','Recto et verso, ou la page photo du passeport'],['rib','RIB','🏦','Le relevé d\'identité bancaire'],['domicile','Justificatif de domicile','🏠','Facture de moins de 3 mois'],['impots',"Avis d'imposition",'🧾','Le dernier avis reçu'],['vitale','Carte Vitale','💳','Recto']];
let COFFRE_OK=0;
const wB64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const wUb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function bioOk(){try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}}
async function bioSetup(){try{const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Cap Proches'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'coffre',displayName:S.name||'Cap Proches'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});await kvSet('bio',wB64(c.rawId));toast(trS('Coffre protégé par votre empreinte ou votre visage'));return true}catch(e){toast(trS("L'empreinte n'a pas pu être enregistrée : le code reste possible"));return false}}
function codePad(title){return new Promise(res=>{let code='';modal(`<h2>${esc(title)}</h2><p>Tapez le code à 4 chiffres de l'appli.</p><div class="dots">${'<i></i>'.repeat(4)}</div><div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-k="${k}">${k}</button>`).join('')}</div><button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{const dots=[...el.querySelectorAll('.dots i')];const show=()=>dots.forEach((d,i)=>d.classList.toggle('on',i<code.length));el.querySelector('#cx').onclick=()=>{close();res(false)};
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='⌫')code=code.slice(0,-1);else if(code.length<4)code+=k;show();if(code.length===4){if(code===S.code){close();res(true)}else{toast('Ce n\'est pas le bon code');code='';setTimeout(show,250)}}})})})}
async function coffreOpen(){if(Date.now()-COFFRE_OK<5*60e3)return true;const id=await kvGet('bio');
 if(id){try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:wUb64(id)}],userVerification:'required',timeout:60000}});COFFRE_OK=Date.now();return true}catch(e){}}
 if(await codePad(trS('Ouvrir mes pièces'))){COFFRE_OK=Date.now();return true}return false}
const pieces=async()=>(await kvGet('pieces'))||{};
async function pieceTake(type){const T=PIECES.find(p=>p[0]===type);const r=await pickPages((T?T[1]:trS('Pièce'))+' : '+trS(T?T[3]:'photo ou fichier'));if(!r||!r.pages.length)return null;
 if(type==='identite'&&!/pdf/i.test(r.name)&&await ask(trS('Le verso aussi ?'),trS('Pour une carte, prenez aussi l\'arrière.'),trS('Oui, le verso'))){const v=await pickPages(trS('Le verso'));if(v&&v.pages.length)r.pages.push(...v.pages)}
 const P=await pieces();P[type]={name:T?T[1]:r.name,pages:r.pages.map(p=>({blob:p.blob,w:p.w,h:p.h})),date:Date.now()};await kvSet('pieces',P);return P[type]}
const pieceOld=x=>x&&Date.now()-x.date>90*864e5;
VIEWS.mesinfos=async()=>{const P=await prof();
 app.innerHTML=`${bar('Mes infos','demarches')}<p class="hint">Remplies une seule fois, elles s'écrivent toutes seules dans les formulaires. Elles restent sur ce téléphone.</p>
 <div class="panel glass" style="padding:14px 16px">${PROF.map(([k,l])=>`<label class="field">${esc(trS(l))}<input data-pk="${k}" value="${esc(P[k]||'')}"${k==='email'?' inputmode="email" data-nomic':k==='tel'||k==='cp'?' inputmode="tel"':k==='iban'||k==='bic'?' data-nomic autocapitalize="characters"':''}></label>`).join('')}</div><div class="panel glass" style="padding:14px 16px;margin-top:10px"><label class="field">Ma boîte mail<select id="pmb">${MAILBOX.map(m=>`<option value="${m[0]}"${(P.mbox||'app')===m[0]?' selected':''}>${esc(trS(m[1]))}</option>`).join('')}</select></label><label class="field">Le nom de l'appli mail (si vous le savez)<input id="pma" value="${esc(P.mapp||'')}" placeholder="Ex. : Mail Orange, Gmail, Outlook, SFR Mail…"></label></div><button class="btn" id="pok">${svg('check')}Enregistrer</button>`;
 lq('pok').onclick=async()=>{app.querySelectorAll('[data-pk]').forEach(i=>P[i.dataset.pk]=i.value.trim());P.mbox=lq('pmb').value;P.mapp=lq('pma').value.trim();PRO=P;await kvSet('profil',P);toast(trS('Enregistré sur ce téléphone'));go('demarches')}};
VIEWS.pieces=async()=>{if(!await coffreOpen()){go('demarches');return}const P=await pieces(),bio=await kvGet('bio');
 app.innerHTML=`${bar('Mes pièces','demarches')}<p class="hint">Rangées une fois, elles sont jointes toutes seules à vos démarches. Elles restent sur ce téléphone, protégées ${bio?'par votre empreinte ou votre visage':'par le code de l\'appli'}.</p>
 <div class="stackv">${PIECES.map(([k,n,e,h])=>{const x=P[k];return `<div class="panel glass pcard"><span class="pe">${e}</span><span><b>${esc(trS(n))}</b><small>${x?(pieceOld(x)&&k==='domicile'?'⚠️ '+esc(trS('Plus de 3 mois : à renouveler')):'✓ '+esc(trS('Prête'))+' · '+new Date(x.date).toLocaleDateString(LOC())):esc(trS(h))}</small></span><div class="pbtns">${x?`<button class="cbtn" data-pv="${k}" aria-label="Voir">${svg('eye')}</button>`:''}<button class="btn ${x?'ghost':''}" data-pt="${k}">${x?esc(trS('Changer')):svg('cam')+esc(trS('Ajouter'))}</button></div></div>`}).join('')}</div>
 ${!bio&&await bioOk()?`<button class="btn ghost" id="pbio">🔐 ${esc(trS('Protéger avec mon empreinte ou mon visage'))}</button>`:''}`;
 app.querySelectorAll('[data-pt]').forEach(b=>b.onclick=async()=>{if(await pieceTake(b.dataset.pt))render()});
 app.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{const x=P[b.dataset.pv];const us=x.pages.map(p=>URL.createObjectURL(p.blob));modal(`<h2>${esc(x.name)}</h2><div class="pages">${us.map(u=>`<div class="page"><img src="${u}" alt="" style="height:240px"></div>`).join('')}</div><button class="btn ghost danger" id="rm">${svg('trash')}${esc(trS('Retirer de Mes pièces'))}</button><button class="btn" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=()=>{us.forEach(URL.revokeObjectURL);close()};el.querySelector('#rm').onclick=async()=>{const Q=await pieces();delete Q[b.dataset.pv];await kvSet('pieces',Q);close();render()}})});
 if(lq('pbio'))lq('pbio').onclick=async()=>{if(await bioSetup())render()}};
// Assistant : une question par écran, lue à voix haute
let ASAID='';const ASTEPS=['doc','pieces','infos','signer','verifier','envoyer'];
VIEWS.assist=async()=>{const d=await demGet(param);if(!d){go('demarches');return}d.step=d.step||0;const st=ASTEPS[d.step];const sv=async()=>{d.date=Date.now();await put('demarches',d)};
 const next=async()=>{d.step=Math.min(ASTEPS.length-1,d.step+1);await sv();render()},prev=async()=>{d.step=Math.max(0,d.step-1);await sv();render()};
 const head=(t,say)=>`${bar(d.title,'demarche')}<div class="asteps">${ASTEPS.map((_,i)=>`<i class="${i<d.step?'ok':i===d.step?'on':''}"></i>`).join('')}</div><p class="hint">${esc(trS('Étape'))} ${d.step+1} / ${ASTEPS.length}</p><h1 class="atitle">${esc(trS(t))}</h1><p class="asay">${esc(trS(say))}</p>`;
 const say=t=>{const k=d.id+':'+d.step;if(ASAID===k)return;ASAID=k;setTimeout(()=>txSay(trS(t),txMe()),250)};const foot=(nextLbl,ok=true)=>`<div class="afoot">${d.step?`<button class="btn ghost" id="apv">‹ ${esc(trS('Retour'))}</button>`:''}<button class="btn" id="anx"${ok?'':' disabled'}>${esc(trS(nextLbl))} ›</button></div>`;
 const wire=()=>{const a=lq('apv'),b=lq('anx');if(a)a.onclick=prev;if(b&&!b.onclick)b.onclick=next;const bk=app.querySelector('.bar [data-go]');if(bk)bk.dataset.p=d.id};
 if(st==='doc'){const t='Le document à remplir',s=d.pages.length?'Le document est prêt. On passe à la suite.':'Où est le document ? Dans un mail, dans les téléchargements, ou sur papier ?';
  app.innerHTML=head(t,s)+(d.pages.length?`<div class="athumb">${d.thumb?`<img src="${d.thumb}" alt="">`:''}<span>${d.pages.length} page(s)</span></div><button class="btn ghost" id="adch">${esc(trS('Changer de document'))}</button>`:
   `<div class="abig"><button class="btn" data-src="f">📄<span>${esc(trS('Le fichier reçu par mail'))}<small>${esc(trS('Il est dans les téléchargements'))}</small></span></button><button class="btn" data-src="c">📷<span>${esc(trS('Le papier'))}<small>${esc(trS('Je le prends en photo'))}</small></span></button><button class="btn ghost" data-src="p">🗂<span>${esc(trS('Dans Mes papiers'))}</span></button></div>`)+foot('Suivant',!!d.pages.length);say(s);wire();
  const setDoc=async r=>{if(!r||!r.pages.length)return;d.pages=r.pages;d.items=[];await demThumb(d);const n=r.pages.reduce((n,p)=>n+p.fields.length,0);await sv();toast(n?n+' '+trS('cases à remplir trouvées'):trS('Document ajouté'));render()};
  app.querySelectorAll('[data-src]').forEach(b=>b.onclick=async()=>{const k=b.dataset.src;if(k==='f'){const f=await readFile(document.getElementById('fileDoc'));if(f.length){toast(trS('Ouverture du document…'));setDoc({pages:await filesToPages(f)})}}else if(k==='c'){const f=await readFile(document.getElementById('fileScan'));if(f.length)setDoc({pages:await filesToPages(f)})}else setDoc(await pickPagesFrom('p'))});
  if(lq('adch'))lq('adch').onclick=async()=>{d.pages=[];await sv();render()};return}
 if(st==='pieces'){const P=await pieces(),want=d.want||[];const t='Les pièces à joindre',s='Quelles pièces sont demandées ? Touchez-les. Celles qui sont déjà rangées se joignent toutes seules.';
  app.innerHTML=head(t,s)+`<div class="stackv">${PIECES.map(([k,n,e])=>{const on=want.includes(k),x=P[k];return `<button class="panel glass pchip${on?' on':''}" data-w="${k}"><span class="pe">${e}</span><span><b>${esc(trS(n))}</b><small>${on?(x?'✓ '+esc(trS('Jointe'))+(pieceOld(x)&&k==='domicile'?' · ⚠️ '+esc(trS('plus de 3 mois')):''):'📷 '+esc(trS('À prendre en photo maintenant'))):x?esc(trS('Rangée dans Mes pièces')):''}</small></span><span class="pck">${on?'✓':''}</span></button>`}).join('')}</div>
   ${d.att.filter(a=>!a.k).map(a=>`<div class="demat"><span>📎 ${esc(a.name)}</span></div>`).join('')}<button class="btn ghost" id="aoth">${svg('plus')}${esc(trS('Une autre pièce'))}</button>`+foot('Suivant');say(s);wire();
  app.querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{const k=b.dataset.w;d.want=d.want||[];if(d.want.includes(k)){d.want=d.want.filter(x=>x!==k);d.att=d.att.filter(a=>a.k!==k);await sv();render();return}
   if(!await coffreOpen())return;let x=(await pieces())[k];if(!x)x=await pieceTake(k);if(!x)return;d.want.push(k);d.att=d.att.filter(a=>a.k!==k);d.att.push({k,name:trS(PIECES.find(p=>p[0]===k)[1]),pages:x.pages});await sv();render()});
  lq('aoth').onclick=async()=>{const r=await pickPages(trS('Ajouter une pièce'));if(r&&r.pages.length){d.att.push({name:r.name,pages:r.pages.map(p=>({blob:p.blob,w:p.w,h:p.h}))});await sv();render()}};return}
 if(st==='infos'){const P=await prof(),has=Object.values(P).some(Boolean);const r=await demAutoFill(d);if(r.n)await sv();
  const tx=d.pages.flatMap((p,i)=>p.fields.filter(f=>f.t==='tx'&&!f.auto)),filled=tx.filter(f=>f.v),empty=tx.filter(f=>!f.v);
  const t='Vos informations',s=!tx.length?'Ce document n\'a pas de cases à remplir automatiquement. Vous pourrez écrire dessus au doigt ou à la voix.':(filled.length?`J'ai rempli ${filled.length} case${filled.length>1?'s':''} pour vous.`:'')+(empty.length?` Il reste ${empty.length} case${empty.length>1?'s':''}.`:' Tout est rempli.');
  app.innerHTML=head(t,s)+(!has?`<div class="jimp">${esc(trS('Remplissez « Mes infos » une fois : les prochains formulaires se rempliront tout seuls.'))}</div><button class="btn ghost" data-go="mesinfos">${svg('pen')}${esc(trS('Mes infos'))}</button>`:'')+
   (filled.length?`<div class="panel glass afill">${filled.map(f=>`<div><small>${esc(f.label||'')}</small><b>${esc(f.v)}</b></div>`).join('')}</div>`:'')+
   (empty.length?`<button class="btn" id="avoice">${svg('mic')}${esc(trS('Remplir les cases restantes à la voix'))}</button>`:'')+`<button class="btn ghost" data-go="remplir" data-p="${d.id}">${svg('pen')}${esc(trS('Voir ou corriger sur le document'))}</button>`+foot('Suivant');say(s);wire();
  if(lq('avoice'))lq('avoice').onclick=()=>demGuide(d,sv);return}
 if(st==='signer'){const sigOk=!!await kvGet('sig'),r=await demAutoFill(d),hints=d.pages.flatMap((p,i)=>(p.hints||[]).map(h=>({...h,p:i})));
  const t='Signer',s=sigOk?'Touchez « Signer le document » : la signature, la date et les paraphes se mettent au bon endroit.':'D\'abord, faites votre signature avec le doigt. Elle sera gardée pour les prochaines fois.';
  const has=d.items.some(x=>x.t==='sig');
  app.innerHTML=head(t,s)+(has?`<div class="jline">✅ ${esc(trS('Document signé'))}</div>`:'')+`<button class="btn abtn" id="asig">${svg('sign')}${esc(trS(has?'Signer à nouveau':'Signer le document'))}</button>
   <label class="acheck"><input type="checkbox" id="apar"${d.pages.length>1?' checked':''}> ${esc(trS('Parapher chaque page'))}</label><button class="btn ghost" id="ahere">${esc(trS('Choisir moi-même l\'endroit'))}</button>`+foot('Suivant',has);say(s);wire();
  lq('asig').onclick=async()=>{if(!await kvGet('sig')&&!await sigPad('sig'))return;if(lq('apar').checked&&!await kvGet('par')&&!await sigPad('par'))return;
   d.items=d.items.filter(x=>!x.autos);const P=await prof(),today=new Date().toLocaleDateString(LOC(),{day:'2-digit',month:'2-digit',year:'numeric'});let placed=r.sig.filter(x=>x.t==='sig').length;
   r.sig.forEach(x=>d.items.push({p:x.p,x:x.x,y:x.y,t:x.t,s:x.t==='sig'?Math.min(.3,Math.max(.15,x.w)):.08,autos:1}));
   const hs=hints.filter(h=>h.k==='sig'),last=hs[hs.length-1];if(!placed&&last){d.items.push({p:last.p,x:Math.min(.8,last.x+.14),y:Math.min(.95,last.y+.04),t:'sig',s:.26,autos:1});placed=1}
   for(const h of hints){if(h.k==='faita'&&P.ville)d.items.push({p:h.p,x:h.x+h.w+.01,y:h.y,t:'txt',v:P.ville,s:.02,autos:1});if(h.k==='le')d.items.push({p:h.p,x:h.x+h.w+.01,y:h.y,t:'txt',v:today,s:.02,autos:1})}
   if(lq('apar').checked)d.pages.forEach((_,i)=>d.items.push({p:i,x:.88,y:.95,t:'par',s:.08,autos:1,auto:1}));
   await sv();if(!placed){toast(trS('Touchez l\'endroit où signer'));DEMT='sig';DEMP=d.pages.length-1;go('remplir',d.id);return}toast(trS('Signé !'));render()};
  lq('ahere').onclick=async()=>{if(!await kvGet('sig')&&!await sigPad('sig'))return;DEMT='sig';DEMP=d.pages.length-1;go('remplir',d.id)};return}
 if(st==='verifier'){const t='Vérifier',s='Regardez chaque page. Si tout est bon, on envoie.';app.innerHTML=head(t,s)+`<div class="averif" id="avf"><p class="hint">…</p></div><button class="btn ghost" data-go="remplir" data-p="${d.id}">${svg('pen')}${esc(trS('Corriger quelque chose'))}</button>`+foot('Tout est bon');say(s);wire();
  const box=lq('avf');let h='';for(let i=0;i<d.pages.length;i++){const c=await demDraw(d,i);h+=`<img src="${c.toDataURL('image/jpeg',.7)}" alt="Page ${i+1}">`}d.att.forEach(a=>{h+=`<p class="hint">📎 ${esc(a.name)} (${a.pages.length} p.)</p>`});if(box)box.innerHTML=h;return}
 if(st==='envoyer'){const P=await prof();const pcs=d.att.map(a=>a.name).join(', ');d.msg=d.msg||`${trS('Bonjour')},\n\n${trS('Veuillez trouver ci-joint mon dossier')} « ${d.title} »${pcs?`, ${trS('avec')} : ${pcs}`:''}.\n\n${trS('Cordialement')},\n${[P.prenom,P.nom].filter(Boolean).join(' ')||S.name||''}${P.tel?'\n'+P.tel:''}`;
  const mb=MAILBOX.find(m=>m[0]===(P.mbox||'app'))||MAILBOX[0],web=!!mb[2],mname=P.mapp||(web?mb[1].replace(/^Le site /,''):trS('votre messagerie'));const t='Envoyer',s=web?`Écrivez ou dites l'adresse e-mail de la personne. Ensuite, touchez « Envoyer par e-mail » : le PDF est enregistré et ${mname} s'ouvre. Je vous guide.`:`Écrivez ou dites l'adresse e-mail de la personne. Ensuite, touchez « Envoyer par e-mail » et choisissez ${mname} dans la liste.`;
  app.innerHTML=head(t,s)+`<label class="field">${esc(trS('À qui ? (adresse e-mail)'))}<input id="ato" inputmode="email" value="${esc(d.to||'')}" placeholder="prenom.nom@assurance.fr"></label><label class="field">${esc(trS('Format du fichier joint'))}<select id="afmt"><option value="pdf"${(d.fmt||'pdf')==='pdf'?' selected':''}>PDF (${esc(trS('un seul fichier'))})</option><option value="jpg"${d.fmt==='jpg'?' selected':''}>${esc(trS('Images JPEG'))}</option></select></label><label class="field">${esc(trS('Le message'))}<textarea id="amsg" rows="6">${esc(d.msg)}</textarea></label>
   <button class="btn abtn" id="asend">${svg('send')}${esc(trS('Envoyer par e-mail'))}</button><button class="btn ghost" id="adl">${svg('share')}${esc(trS('Seulement enregistrer le PDF'))}</button>${d.done?`<div class="jline">✅ ${esc(trS('Envoyée'))}</div>`:''}<button class="btn ghost" id="adone">${esc(trS(d.done?'Terminé':'C\'est envoyé, c\'est fini !'))}</button>
   <p class="hint">${esc(trS('L\'adresse est copiée : dans votre messagerie, touchez « À » et collez-la.'))} <a href="#" data-go="mesinfos">${esc(trS('Changer de boîte mail'))}</a></p>`+`<div class="afoot"><button class="btn ghost" id="apv">‹ ${esc(trS('Retour'))}</button></div>`;say(s);wire();
  const keep=async()=>{d.to=lq('ato').value.trim();d.msg=lq('amsg').value;await sv()};lq('ato').onchange=keep;lq('amsg').onchange=keep;
  const pdfFile=async()=>{const fs=await exportFiles(d.title,await demPageImgs(d),d.fmt||'pdf');return fs.length===1?fs[0]:fs};
  const fm=lq('afmt');if(fm)fm.onchange=async()=>{d.fmt=fm.value;await sv()};
  lq('asend').onclick=async()=>{await keep();toast(trS('Préparation…'));const pf=await pdfFile(),fl=Array.isArray(pf)?pf:[pf],f=fl[0];if(d.to){try{await navigator.clipboard.writeText(d.to)}catch(e){}}
   if(web){for(const x of fl)await shareFile(x);try{await navigator.clipboard.writeText(d.msg)}catch(e){}modal(`<h2>${esc(trS('Envoyer avec'))} ${esc(mname)}</h2><ol class="pwsteps"><li>${esc(trS('Le PDF est enregistré dans vos Téléchargements.'))}</li><li>${esc(trS('Ouvrez votre boîte mail et touchez « Écrire » (ou « Nouveau message »).'))}</li><li>${esc(trS('Dans « À », collez l\'adresse :'))} <b translate="no">${esc(d.to||'')}</b></li><li>${esc(trS('Objet :'))} <b translate="no">${esc(d.title)}</b></li><li>${esc(trS('Dans le message, collez le texte (il est copié).'))}</li><li>${esc(trS('Touchez le trombone 📎 et choisissez le PDF dans Téléchargements.'))}</li><li>${esc(trS('Touchez « Envoyer ».'))}</li></ol><a class="btn" href="${esc(mb[2])}" target="_blank" rel="noopener">${svg('send')}${esc(trS('Ouvrir'))} ${esc(mname)}</a><button class="btn ghost" id="cpto">${esc(trS('Recopier l\'adresse'))}</button><button class="btn ghost" id="cx">${esc(trS('Fermer'))}</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#cpto').onclick=async()=>{try{await navigator.clipboard.writeText(d.to||'');toast(trS('Adresse copiée'))}catch(e){}}});return}
   if(navigator.canShare&&navigator.canShare({files:fl})){try{await navigator.share({files:fl,title:d.title,text:d.msg});return}catch(e){if(e.name==='AbortError')return}}
   for(const x of fl)await shareFile(x);setTimeout(()=>{location.href=`mailto:${encodeURIComponent(d.to||'')}?subject=${encodeURIComponent(d.title)}&body=${encodeURIComponent(d.msg+'\n\n('+trS('PDF joint : il est dans vos téléchargements')+')')}`},1500)};
  lq('adl').onclick=()=>exportSheet(d.title,()=>demPageImgs(d));
  lq('adone').onclick=async()=>{await keep();d.done=true;await sv();const pages=await demPageImgs(d);try{const im=await loadImg(pages[0].blob);const thumb=fit(im,240).toDataURL('image/jpeg',.7);URL.revokeObjectURL(im.src);await put('docs',{id:uid(),folder:'divers',name:d.title+' ('+trS('envoyé')+')',date:Date.now(),pages,thumb})}catch(e){}toast(trS('Bravo ! Le dossier est rangé dans Mes papiers'));go('demarches')};return}};
function pickPagesFrom(){return new Promise(async res=>{const docs=(await all('docs')).sort((a,b)=>b.date-a.date);if(!docs.length){toast('Mes papiers est vide');return res(null)}
 modal(`<h2>Mes papiers</h2><div class="stackv">${docs.map(d=>`<button class="doc" data-d="${d.id}"><span class="pv" style="background-image:url('${d.thumb}')"></span><span><b>${esc(d.name)}</b><small>${d.pages.length} p.</small></span></button>`).join('')}</div><button class="btn ghost" id="cx">Annuler</button>`,(e2,c2)=>{e2.querySelector('#cx').onclick=()=>{c2();res(null)};e2.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=docs.find(x=>x.id===b.dataset.d);c2();res({name:d.name,pages:d.pages.map(p=>({blob:p.blob,w:p.w,h:p.h,fields:[]}))})})})})}
// Un PDF « partagé vers Cap Proches » depuis le mail
async function shareInbox(){if(!new URLSearchParams(location.search).has('shared')||!('caches' in window))return;try{const c=await caches.open('share-inbox');const ks=await c.keys();const files=[];for(const k of ks){const r=await c.match(k);const b=await r.blob();files.push(new File([b],decodeURIComponent(r.headers.get('x-name')||'document.pdf'),{type:b.type}));await c.delete(k)}
 history.replaceState(null,'',location.pathname+'#demarches');if(!files.length)return;toast(trS('Ouverture du document…'));const pages=await filesToPages(files);const d={id:uid(),title:files[0].name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').slice(0,60),date:Date.now(),pages,items:[],att:[],done:false,step:1};await demThumb(d);await put('demarches',d);go('assist',d.id)}catch(e){}}

/* ---------- Polices au choix (chargées seulement si on les choisit) ---------- */
const FONTS=[['auto','Selon le style',''],['lisible','Très lisible','font-family:"Atkinson Hyperlegible",sans-serif'],['ronde','Ronde et douce','font-family:Nunito,sans-serif'],['classique','Comme un livre','font-family:Lora,Georgia,serif'],['elegante','Élégante','font-family:Fraunces,Georgia,serif'],['main','Écrite à la main','font-family:Kalam,cursive']];
const FONTURL={ronde:'nunito',classique:'lora',main:'kalam'};
function loadFont(k){const ks=k==='all'?Object.keys(FONTURL):(FONTURL[k]?[k]:[]);ks.forEach(k=>{if(document.getElementById('fnt-'+k))return;const l=document.createElement('link');l.rel='stylesheet';l.id='fnt-'+k;l.href='fonts/'+FONTURL[k]+'.css';document.head.appendChild(l)})}

/* ---------- Aide à l'utilisation : le guide pas à pas et l'aide de chaque écran ---------- */
const GUIDE=[
 ['wave',"Bienvenue dans Cap Proches","Cette appli vous relie à votre famille. Tout se fait avec de gros boutons, et vous pouvez toujours parler au lieu d'écrire. Touchez « Suivant »."],
 ['mic',"Parlez à l'appli","Sur l'accueil, touchez le grand micro et dites ce que vous voulez : « Appelle mon fils », « Mets de la musique », « On cuisine ensemble ». L'appli s'en occupe."],
 ['phone',"Appeler un proche","Les visages en bas de l'accueil appellent en un seul appui. Le bouton « Appeler » montre tous vos proches, avec l'appel vidéo."],
 ['sos',"Le bouton Aide","En cas de souci, touchez « Aide » : vous pouvez appeler un proche, lui envoyer votre position, ou appeler les urgences."],
 ['folder',"Les dossiers","Les activités sont rangées par thème : Cuisine, Mémoire de famille, En famille, Photos… Touchez un dossier pour l'ouvrir, puis « Retour » pour revenir."],
 ['pen',"Le micro partout","Dans chaque case où l'on écrit, un petit micro est là. Touchez-le et parlez : le texte s'écrit tout seul."],
 ['bulle',"La famille","Les nouvelles, les photos et les messages de la famille arrivent sur l'accueil. Vous répondez par la voix, en photo ou par écrit."],
 ['aide',"Besoin d'aide ?","Sur chaque écran, le rond avec un point d'interrogation explique à quoi sert la page. Vous pouvez revoir ce guide quand vous voulez."],
 ['gear',"Les réglages","La roue dentée ouvre les réglages : taille du texte, couleurs, style, police, proches. Ils sont protégés par un code à 4 chiffres."]];
let gStep=0;
VIEWS.guide=async()=>{
 gStep=Math.max(0,Math.min(gStep,GUIDE.length-1));
 const g=GUIDE[gStep],last=gStep===GUIDE.length-1;
 app.innerHTML=`${bar("Aide à l'utilisation",'accueil')}<div class="panel guide"><div class="gic">${svg(g[0])}</div><h2>${esc(g[1])}</h2><p>${esc(g[2])}</p>
 <button class="btn ghost" id="gsay">${svg('play')}Écouter</button></div>
 <div class="gdots">${GUIDE.map((_,i)=>`<i class="${i===gStep?'on':''}"></i>`).join('')}</div>
 <div class="seg" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button id="gprev" ${gStep?'':'disabled'}>${svg('prev')}Précédent</button><button id="gnext" aria-pressed="true">${last?"C'est parti":'Suivant'}${last?'':svg('next')}</button></div>`;
 app.querySelector('#gsay').onclick=()=>say(g[1]+'. '+g[2]);
 app.querySelector('#gprev').onclick=()=>{gStep--;render()};
 app.querySelector('#gnext').onclick=async()=>{if(last){S.guideSeen=true;await save();gStep=0;go('accueil')}else{gStep++;render()}};
 app.querySelector('.bar [data-qhelp]')?.remove();
};
function guideBan(){return S.guideSeen?'':`<button class="instb soft" id="gban">${svg('aide')}<span><b>Découvrir l'appli</b><small>Un petit guide en 1 minute, à lire ou à écouter</small></span></button>`}
const AIDE={
 journee:"Votre journée en un coup d'œil : les urgences, les rappels de la famille, ce que vous avez à faire, les messages et les démarches. « Écouter ma journée » lit tout à voix haute. « Lire un courrier » : prenez une lettre en photo, l'appli la lit et repère les dates.",
 demarches:"Pour un papier à remplir : ajoutez le document (photo, fichier PDF ou un papier rangé), remplissez-le à la voix, signez, puis ajoutez les pièces demandées. « Créer le PDF » met tout dans un seul fichier à envoyer.",
 demarche:"Trois étapes : 1. le document à remplir, 2. les pièces à joindre, 3. le PDF final à envoyer ou à ranger dans Mes papiers.",
 remplir:"Les cases jaunes ont été trouvées dans le document : touchez-en une et dites la réponse. Pour le reste, choisissez un outil (Écrire, Date, Signer, Parapher, Cocher) et touchez l'endroit de la page. Un ajout se déplace en le faisant glisser.",
 assist:"L'assistant vous guide étape par étape : le document, les pièces, vos informations, la signature, la vérification, puis l'envoi. Une seule chose par écran, lue à voix haute.",
 pieces:"Vos pièces toujours prêtes : pièce d'identité, RIB, justificatif de domicile, avis d'impôt. Elles se joignent toutes seules aux démarches et restent sur ce téléphone.",
 mesinfos:"Vos informations (nom, adresse, date de naissance, IBAN…) : remplies une fois, elles s'écrivent toutes seules dans les formulaires.",
 organismes:"Vos organismes : le site, le téléphone, votre numéro. Les mots de passe restent dans le coffre du téléphone (Google ou Bitwarden), qui les remplit avec votre empreinte.",
 txcr:"Le résumé de l'échange : la date, la durée, les phrases à retenir (dates, heures, adresses, prix) et tout l'échange dans les deux langues. Gardez-le dans Mes idées, envoyez-le ou imprimez-le.",
 traduire:"Choisissez les deux langues en haut. Touchez « Je parle » et dites une phrase : l'appli la traduit et la lit à voix haute. L'autre personne touche le second bouton et répond dans sa langue. « Face à face » partage l'écran en deux, chacun de son côté.",
 appeler:"Touchez un visage pour appeler. Le bouton vert ouvre WhatsApp pour un appel vidéo. Les proches s'ajoutent dans les réglages.",
 album:"Vos photos et vidéos. Touchez une photo pour l'agrandir, puis les flèches pour passer à la suivante. « Diaporama » les fait défiler toutes seules.",
 scanner:"Prenez en photo un papier : l'appli le redresse et le rend bien lisible, puis le range dans un dossier.",
 papiers:"Vos papiers scannés, rangés par dossier. Touchez un papier pour l'ouvrir ou l'envoyer.",
 idees:"Notez une idée en parlant, en écrivant, en dessinant ou en photo. Elle se range dans un carnet.",
 recettes:"Dictez vos recettes de famille et ajoutez une photo du plat. L'appli peut les lire à voix haute.",
 musique:"Dites le nom d'une chanson ou d'un artiste, et la musique se lance.",
 memoire:"Racontez vos souvenirs : une question chaque jour, vous répondez à la voix, par écrit ou en photo.",
 discussion:"La discussion de la famille. Écrivez, ou touchez le micro pour envoyer un message vocal.",
 famille:"Les nouvelles de la famille : photos, vidéos et petits mots. Vous pouvez répondre à chacun.",
 lettres:"Les lettres et dessins des petits-enfants. Touchez une lettre pour l'ouvrir et répondre par la voix.",
 fetes:"Les fêtes et les dates importantes qui arrivent, et les anniversaires de la famille.",
 groupe:"Ce dossier regroupe plusieurs activités. Touchez-en une pour l'ouvrir.",
 boutique:"Choisissez les activités affichées sur l'accueil, leur ordre et leur nom.",
 reglages:"Réglez la taille du texte, les couleurs, le style, la police et les proches. Pensez à « Enregistrer » en bas."};
function screenHelp(){const v=app.dataset.view||'';const t=AIDE[v]||"Touchez les gros boutons pour avancer, et « Retour » pour revenir. Dans chaque case où l'on écrit, le micro permet de parler au lieu d'écrire.";
 modal(`<h2>À quoi sert cette page ?</h2><p style="font-size:1.1rem;line-height:1.5">${esc(t)}</p><button class="btn" id="hs">${svg('play')}Écouter</button><button class="btn ghost" id="hg">${svg('aide')}Le guide complet</button><button class="btn ghost" id="hx2">Fermer</button>`,(el,close)=>{el.querySelector('#hs').onclick=()=>say(t);el.querySelector('#hg').onclick=()=>{close();(gStep=0,go('guide'))};el.querySelector('#hx2').onclick=close})}
document.addEventListener('click',e=>{if(e.target.closest('[data-qhelp]')){e.preventDefault();screenHelp()}else if(e.target.closest('#gban'))(gStep=0,go('guide'))});

const instBtn=()=>isApp()?'':`<button class="instb${instEvt?' ready':''}" id="inst">${svg('plus')}<span><b>Installer l'appli</b><small>Une icône Cap Proches sur l'écran du téléphone</small></span></button>`;
function instWire(){const b=document.getElementById('inst');if(b)b.onclick=()=>installApp()}
async function installApp(force){
 if(!force&&instEvt){instEvt.prompt();const r=await instEvt.userChoice.catch(()=>({}));if(r.outcome==='accepted')instEvt=null;return}
 const ua=navigator.userAgent,url=location.origin+location.pathname;
 if(force==='android'||(!force&&/Android/i.test(ua)))return apkSheet();
 if(force==='ios'||(!force&&isIOS))return iosSheet(force==='ios'?true:/Safari/i.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Line\//i.test(ua));
 if(force==='pc')return pcSheet();
 const ios=isIOS,and=/Android/i.test(ua),inApp=/FBAN|FBAV|Instagram|WhatsApp|Messenger|; wv\)|Line\//i.test(ua),
  chrome=/Chrome\//.test(ua)&&!/EdgA|OPR|SamsungBrowser|MiuiBrowser|XiaoMi|HeyTap|UCBrowser|YaBrowser|Firefox/i.test(ua)&&!inApp,
  samsung=/SamsungBrowser/i.test(ua),firefox=/Firefox/i.test(ua),safari=ios&&/Safari/i.test(ua)&&!/CriOS|FxiOS|EdgiOS/i.test(ua)&&!inApp;
 const step=(n,t,pic)=>`<div class="istep"><span class="inum">${n}</span><div><p>${t}</p>${pic||''}</div></div>`;
 const dots='<span class="ipic"><span class="ibar">cap-proches <span class="ihl">⋮</span></span></span>';
 const menu=t=>`<span class="ipic"><span class="imenu"><i>Nouvel onglet</i><i class="ihl">${t}</i><i>Paramètres</i></span></span>`;
 let h;
 if(ios&&!safari)h=step(1,'Copiez le lien, puis ouvrez-le dans Safari (la boussole bleue).')+`<button class="btn ghost" id="cp">${svg('send')}Copier le lien</button>`;
 else if(ios)h=step(1,'Touchez le bouton Partager en bas de l\'écran (le carré avec une flèche vers le haut).','<span class="ipic"><span class="ibar ishare"><span class="ihl">⬆︎</span></span></span>')+step(2,'Descendez et touchez « Sur l\'écran d\'accueil ».',menu('Sur l\'écran d\'accueil'))+step(3,'Touchez Ajouter en haut à droite.');
 else if(and&&!chrome&&!samsung&&!firefox)h=`<p class="hint">Ce navigateur ne sait pas installer l'appli. Ouvrez-la dans Chrome : c'est le plus simple.</p><a class="btn" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent('https://play.google.com/store/apps/details?id=com.android.chrome')};end">${svg('eye')}Ouvrir dans Chrome</a>`+step(1,'Ensuite, dans Chrome, touchez à nouveau « Installer l\'appli ».');
 else if(samsung)h=step(1,'Touchez le menu ☰ en bas à droite.')+step(2,'Touchez « Ajouter page à », puis « Écran d\'accueil ».',menu('Ajouter page à'));
 else if(firefox)h=step(1,'Touchez ⋮ en haut ou en bas à droite.')+step(2,'Touchez « Installer » ou « Ajouter à l\'écran d\'accueil ».',menu('Installer'));
 else if(and)h=step(1,'Touchez les 3 petits points ⋮ en haut à droite de Chrome.',dots)+step(2,'Touchez « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ».',menu('Ajouter à l\'écran d\'accueil'))+step(3,'Touchez Installer (ou Ajouter). L\'icône arrive sur l\'écran du téléphone.');
 else h=step(1,'Sur ordinateur, cliquez sur l\'icône d\'installation à droite de la barre d\'adresse, ou ouvrez ce lien sur le téléphone.')+`<button class="btn ghost" id="cp">${svg('send')}Copier le lien</button>`;
 modal(`<h2>Installer Cap Proches</h2>${h}<p class="note">Ensuite, ouvrez toujours Cap Proches depuis son icône, comme une vraie appli.</p>${notMine()}<button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;const cp=el.querySelector('#cp');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(url);toast('Lien copié')}catch(e){toast(url)}}});
}

// « Ce n'est pas mon téléphone ? » : l'appli reconnaît seule l'appareil, mais on peut toujours choisir à la main
const notMine=()=>`<button class="linkb" data-notmine>Ce n'est pas mon téléphone ?</button>`;
document.addEventListener('click',e=>{if(!e.target.closest('[data-notmine]'))return;document.querySelectorAll('.modal').forEach(m=>m.remove());
 modal(`<h2>Quel appareil ?</h2><button class="tile wide" data-dev="ios"><span class="ic">${svg('phone')}</span><b>iPhone ou iPad</b><small>Apple</small></button><button class="tile wide" data-dev="android"><span class="ic">${svg('phone')}</span><b>Android</b><small>Samsung, Xiaomi, Redmi, Oppo, Huawei…</small></button><button class="tile wide" data-dev="pc"><span class="ic">${svg('monde')}</span><b>Ordinateur</b><small>PC ou Mac</small></button><button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelectorAll('[data-dev]').forEach(b=>b.onclick=()=>{close();installApp(b.dataset.dev)})})});
function pcSheet(){const url=location.origin+location.pathname;
 modal(`<h2>Installer Cap Proches</h2><div class="istep"><span class="inum">1</span><div><p>Dans Chrome ou Edge, cliquez sur l'icône d'installation à droite de la barre d'adresse, puis sur « Installer ».</p></div></div><div class="istep"><span class="inum">2</span><div><p>Pour un téléphone, envoyez-lui ce lien et ouvrez-le sur le téléphone.</p></div></div><button class="btn ghost" id="cp">${svg('send')}Copier le lien</button>${notMine()}<button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(url);toast('Lien copié')}catch(e){toast(url)}}})}
/* iPhone et iPad : Apple n'autorise l'installation que depuis Safari, en 3 gestes. Dessins fidèles à Safari (iOS 17 à 26). */
const IOS_SHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 9.5H7a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7.5a2 2 0 0 0-2-2h-1.5"/><path d="M12 14V3"/><path d="M8.5 6.3 12 2.8l3.5 3.5"/></svg>';
const IOS_ADD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function iosSheet(safari){const url=location.origin+location.pathname;
 if(!safari){modal(`<h2>Installer Cap Proches</h2><p class="ilead">Sur iPhone, l'installation se fait seulement avec <b>Safari</b>.</p>
  <div class="istep"><span class="inum">1</span><div><p>Touchez « Copier le lien ».</p><button class="btn" id="cp">${svg('send')}Copier le lien</button></div></div>
  <div class="istep"><span class="inum">2</span><div><p>Ouvrez Safari, l'appli avec la boussole bleue.</p><span class="isafari"><svg viewBox="0 0 40 40"><defs><linearGradient id="sfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1ec8f5"/><stop offset="1" stop-color="#1a6af0"/></linearGradient></defs><rect width="40" height="40" rx="9" fill="#fff"/><circle cx="20" cy="20" r="15" fill="url(#sfg)"/><path d="M27 13 22 22 13 27 18 18z" fill="#fff"/><path d="M27 13 22 22 18 18z" fill="#f33"/></svg>Safari</span></div></div>
  <div class="istep"><span class="inum">3</span><div><p>Touchez la barre d'adresse en bas, collez le lien et ouvrez-le. Touchez ensuite « Installer l'appli ».</p></div></div>
  ${notMine()}<button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close;el.querySelector('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(url);toast('Lien copié : ouvrez Safari')}catch(e){toast(url)}}});return}
 const m=modal(`<h2>Installer Cap Proches</h2><p class="ilead">3 gestes dans Safari, puis l'icône est sur l'écran de l'iPhone.</p>
 <div class="istep"><span class="inum">1</span><div><p>Tout en bas de l'écran, touchez le bouton <b>Partager</b>.</p>
  <span class="iosbar"><span class="iosurl">${esc(location.host)}</span><span class="iostools"><i>‹</i><i>›</i><i class="ioshl">${IOS_SHARE}</i><i>📖</i><i>⧉</i></span></span>
  <p class="isub">Vous ne le voyez pas ? Touchez <b>•••</b> à droite de l'adresse, puis <b>Partager</b>.</p></div></div>
 <div class="istep"><span class="inum">2</span><div><p>Faites glisser vers le haut et touchez <b>Sur l'écran d'accueil</b>.</p>
  <span class="iossheet"><span class="iosapps"><i></i><i></i><i></i><i></i></span><span class="ioslist"><i>Copier<em>⧉</em></i><i>Ajouter un signet<em>📖</em></i><i>Ajouter aux favoris<em>☆</em></i><i class="ioshl">Sur l'écran d'accueil<em>${IOS_ADD}</em></i></span></span>
  <p class="isub">Sur certains iPhone, touchez d'abord <b>Plus</b> pour voir cette ligne.</p></div></div>
 <div class="istep"><span class="inum">3</span><div><p>Touchez <b>Ajouter</b>, en haut à droite.</p>
  <span class="iostop"><span>Annuler</span><b>Sur l'écran d'accueil</b><span class="ioshl">Ajouter</span></span></div></div>
 <p class="isub">Vous voyez une boussole en bas à droite ? Touchez-la d'abord : la page s'ouvre dans Safari.</p>
 ${notMine()}<button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close});
 const ar=document.createElement('div');ar.className='iosarrow';ar.innerHTML=`<span>${trS('Partager est ici')}</span>${svg('next')}`;m.append(ar)}

// Android : la vraie appli (fichier APK) se télécharge et s'installe, sans Play Store
function apkSheet(){
 const a=document.createElement('a');a.href='cap-proches.apk';a.download='Cap-Proches.apk';document.body.append(a);a.click();a.remove();
 const step=(n,t)=>`<div class="istep"><span class="inum">${n}</span><div><p>${t}</p></div></div>`;
 modal(`<h2>Installer Cap Proches</h2><p class="hint">Le téléchargement de l'appli a commencé (moins de 1 Mo).</p>
 ${step(1,'Quand il est fini, touchez « Ouvrir » en bas de l\'écran, ou ouvrez le fichier Cap-Proches.apk dans Téléchargements.')}
 ${step(2,'La première fois, le téléphone demande d\'autoriser cette source : touchez « Paramètres », activez « Autoriser », puis revenez.')}
 ${step(3,'Touchez « Installer ». Si Play Protect propose « Analyser l\'appli », acceptez : l\'analyse dure quelques secondes, puis touchez « Installer » (ou « Installer quand même »).')}
 ${step('!','Xiaomi, Redmi, Poco : si le téléphone fait une « analyse de sécurité », attendez la fin puis touchez « Installer ». Si le navigateur Mi bloque, ouvrez le lien dans Chrome.')}
 ${step(4,'C\'est fini : l\'icône Cap Proches est sur l\'écran du téléphone.')}
 <a class="btn ghost" href="cap-proches.apk" download="Cap-Proches.apk">${svg('plus')}Relancer le téléchargement</a>
 <p class="note">L'appli est gratuite, faite par la famille. Elle ne demande aucun accès en plus.</p>${notMine()}<button class="btn ghost" id="cx">Fermer</button>`,(el,close)=>{el.querySelector('#cx').onclick=close});
}
VIEWS.bienvenue=async()=>{
 const code=new URLSearchParams(location.search).get('join')||'';
 app.innerHTML=`${instBtn()}<div class="welcome"><h2>Bienvenue dans Cap Proches</h2><p>À qui est ce téléphone ?</p></div>
 <button class="fban panel glass" id="rgb">${svg('monde')}<span><b>${esc(REG().n)}</b> · ${esc((UILANGS.find(l=>l[0]===(S.ui||'fr'))||UILANGS[0])[1])}<br><small>Pays et langues : toucher pour changer</small></span></button>
 <button class="tile wide" id="par"><span class="ic">${svg('heart')}</span><b>Au parent</b><small>Maman, Papa, Mamie… On règle son écran simple.</small></button>
 <button class="tile wide" id="pro"><span class="ic">${svg('phone')}</span><b>À un proche</b><small>Enfant, petit-enfant : envoyer des photos et des rappels, savoir que tout va bien.</small></button>${apiBase()?`<button class="btn ghost" id="rst">${svg('cle')}J'avais déjà Cap Proches : tout récupérer</button>`:''}${LEGAL()}`;
 const rb=document.getElementById('rst');if(rb)rb.onclick=()=>bkRestoreSheet();
 document.getElementById('par').onclick=async()=>{S.mode='parent';await save();go('reglages')};
 document.getElementById('pro').onclick=()=>joinSheet(code);
 document.getElementById('rgb').onclick=()=>regionSheet(render);instWire();
 if(code)joinSheet(code);
};
function joinSheet(code){
 modal(`<h2>Rejoindre la famille</h2><p class="hint">Le code famille se trouve dans les réglages du téléphone du parent.</p>
 <label class="field">Code famille<input id="jc" value="${esc(code)}" maxlength="8" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase;letter-spacing:.15em"></label>
 <label class="field">Votre prénom<input id="jn" placeholder="Camille" autocomplete="off"></label>
 <button class="btn" id="go">Rejoindre</button>${LEGAL_OK()}<button class="btn ghost" id="cx">Annuler</button>`,(el,close)=>{
  el.querySelector('#cx').onclick=close;
  el.querySelector('#go').onclick=async()=>{const c=el.querySelector('#jc').value.trim().toUpperCase(),n=el.querySelector('#jn').value.trim();if(!c||!n){toast('Il faut le code et votre prénom');return}
   try{const r=await fetch(apiBase()+'/api/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:c,name:n})});const d=await r.json();
    if(!r.ok){toast(r.status===404?'Code inconnu. Vérifiez les lettres.':'Impossible de rejoindre pour le moment');return}
    F={api:apiBase(),token:d.token,role:'proche',parentName:d.parentName,name:n};await famSave();S.mode='proche';S.setup=true;await save();close();
    history.replaceState(null,'',location.pathname+'#proche');await famSync();view='proche';render();setTimeout(()=>famNotif(),600)}
   catch(e){toast('Pas de réseau')}};
 });
}

/* Réglages du parent : section « Famille en ligne » */
async function famSettings(el){
 if(!apiBase()){el.remove();return}
 if(!F){el.innerHTML=`<h2>Famille en ligne</h2><p class="hint">Les proches envoient photos, vidéos, mots et rappels qui s'affichent ici en grand. Chaque matin, un bouton « Tout va bien » les rassure, et ils sont alertés sans réponse.</p><button class="btn" id="fcr">${svg('heart')}Créer l'espace famille</button>${LEGAL_OK()}`;
  el.querySelector('#fcr').onclick=async()=>{try{const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;const r=await fetch(apiBase()+'/api/family',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({parentName:S.name||'Maman',tz})});const d=await r.json();if(!r.ok)throw 0;
   F={api:apiBase(),token:d.token,role:'parent',code:d.code,parentName:S.name||'Maman',name:S.name||'Maman'};await famSave();S.mode='parent';await save();await famSync();famSettings(el);famNotif()}catch(e){toast("L'espace famille n'a pas pu être créé. Vérifiez le réseau.")}};return}
 if(!FD.me)await famSync();const me=FD.me;if(!me){el.innerHTML=`<h2>Famille en ligne</h2><p class="hint">Pas de réseau pour le moment.</p>`;return}
 const tzs=[...Object.values(REGIONS).filter(r=>r.tz).map(r=>[r.tz,r.n]),['Pacific/Noumea','Nouvelle-Calédonie']];if(!tzs.some(t=>t[0]===me.family.tz))tzs.push([me.family.tz,me.family.tz]);
 el.innerHTML=`<h2>Famille en ligne</h2><p class="hint">Donnez ce code aux proches : ils installent Cap Proches sur leur téléphone et choisissent « À un proche ».</p>
 <div class="code">${esc(me.family.code)}</div><button class="btn ghost" id="fsh">Partager le code</button>
 <label class="field" style="margin-top:14px">Heure du « Tout va bien » (plein écran)<input type="time" id="fck" value="${esc(me.family.checkTime)}"></label>
 <label class="field">Prévenir la famille sans réponse à<input type="time" id="fal" value="${esc(me.family.alertTime)}"></label>
 <label class="field">Fuseau horaire du parent<select id="ftz">${tzs.map(t=>`<option value="${t[0]}"${t[0]===me.family.tz?' selected':''}>${t[1]}</option>`).join('')}</select></label>
 <button class="btn ghost" id="fnt">${svg('bell')}Activer les alertes sur ce téléphone</button>
 <h2 style="margin-top:14px">La famille</h2>${me.members.map(m=>`<div class="rem"><span class="ric">${m.role==='parent'?svg('heart'):initial(m.name)}</span><div><b>${esc(m.name)}</b><small>${m.role==='parent'?'Ce téléphone':'Proche'}${m.notif?' · alertes activées':''}</small></div></div>`).join('')}
 <h2 style="margin-top:14px">Supprimer l'espace famille</h2><p class="hint">Efface pour toujours, sur notre serveur, les messages, photos, voix, rappels et trésors de toute la famille. Ce qui est sur les téléphones reste.</p><button class="btn danger" id="fdel">Supprimer l'espace famille</button>`;
 el.querySelector('#fdel').onclick=async()=>{if(!await ask('Supprimer tout l\'espace famille ?','Tous les messages, photos, voix, rappels et trésors en ligne seront effacés pour toute la famille. Ce n\'est pas réversible.','Oui, tout supprimer',true))return;
  if(!await ask('Vraiment tout effacer ?','Les proches ne pourront plus rien voir. Pensez à garder les souvenirs importants avant.','Oui, effacer définitivement',true))return;
  try{await api('/api/family',{method:'DELETE'});F=null;FD={me:null,feed:[],rem:[]};await kvSet('fam',null);await kvSet('famcache',null);toast('Espace famille supprimé');famSettings(el)}catch(e){toast('Pas de réseau')}};
 el.querySelector('#fsh').onclick=()=>shareCode(me.family.code);
 el.querySelector('#fnt').onclick=()=>famNotif();
 const upd=async()=>{try{await api('/api/settings',{method:'PUT',json:{checkTime:el.querySelector('#fck').value,alertTime:el.querySelector('#fal').value,tz:el.querySelector('#ftz').value,parentName:S.name||undefined}});await famSync();toast('Enregistré')}catch(e){toast('Pas de réseau')}};
 ['#fck','#fal','#ftz'].forEach(s=>el.querySelector(s).onchange=upd);
}

/* ---------- Démarrage ---------- */
(async()=>{
 try{const s=await kvGet('settings');if(s)S={...DEFAULTS,...s,tiles:{...DEFAULTS.tiles,...(s.tiles||{})},help:{...DEFAULTS.help,...(s.help||{})}}}catch(e){}
 if(!S.region){S.region=S.setup?'re':guessRegion();if(!S.setup&&!S.ui){const u=REGIONS[S.region].ui;if((UILANGS.find(l=>l[0]===u)||[])[2])S.ui=u}if(S.setup&&S.trads&&S.trads.includes('republique')&&!S.trads.includes('reunion'))S.trads.push('reunion');if(S.setup)save()}
 await loadBg();
 const qa=new URLSearchParams(location.search).get('api');if(qa&&/^https?:\/\//.test(qa))localStorage.setItem('capApi',qa);
 try{F=await kvGet('fam')||null;const c=await kvGet('famcache');if(F&&c)FD=c}catch(e){}
 await i18Init();
 view=location.hash.slice(1)||'accueil';
 if(view==='reglages'&&S.setup)view='accueil';
 if(new URLSearchParams(location.search).get('join')&&!F&&apiBase())view='bienvenue';
 if(!VIEWS[view]||view==='dossier'||view==='livre'||view==='boutique'||view==='viewer'||view==='moments'||view==='carnet')view='accueil';
 render();shareInbox();
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
  // mises à jour : on vérifie à chaque retour dans l'appli, et la nouvelle version s'installe toute seule
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.register('sw.js').then(reg=>{document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{})});setInterval(()=>reg.update().catch(()=>{}),30*60e3)}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||reloaded)return;reloaded=true;
   const busy=()=>document.querySelector('.modal,.ovl,.txface')||(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
   const go2=()=>{if(!busy())location.reload();else setTimeout(go2,4000)};toast(trS('Nouvelle version de l\'appli : mise à jour…'));setTimeout(go2,1500)})}
 if(F){famSync().then(()=>famNotif(true))}
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
})();
}
