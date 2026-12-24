/* Prototipo 2.6-a · Ruta de indicios
   Recomendador de fuentes por bloque del baremo según campo CNEAI, tipología y antigüedad.
   Jerarquía: se propone una fuente cada vez; si da una buena señal, el bloque queda resuelto. */
(function(){
const $=s=>document.querySelector(s);
const enc=encodeURIComponent;
const ttl=()=>{const t=($('#titulo').value||'').split(/[.,;]/)[0].trim();return t?'"'+t+'"':''};
const doiOf=()=>{const m=(($('#pid').value||'')+' '+(window.IMP&&IMP.doi||'')).match(/10\.\d{4,9}\/[^\s"<>]+/);return m?m[0]:''};
const issnOf=()=>{const o=window.IMP&&IMP.oa;const i=o&&o.primary_location&&o.primary_location.source&&(o.primary_location.source.issn_l||(o.primary_location.source.issn||[])[0]);return i||''};
const has=v=>v!=null&&v!=='';

/* Fuentes. b: bloque · acc: 'sub' si exige suscripción · ind: qué mirar · ok: buena señal (orientativa) · f: campo del formulario
   fuente: valor del selector «Fuente única de citación» · weak: indicio débil por sí solo · auto(): lectura de datos ya cargados */
const RS={
 wos:{n:'Web of Science / InCites',b:'cit',acc:'sub',ind:'CNCI y percentil de InCites; citas sin autocitas',ok:'CNCI mayor que 1 o percentil 75 o superior',f:'citas',fuente:'Web of Science / InCites',
  url:()=>'https://www.webofscience.com/wos/woscc/basic-search',
  auto:()=>{const c=IMP.cris;if(c&&has(c.wosCitedByCount))return{st:'data',t:`${c.wosCitedByCount} citas (Dialnet CRIS). Falta el CNCI o el percentil de InCites para valorarlas.`}}},
 scopus:{n:'Scopus / SciVal',b:'cit',acc:'sub',ind:'FWCI y percentil de citas',ok:'FWCI mayor que 1 o percentil 75 o superior',f:'citas',fuente:'Scopus / SciVal',
  url:()=>doiOf()?`https://www.scopus.com/results/results.uri?src=s&sot=b&sdt=b&s=${enc('DOI('+doiOf()+')')}`:'https://www.scopus.com',
  auto:()=>{const c=IMP.cris;if(c&&has(c.scopusCitedByCount))return{st:'data',t:`${c.scopusCitedByCount} citas (Dialnet CRIS). Falta el FWCI de SciVal para valorarlas.`}}},
 dim:{n:'Dimensions',b:'cit',ind:'FCR (Field Citation Ratio)',ok:'FCR mayor que 1',f:'citas',fuente:'Dimensions',
  url:()=>`https://app.dimensions.ai/discover/publication?search_mode=content&search_type=kws&search_field=doi&search_text=${enc(doiOf())}`,
  auto:()=>{let f=IMP.dim&&IMP.dim.field_citation_ratio;const c=IMP.cris;if(f==null&&c&&has(c.dimensionsFCR))f=+String(c.dimensionsFCR).replace(',','.');
   if(f!=null&&!isNaN(f))return{st:f>1?'ok':'data',t:`FCR de ${num(f)}${IMP.dim?'':' (Dialnet CRIS)'}${f>1?'':': por debajo de la media de su campo'}.`}}},
 oalex:{n:'OpenAlex',b:'cit',ind:'FWCI y percentil normalizado',ok:'FWCI mayor que 1 o percentil 75 o superior',f:'citas',fuente:'OpenAlex',
  url:()=>doiOf()?`https://openalex.org/works?filter=doi:${enc(doiOf())}`:'https://openalex.org',
  auto:()=>{const o=IMP.oa;if(!o||o.fwci==null)return;const p=o.citation_normalized_percentile&&o.citation_normalized_percentile.value;const ok=o.fwci>1||(p!=null&&p>=.75);
   return{st:ok?'ok':'data',t:`FWCI de ${num(o.fwci)}${p!=null?' y percentil '+Math.round(p*100):''}${ok?'':': por debajo del umbral orientativo'}.`}}},
 dialnet:{n:'Dialnet Métricas',b:'cit',ind:'Citas y percentil de la aportación en su ámbito',ok:'Percentil 75 o superior en su ámbito',f:'citas',fuente:'Dialnet Métricas',
  url:()=>`https://dialnet.unirioja.es/buscar/documentos?querysDismax.DOCUMENTAL_TODO=${enc(ttl()||doiOf())}`,
  auto:()=>{const c=IMP.cris;if(c&&has(c.dialnetMetricasCitedByCount))return{st:'data',t:`${c.dialnetMetricasCitedByCount} citas (Dialnet CRIS). Consulte el percentil en la ficha.`}}},
 gs:{n:'Google Académico',b:'cit',weak:1,ind:'Citas depuradas y, sobre todo, quién cita',ok:'Citas de trabajos relevantes que pueda nombrar',f:'contexto',fuente:'Google Académico (depurado)',
  url:()=>`https://scholar.google.com/scholar?q=${enc(ttl()||doiOf())}`},
 uso:{n:'Uso en la plataforma o el repositorio',b:'cit',ind:'Visitas y descargas con su procedencia',ok:'Cifras con procedencia geográfica o institucional',f:'uso',
  auto:()=>{if($('#uso').value.trim())return{st:'ok',t:'Ya ha anotado datos de uso.'}}},
 lectores:{n:'Lectores (Mendeley, vía Altmetric o PlumX)',b:'cit',ind:'Lectores que la han guardado',ok:'Lectores en número apreciable para su antigüedad',f:'social',
  url:()=>doiOf()?`https://plu.mx/plum/a/?doi=${enc(doiOf())}`:'',
  auto:()=>{const m=IMP.alt&&IMP.alt.readers&&+IMP.alt.readers.mendeley;if(m)return{st:'ok',t:`${m} lectores en Mendeley, según Altmetric.`};
   const A=parseAlt($('#social').value);const u=A&&A.parts.find(x=>x.uso);if(u)return{st:'ok',t:`Uso académico interpretado de ${u.src}.`}}},
 resenas:{n:'Reseñas',b:'cit',ind:'Reseñas en revistas académicas; premios y traducciones',ok:'Al menos una reseña en una revista reconocida',f:'otros',
  url:()=>`https://dialnet.unirioja.es/buscar/documentos?querysDismax.DOCUMENTAL_TODO=${enc((ttl()||'')+' reseña')}`},
 bibliotecas:{n:'WorldCat y REBIUN',b:'cit',ind:'Presencia en catálogos de bibliotecas',ok:'Presente en bibliotecas, mejor si hay extranjeras',f:'otros',
  url:()=>`https://search.worldcat.org/search?q=${enc(ttl()||'')}`},
 usootro:{n:'Uso y reutilización',b:'cit',ind:'Descargas, reutilización y adopción por terceros (DataCite, Zenodo, GitHub)',ok:'Uso real por terceros documentado',f:'uso',
  url:()=>doiOf()?`https://commons.datacite.org/doi.org/${doiOf()}`:'https://commons.datacite.org'},

 jcr:{n:'Journal Citation Reports',b:'medio',acc:'sub',ind:'Cuartil o posición (JIF o JCI) en el año de publicación',ok:'Q1 o Q2',f:'medio',url:()=>'https://jcr.clarivate.com',auto:()=>crisQ(['JIF','JCI'],'Journal Citation Reports')},
 sjr:{n:'SCImago Journal Rank',b:'medio',ind:'Cuartil SJR en el año de publicación',ok:'Q1 o Q2',f:'medio',url:()=>issnOf()?`https://www.scimagojr.com/journalsearch.php?q=${enc(issnOf())}`:'https://www.scimagojr.com',auto:()=>crisQ(['SJR'],'SCImago Journal Rank')},
 idr:{n:'Índice Dialnet de Revistas',b:'medio',ind:'Cuartil en su ámbito (C1 a C4)',ok:'C1 o C2',f:'medio',url:()=>'https://dialnet.unirioja.es/metricas/idr',auto:()=>crisQ(['IDR'],'Índice Dialnet de Revistas')},
 fecyt:{n:'Sello de Calidad FECYT',b:'medio',ind:'Sello vigente y cuartil en su categoría',ok:'Sello vigente',f:'medio',url:()=>'https://calidadrevistas.fecyt.es',auto:()=>crisQ(['Sello FECYT'],'Sello FECYT',1)},
 miar:{n:'MIAR',b:'medio',weak:1,ind:'Indexación en bases selectivas (ESCI, ERIH PLUS, DOAJ, Latindex Catálogo)',ok:'Al menos una base exigente; argumento complementario',f:'medio',url:()=>issnOf()?`https://miar.ub.edu/issn/${issnOf()}`:'https://miar.ub.edu'},
 revista:{n:'Proceso editorial de la revista',b:'medio',weak:1,ind:'Revisión por pares externa, comité, tasa de aceptación',ok:'Revisión externa documentada',f:'medio'},
 editorial:{n:'Proceso editorial del libro',b:'medio',ind:'Evaluación externa de originales, colección, internacionalidad, distribución',ok:'Evaluación externa declarable',f:'medio'},
 cea:{n:'Sello CEA-APQ',b:'medio',ind:'Sello de calidad de la colección',ok:'La colección tiene el sello',f:'medio',url:()=>'https://www.selloceaapq.es'},
 icore:{n:'Ranking ICORE',b:'medio',ind:'Categoría del congreso',ok:'A* o A',f:'medio',url:()=>'https://portal.core.edu.au/conf-ranks/'},
 ggs:{n:'GII-GRIN-SCIE (GGS)',b:'medio',ind:'Clase del congreso',ok:'Clase 1 o 2',f:'medio',url:()=>'https://scie.lcc.uma.es/'},
 actas:{n:'Indexación de las actas',b:'medio',weak:1,ind:'Actas en Scopus o en el Conference Proceedings Citation Index',ok:'Actas indexadas y revisión por pares',f:'medio'},
 aval:{n:'Aval externo',b:'medio',ind:'Concesión, explotación, adopción, selección o exposición por terceros',ok:'Un tercero independiente lo avala',f:'medio'},

 alt:{n:'Altmetric',b:'soc',ind:'Menciones en políticas, noticias y Wikipedia',ok:'Menciones en políticas, noticias o Wikipedia',f:'social',url:()=>doiOf()?`https://www.altmetric.com/details/doi/${doiOf()}`:'https://www.altmetric.com',
  auto:()=>{const a=IMP.alt;if(a){const k=+(a.cited_by_policies_count||0)+ +(a.cited_by_msm_count||0)+ +(a.cited_by_wikipedia_count||0)+ +(a.cited_by_patents_count||0);if(k)return{st:'ok',t:'Registra menciones en políticas, noticias, Wikipedia o patentes.'};if(a.cited_by_posts_count||a.cited_by_accounts_count)return{st:'data',t:'Solo registra menciones en redes sociales.'}}
   const A=parseAlt($('#social').value);const s=A&&A.parts.find(x=>x.src==='Altmetric'&&x.social);if(s)return{st:'ok',t:'Datos pegados e interpretados.'}}},
 plumx:{n:'PlumX',b:'soc',ind:'Citas en políticas y guías clínicas, noticias',ok:'Una cita en un documento de políticas o una guía',f:'social',url:()=>doiOf()?`https://plu.mx/plum/a/?doi=${enc(doiOf())}`:'https://plu.mx',
  auto:()=>{const A=parseAlt($('#social').value);const s=A&&A.parts.find(x=>x.src==='PlumX'&&x.social);if(s)return{st:'ok',t:'Datos leídos o pegados e interpretados.'}}},
 lens:{n:'The Lens',b:'soc',ind:'Citas desde patentes',ok:'Al menos una familia de patentes que la cite',f:'social',url:()=>doiOf()?`https://www.lens.org/lens/search/scholar/list?q=ids.doi:${enc(doiOf())}`:'https://www.lens.org'},
 overton:{n:'Overton',b:'soc',acc:'sub',ind:'Citas en documentos de políticas públicas',ok:'Citas de organismos públicos o internacionales',f:'social',url:()=>'https://app.overton.io'},
 prensa:{n:'Prensa y transferencia',b:'soc',ind:'Noticias, uso por la Administración, empresas o entidades',ok:'Una evidencia concreta y enlazable',f:'social',url:()=>`https://news.google.com/search?q=${enc(ttl()||'')}`,
  auto:()=>{const v=$('#social').value.trim();if(v&&!parseAlt(v))return{st:'ok',t:'Ya ha anotado evidencias de impacto social.'}}},

 datos:{n:'Datos, código y materiales',b:'ab',ind:'Depósito con identificador y licencia; FAIR (F-UJI); software con licencia OSI',ok:'Publicados en abierto con DOI y licencia',f:'datos',url:()=>'https://zenodo.org',
  auto:()=>{if($('#datos').value.trim())return{st:'ok',t:'Ya ha anotado datos, código u otros indicios.'}}},
 oa:{n:'Texto en abierto',b:'ab',ind:'Versión final, aceptada o preprint en abierto; revista diamante; licencia abierta',ok:'Texto íntegro en abierto',f:'apertura',url:()=>doiOf()?`https://doi.org/${doiOf()}`:'',
  auto:()=>{const v=$('#apertura').value;if(['final','diamante','aam','preprint'].includes(v))return{st:'ok',t:'Grado de apertura declarado en el formulario.'};const o=IMP.oa;if(o&&o.open_access&&o.open_access.is_oa)return{st:'ok',t:`OpenAlex lo registra en acceso abierto (${OAST[o.open_access.oa_status]||o.open_access.oa_status}).`}}},
 depo:{n:'Depósito en repositorio',b:'ab',ind:'Versión aceptada en un repositorio válido; es requisito y por sí solo no puntúa',ok:'Enlace permanente en el repositorio institucional o temático',f:'repo',url:()=>'https://openpolicyfinder.jisc.ac.uk',
  auto:()=>{const v=$('#repo').value.trim();if(v&&!/researchgate|academia\.edu|dialnet\.unirioja/i.test(v))return{st:'data',t:'Depósito anotado: cumple el requisito, pero lo que puntúa es el acceso abierto.'}}}
};
function crisQ(inds,label,anyOk){const r=IMP.cris;if(!r||typeof crisMedia!=='function')return;const O=crisMedia(r).filter(o=>inds.includes(o.ind));if(!O.length)return;
 const qv=q=>{const m=String(q||'').match(/\d/);return m?+m[0]:9};O.sort((a,b)=>qv(a.a.q)-qv(b.a.q));const b=O[0],q=b.a.q||b.val;const n=qv(q);
 const ok=anyOk||n<=2;const qs=/^\d$/.test(q)?'C'+q:q;
 return{st:ok?'ok':'data',t:`${qs?qs+(b.a.area?' en '+capArea(b.a.area):''):'Figura'} (${b.year?b.year+', ':''}Dialnet CRIS)${ok?'':': por debajo de Q2'}.`,cris:1}}

const BL=[['cit','Citas y uso','60 %'],['medio','Medio de difusión','dentro del 60 %'],['soc','Impacto social','10 %'],['ab','Ciencia abierta','10 %']];
const FIELD={cit:'citas',medio:'medio',soc:'social',ab:'apertura'};
const perfil=c=>!c?'':c==='0'?'0':/^(1|2|3|4|5|6\.1|6\.2)$/.test(c)?'A':/^(6\.3|7\.1|7\.2|8)$/.test(c)?'B':'C';
const PNAME={A:'ciencias experimentales, de la salud e ingenierías',B:'ciencias sociales, arquitectura y economía',C:'derecho y humanidades','0':'campo 0 (ruta mixta)'};
const fam=t=>!t?'':t==='articulo'?'art':/^(libro|capitulo|edicion|traduccion)$/.test(t)?'lib':t==='congreso'?'con':'otr';
const FNAME={art:'artículo',lib:'libro o capítulo',con:'aportación a congreso',otr:'otra tipología'};

function route(c,t,age,sub){
 const P=perfil(c),F=fam(t);if(!P||!F)return null;const ab=['datos','oa','depo'];let R;
 if(F==='lib')R={cit:P==='A'?['scopus','wos','gs','resenas','bibliotecas']:['dialnet','gs','resenas','bibliotecas','scopus','wos'],medio:['editorial','cea'],soc:['prensa','alt','plumx'],ab:['oa','depo','datos']};
 else if(F==='con')R={cit:['scopus','wos','oalex','dim','gs'],medio:['icore','ggs','actas'],soc:['alt','plumx','prensa'],ab};
 else if(F==='otr')R={cit:['usootro','gs'],medio:['aval'],soc:t==='patente'?['lens','prensa']:['prensa','alt'],ab:['datos','oa']};
 else R={A:{cit:['wos','scopus','dim','oalex','gs','uso'],medio:['jcr','sjr','miar','revista'],soc:['alt','plumx','lens','overton','prensa'],ab},
  B:{cit:['wos','scopus','dim','oalex','dialnet','gs','uso'],medio:['jcr','sjr','idr','fecyt','miar','revista'],soc:['alt','plumx','overton','prensa'],ab},
  C:{cit:['dialnet','gs','wos','scopus','oalex','uso'],medio:['idr','fecyt','sjr','jcr','miar','revista'],soc:['prensa','alt','plumx'],ab}}[P==='0'?'B':P];
 R={...R};
 if(age!=null&&age<=1&&F!=='otr'){const early=F==='art'||F==='con'?['uso','lectores']:['uso'];R.cit=[...early,...R.cit.filter(x=>!early.includes(x))]}
 if(!sub)for(const k in R)R[k]=[...R[k].filter(x=>RS[x].acc!=='sub'),...R[k].filter(x=>RS[x].acc==='sub')];
 return R}

/* Estado de la persona: fuentes descartadas y fuente elegida por bloque */
let ST={key:'',skip:{},pick:{},focus:{}};
function ctx(){let t=$('#tipo').value,y=parseInt($('#anio').value,10),inf=false;
 const r=IMP.cris,o=IMP.oa;
 if(!t){t=(r&&CRISTIPO[r.tipo])||(o&&TYPEMAP[o.type])||'';inf=!!t}
 if(!y){y=parseInt((r&&r.anualidad)||(o&&o.publication_year)||'',10)||NaN;if(y)inf=true}
 return{t,y,inf}}
const curR=()=>{const {t,y}=ctx();return route($('#campo').value,t,y?2026-y:null,SUB)};
let SUB=true;try{SUB=localStorage.getItem('bn-sub')!=='0'}catch(e){}

function evalBlock(b,ids){
 const rows=ids.map(id=>{let a;try{a=RS[id].auto&&RS[id].auto()}catch(e){}return{id,s:RS[id],a,skip:!!(ST.skip[b]||{})[id]}});
 const pick=ST.pick[b]&&rows.find(r=>r.id===ST.pick[b]);
 const fo=ST.focus[b]&&rows.find(r=>r.id===ST.focus[b]);
 const auto=fo?(fo.a&&fo.a.st==='ok'?fo:null):rows.find(r=>r.a&&r.a.st==='ok'&&!r.skip);
 const done=pick||auto||null;
 const cur=done?null:fo&&!fo.skip?fo:rows.find(r=>!r.skip)||null;
 return{rows,done,cur,manual:!!pick}}

function render(){
 const box=$('#ruta');if(!box)return;
 const c=$('#campo').value,{t,y,inf}=ctx();const age=y?2026-y:null;
 const key=[c,t,($('#pid').value||'').trim()].join('|');if(key!==ST.key){ST={key,skip:{},pick:{},focus:{}}}
 const R=route(c,t,age,SUB);
 const head=`<div class="ruta-head"><div><h3>Ruta de indicios</h3><p class="small">${R?`Ruta para <strong>${PNAME[perfil(c)]}</strong> · ${FNAME[fam(t)]}${inf?' (según los datos importados)':''}${age!=null?` · ${age<=0?'publicada en 2026':age===1?'publicada hace un año':'publicada hace '+age+' años'}`:''}. Una fuente cada vez: si da buena señal, el bloque queda resuelto y no hace falta buscar más.`:(c?'Elija la <strong>tipología</strong>':'Elija el <strong>campo CNEAI</strong>'+(t?'':' y la <strong>tipología</strong>'))+' en «Identificación» para ver qué fuente consultar primero en cada bloque.'}</p></div>
  <label class="inline ruta-sub"><input type="checkbox" id="ruta-sub" ${SUB?'checked':''}> Tengo acceso a Web of Science/InCites y Scopus/SciVal</label></div>`;
 if(!R){box.innerHTML=head;return}
 const notes=[];if(age!=null&&age<=1)notes.push('Aportación reciente: los indicadores normalizados aún no son fiables; la ruta empieza por el uso y los lectores.');
 if(perfil(c)==='0')notes.push('Campo 0: se aplica una ruta mixta; si sus aportaciones se concentran en un campo, valore la ruta de ese campo.');
 if(!SUB)notes.push('Sin acceso a bases de suscripción: esas fuentes pasan al final de cada escalera.');
 const cards=BL.map(([b,name,w])=>{const E=evalBlock(b,R[b]);
  const st=E.done?'ok':E.cur?'cur':'none';
  const lad=E.rows.map((r,i)=>{const cls=E.done&&E.done.id===r.id?'is-done':E.cur&&E.cur.id===r.id?'is-cur':r.skip?'is-skip':r.a?'is-'+r.a.st:'';
   return`<li class="${cls}"><button type="button" data-rj="${b}:${r.id}" title="Ver esta fuente">${esc(r.s.n)}${r.s.acc==='sub'?' <span class="tag">suscripción</span>':''}</button></li>`}).join('');
  let main='';
  if(E.done){const r=E.done;main=`<div class="ruta-done"><p><strong>${esc(r.s.n)}</strong>${E.manual?': marcada por usted.':r.a?': '+esc(r.a.t):''}</p>
    <p class="small">${r.s.weak?'Indicio débil por sí solo: refuércelo con el contexto (quién cita, cómo revisa el medio) o con otro bloque.':'Con esto basta: no añada más fuentes en este bloque.'}</p>
    <div class="ruta-act">${r.a&&r.a.cris&&document.querySelector('input[name=cris-med]')?`<button class="btn sec" type="button" data-rcris="1">Llevar al formulario</button>`:''}<button class="btn sec" type="button" data-rgo="${b}:${r.id}">Ir al campo</button><button class="linkbtn" type="button" data-rreset="${b}">Revisar otra fuente</button></div></div>`}
  else if(E.cur){const r=E.cur,u=r.s.url&&r.s.url();main=`<div class="ruta-cur"><p class="ruta-n">${esc(r.s.n)}${r.s.acc==='sub'?' <span class="tag">suscripción</span>':''}</p>
    <dl><dt>Qué mirar</dt><dd>${esc(r.s.ind)}</dd><dt>Buena señal</dt><dd>${esc(r.s.ok)}</dd>${r.a?`<dt>Ya cargado</dt><dd>${esc(r.a.t)}</dd>`:''}</dl>
    <div class="ruta-act">${u?`<a class="btn sec" href="${esc(u)}" target="_blank" rel="noopener">Abrir</a>`:''}<button class="btn" type="button" data-ruse="${b}:${r.id}">Lo tengo</button><button class="btn sec" type="button" data-rskip="${b}:${r.id}">No hay dato</button></div></div>`}
  else main=`<div class="ruta-none"><p>Sin una evidencia sólida en este bloque.</p><p class="small">${b==='soc'||b==='ab'?'No es obligatorio aportar indicios en todos los bloques (preguntas frecuentes de ANECA, 2026).':'Valore apoyarse en los otros bloques o presentar otra aportación.'}</p><button class="linkbtn" type="button" data-rreset="${b}">Volver a empezar</button></div>`;
  return`<article class="ruta-card st-${st}"><header><h4>${name}</h4><span>${w}</span></header>${main}<ol class="ruta-lad" aria-label="Orden de fuentes">${lad}</ol></article>`}).join('');
 box.innerHTML=head+(notes.length?`<p class="small ruta-notes">${notes.join(' ')}</p>`:'')+`<div class="ruta-grid">${cards}</div><p class="small ruta-foot">Umbrales orientativos, no oficiales. Orden de fuentes inspirado en el minimalismo bibliométrico (Arroyo-Machado, 2025): una evidencia sólida por bloque vale más que muchas cifras.</p>`}

function goField(id){const el=$('#'+id);if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>el.focus({preventScroll:true}),350)}
function use(b,id){const s=RS[id];ST.pick[b]=id;delete ST.focus[b];
 if(s.fuente){const sel=$('#fuente');sel.value=s.fuente;try{if(srcData()[s.fuente])useSource(s.fuente)}catch(e){}sel.dispatchEvent(new Event('change',{bubbles:true}))}
 try{update()}catch(e){}render();goField(s.f||FIELD[b])}

document.addEventListener('click',e=>{const t=e.target.closest('[data-ruse],[data-rskip],[data-rreset],[data-rj],[data-rgo],[data-rcris]');if(!t||!t.closest('#ruta'))return;
 const [b,id]=(t.dataset.ruse||t.dataset.rskip||t.dataset.rj||t.dataset.rgo||t.dataset.rreset||'').split(':');
 if(t.dataset.ruse)use(b,id);
 else if(t.dataset.rskip){(ST.skip[b]=ST.skip[b]||{})[id]=1;delete ST.focus[b];render()}
 else if(t.dataset.rreset){const E=evalBlock(b,curR()[b]);delete ST.pick[b];delete ST.focus[b];ST.skip[b]={};if(E.done&&!E.manual)ST.skip[b][E.done.id]=1;render()}
 else if(t.dataset.rgo)goField(RS[id].f||FIELD[b]);
 else if(t.dataset.rcris){try{crisApply('medio')}catch(e){}goField('medio')}
 else if(t.dataset.rj){delete ST.pick[b];ST.focus[b]=id;if(ST.skip[b])delete ST.skip[b][id];render()}});
document.addEventListener('change',e=>{if(e.target.id==='ruta-sub'){SUB=e.target.checked;try{localStorage.setItem('bn-sub',SUB?'1':'0')}catch(_){}render()}});
$('#form').addEventListener('input',()=>setTimeout(render));$('#form').addEventListener('change',()=>setTimeout(render));
{const _u=update;update=function(){_u.apply(this,arguments);render()}}
{const _r=renderImport;renderImport=function(){_r.apply(this,arguments);render()}}
render();
})();
