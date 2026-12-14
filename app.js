'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const presenter=new URLSearchParams(location.search).has('presenter');
let index=0,step=0,elapsed=0,running=false,lastTick=Date.now(),lastUpdate=Date.now();
const channel='sp500-presentation-v2';
const palette={amber:'#c78939',blue:'#4f7cac',purple:'#8871b5',green:'#478b77',red:'#b85f50',gray:'#8a918b'};
const label=(x,y,t,size=18,color='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" ${color?`style="fill:${color}"`:''}>${esc(t)}</text>`;
const reveal=(s,html)=>`<g class="step-element ${step<s?'stage-hidden':''}">${html}</g>`;
function icon(type,x,y){const common='fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';const shapes={server:'<rect x="-19" y="-24" width="38" height="42" rx="4"/><path d="M-12 -12h14M-12 0h14M-12 12h14"/><circle cx="11" cy="-12" r="1"/><circle cx="11" cy="0" r="1"/>',file:'<path d="M-16 -25h21l12 12v35h-33zM5 -25v13h12M-8 -3h16M-8 6h16M-8 15h11"/>',db:'<ellipse cy="-19" rx="21" ry="8"/><path d="M-21 -19v35c0 11 42 11 42 0v-35M-21 -2c0 11 42 11 42 0"/>',screen:'<rect x="-28" y="-22" width="56" height="36" rx="3"/><path d="M-7 14v10M7 14v10M-16 24h32M-19 4l10 -9 10 5 16 -14"/>',shield:'<path d="M0 -26l23 8v17c0 14-13 24-23 29-10-5-23-15-23-29v-17zM-11 0l8 9 15 -18"/>',cloud:'<path d="M-20 13a14 14 0 0 1-3-28 22 22 0 0 1 41-3 15 15 0 0 1 6 31z"/>',check:'<path d="M-20 0l14 15 28 -33"/>',clock:'<circle r="24"/><path d="M0 -15v17l11 8"/>',key:'<circle cx="-10" cy="-8" r="13"/><path d="M0 2l23 23M13 15l7 -7M20 22l7 -7"/>',ram:'<rect x="-26" y="-16" width="52" height="30" rx="3"/><path d="M-18 -9h12v15h-12zM3 -9h12v15h-12zM-18 15v7M-9 15v7M0 15v7M9 15v7M18 15v7"/>'};return `<g transform="translate(${x} ${y})" ${common}>${shapes[type]||shapes.server}</g>`;}
function node(x,y,t,color='blue',type='server',stage=0,dashed=false){let c=palette[color]||color;return `<g class="node ${step<stage?'stage-hidden':''}"><ellipse cx="${x}" cy="${y+51}" rx="70" ry="19" fill="#25272b" opacity=".07"/><path d="M${x-70} ${y+12}l70 -35 70 35v18l-70 35-70-35z" fill="#e6e3d9" stroke="#bebcb1"/><path d="M${x-48} ${y-58}l48 -24 48 24v72l-48 24-48-24z" fill="${c}" stroke="#283138" stroke-width="1.5" ${dashed?'stroke-dasharray="5 5"':''}/><path d="M${x-48} ${y-58}l48 24 48-24M${x} ${y-34}v72" stroke="#283138" fill="none" opacity=".35"/><path d="M${x-48} ${y-58}l48 -24 48 24-48 24z" fill="white" opacity=".22"/>${icon(type,x,y-14)}${label(x,y+98,t,18)}</g>`;}
function arrow(x1,y1,x2,y2,stage=0,c=''){return `<path class="edge ${step<stage?'stage-hidden':''}" d="M${x1} ${y1} C${(x1+x2)/2} ${y1},${(x1+x2)/2} ${y2},${x2} ${y2}" marker-end="url(#arrow)" ${c?`style="stroke:${c}"`:''}/>`;}
function pill(x,y,t,c='green',stage=0){return reveal(stage,`<rect x="${x-95}" y="${y-22}" width="190" height="44" rx="10" fill="${palette[c]}22" stroke="${palette[c]}"/>${label(x,y+6,t,18)}`)}
function arch(){return arrow(220,180,360,180,1)+arrow(460,180,600,180,1)+arrow(660,240,660,310,2)+node(160,170,'Ingesta','amber','cloud')+node(410,170,'CSV','purple','file',1)+node(660,170,'API','blue','server',1)+node(850,170,'Web','green','screen',2)+arrow(715,180,790,180,2)+node(660,380,'SQLite','purple','db',2);}
function scene(n){let out='';switch(n){
case 1:out=arch();break;
case 2:out=[['10 feature/*','green',95],['3 fix/*','red',225],['1 refactor/*','purple',355]].map(([t,c,y])=>pill(160,y,t,c)+arrow(260,y,460,225,1)).join('')+node(520,215,'test','blue','check',1)+arrow(580,225,760,225,2)+node(820,215,'main','green','server',2);break;
case 3:out=node(170,170,'Fuente externa','amber','cloud')+arrow(230,180,430,180,1)+node(490,170,'Copia publicada','purple','file',1)+arrow(550,180,760,180,2)+node(820,170,'Consulta','green','screen',2)+reveal(2,`<circle cx="170" cy="325" r="32" fill="${palette.red}22"/>${label(170,333,'Ⅱ',30,palette.red)}<path d="M490 320h330" stroke="${palette.green}" stroke-width="3"/>${label(650,355,'La consulta continúa',20)}`);break;
case 4:out=arrow(190,100,430,100)+arrow(530,100,760,100,1)+arrow(810,155,810,290,1)+arrow(750,300,520,300,2)+arrow(410,300,190,300,2)+node(130,90,'Yahoo','amber','cloud')+node(480,90,'Ingesta','amber','server')+node(810,90,'CSV','purple','file',1)+node(810,300,'RAM','blue','ram',1)+node(470,300,'FastAPI','blue','server',2)+node(130,300,'Navegador','green','screen',2)+reveal(2,`<path d="M470 345v70h150" stroke="${palette.purple}" fill="none" marker-end="url(#arrow)"/>${label(730,421,'Eventos → SQLite',18)}`);break;
case 5:out=node(170,115,'Wikipedia','amber','file')+node(170,330,'Yahoo Finance','amber','cloud')+arrow(230,125,470,220,1)+arrow(230,340,470,220,1)+node(530,210,'yfinance','blue','server',1)+arrow(590,220,780,220,2)+node(840,210,'5 × 10','purple','file',2);break;
case 6:out=node(150,185,'staging','amber','file')+arrow(210,195,430,195,1)+node(490,185,'Validación','blue','shield',1)+arrow(550,195,760,195,2)+node(820,185,'published','purple','file',2)+pill(490,75,'≥95 % símbolos','green',1)+pill(490,375,'Rechazados','red',1)+reveal(2,`<path d="M700 395h120v-80" fill="none" stroke="${palette.green}" stroke-width="3" marker-end="url(#arrow)"/>${label(680,425,'current.json',18)}`);break;
case 7:out=node(140,200,'Webhook','amber','file')+arrow(200,210,400,210,1)+node(460,200,'Validar','blue','shield',1)+arrow(520,210,710,210,2)+node(770,200,'Guardar','purple','db',2)+pill(770,375,'202','green',2)+pill(460,375,'503 si falla','red',2);break;
case 8:out=`<rect x="80" y="70" width="290" height="310" rx="24" fill="#4f7cac08" stroke="#b9c9d2"/>${label(225,110,'ACTUAL',16)}`+node(225,230,'Uvicorn local','blue','server')+reveal(1,`<rect x="460" y="70" width="470" height="310" rx="24" fill="#478b7709" stroke="${palette.green}" stroke-width="2" stroke-dasharray="8 7"/>${label(695,110,'PROPUESTA CLOUD',16)}`)+node(600,230,'VM + HTTPS','green','shield',1,true)+node(800,230,'Disco','purple','db',2,true)+arrow(370,230,460,230,1)+pill(700,435,'CI + programación','blue',2);break;
case 9:out=node(160,145,'Versión anterior','purple','file')+node(330,260,'Versión actual','purple','file',1)+node(750,180,'SQLite','purple','db',1)+pill(750,335,'Hash igual','green',2)+pill(750,410,'Distinto → 409','red',2);break;
case 10:out=node(160,200,'Público','green','screen')+node(500,200,'API key','blue','key',1)+node(840,200,'HMAC','purple','shield',2)+pill(500,355,'lector / admin','blue',1)+reveal(2,`${label(840,355,'Firma del cuerpo',18)}<path d="M80 420h840" stroke="#cbc9c0"/>`);break;
case 11:out=node(160,150,'Proceso 1','blue','ram')+node(450,150,'Proceso 2','blue','ram',1)+arrow(220,160,730,270,1)+arrow(510,160,730,270,1)+node(790,270,'SQLite','purple','db',1)+pill(300,365,'RAM duplicada','amber',1)+reveal(2,`<rect x="80" y="420" width="480" height="45" rx="10" fill="#478b7711" stroke="${palette.green}" stroke-dasharray="7 6"/>${label(320,449,'Propuesta: PostgreSQL / objetos',18)}`);break;
case 12:out=node(180,170,'Explorador','green','screen')+arrow(250,180,430,180,1)+node(490,170,'Buy and Hold','blue','server',1)+arrow(550,180,750,180,2)+node(810,170,'Resultados','green','screen',2)+reveal(1,`${label(490,360,'Capital + pesos + fechas',23)}`)+reveal(2,`<path d="M100 430l100-30 100 15 100-50 100 18 100-28 100 20 100-65 100 10" fill="none" stroke="${palette.green}" stroke-width="3"/>`);break;
case 13:{const vals=RESULT.evolucion, x=i=>110+i*82,y=v=>335-(v-9400)/700*230;const pts=vals.map((v,i)=>`${x(i)},${y(v.valor)}`).join(' ');out=`<path d="M95 80v275h795" fill="none" stroke="#aaa99e"/><path d="M100 ${y(10000)}h770" stroke="#a0aaa3" stroke-dasharray="5 6"/>${label(105,390,'25/11',17)}${label(848,390,'09/12/2026',17)}${label(170,70,'10.000 USD',20)}${reveal(1,`<polyline class="chart-line" points="${pts}"/>${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v.valor)}" r="4" fill="${palette.green}"/>`).join('')}`)}${reveal(2,`${label(815,310,'9.626,47 USD',24)}${pill(320,445,'−3,74 %','red')}${pill(650,445,'DD −6,11 %','red')}`)}`;break;}
case 14:out=node(180,190,'112 pruebas','green','check')+node(490,190,'Estado y registros','blue','server',1)+node(800,190,'Coste pendiente','amber','clock',2)+reveal(2,`${label(490,380,'Desplegar → Medir → Mejorar',26)}`);break;}
return `<svg viewBox="0 0 1000 500" role="img" aria-label="${esc(SLIDES[n-1].title)}"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8d978f"/></marker></defs>${out}</svg>`;}
const summaries=[['Marc Joan / Francisco / Álvaro / Francesc'],['16 ramas integradas'],['Datos históricos consistentes','Resultados reproducibles'],['Datos financieros / Eventos'],['Incremental desde 2015','Muestra: 5 empresas, 50 precios'],['Última versión válida'],['FastAPI + Uvicorn','GET: empresas, sectores, precios','POST: simulación'],['Contenedor reproducible','Ingesta programada'],['Clave: origen + event_id','2 versiones retenidas'],['Sin identidad válida: 401','Sin permiso: 403'],['Un único servidor','Medir antes de replicar'],['Sesiones comunes','Rentabilidad / Volatilidad / Drawdown','Sin modelo predictivo'],['AAPL 50 % / MSFT 50 %','10 sesiones'],['/health + eventos + ingestas','Cómputo + disco + tráfico']];
function render(broadcast=true){const d=SLIDES[index];$('title').textContent=d.title;$('category').textContent=d.category;$('number').textContent=String(index+1).padStart(2,'0')+' / 14';$('scene').innerHTML=scene(index+1);$('takeaways').innerHTML=summaries[index].map((t,i)=>`<div class="takeaway ${i>step?'dim':''}">${esc(t)}</div>`).join('');$('speaker').textContent=d.speaker;$('duration').textContent=d.duration+' s';$('steps').innerHTML=[0,1,2].map(n=>`<button class="${n<=step?'on':''}" aria-label="Mostrar paso ${n+1}" aria-pressed="${n===step}" data-step="${n}"></button>`).join('');$('steps').querySelectorAll('button').forEach(b=>b.onclick=()=>{step=+b.dataset.step;render()});$('prev').disabled=index===0&&step===0;$('next').disabled=index===13&&step===2;$('next').textContent=step<2?'Revelar →':index<13?'Siguiente →':'Fin';$('progress').style.width=((index*3+step+1)/42*100)+'%';document.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-current',i===index?'step':'false')});$('notes-title').textContent=d.speaker+' / '+d.duration+' segundos';$('script').textContent=d.notes;$('branch').textContent=d.branch.replace(/\*\*/g,'');$('visual').textContent=d.visual;document.title=(index+1)+' · '+d.title+' | S&P 500';history.replaceState(null,'','#'+(index+1)+'/'+(step+1));if(broadcast){try{lastUpdate=Math.max(Date.now(),lastUpdate+1);localStorage.setItem(channel,JSON.stringify({index,step,time:lastUpdate}))}catch(e){}}}
function next(){if(step<2)step++;else if(index<13){index++;step=0}render()}
function prev(){if(step>0)step--;else if(index>0){index--;step=2}render()}
function modal(title,html){$('modal-title').textContent=title;$('modal-body').innerHTML=html;$('modal').showModal()}
let lastGroup='';SLIDES.forEach((s,i)=>{const group=i<2?'Apertura':s.speaker;if(group!==lastGroup){$('nav').insertAdjacentHTML('beforeend',`<div class="nav-group">${group}</div>`);lastGroup=group}const b=document.createElement('button');b.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span>${esc(['Proyecto_IN_SP500','Mapa de ramas','El problema','Arquitectura','Origen del dato','Pipeline ETL','API y eventos','Despliegue cloud','Persistencia','Accesos y permisos','Escalabilidad','Explorador y cartera','Resultado reproducible','Evidencia y cierre'][i])}`;b.onclick=()=>{index=i;step=0;render()};$('nav').append(b)});
$('next').onclick=next;$('prev').onclick=prev;$('close').onclick=()=>$('modal').close();$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()};
function branchTreeHtml(){
  const rows=BRANCHES.slice(2);
  const groups=[
    {title:'10 ramas feature/*',copy:'Funcionalidad nueva',color:'var(--green)',rows:rows.filter(r=>r[0].startsWith('feature/'))},
    {title:'3 ramas fix/*',copy:'Correcciones concretas',color:'var(--red)',rows:rows.filter(r=>r[0].startsWith('fix/'))},
    {title:'1 rama refactor/*',copy:'Reorganización interna',color:'var(--purple)',rows:rows.filter(r=>r[0].startsWith('refactor/'))}
  ];
  const direct=new Set(['feature/interfaz','feature/MuestraDatos']);
  const cards=groups.map(group=>'<section class="branch-group" style="--group:'+group.color+'"><h3>'+esc(group.title)+'</h3><p>'+esc(group.copy)+'</p><div class="branch-list">'+group.rows.map(row=>'<span class="branch-pill '+(direct.has(row[0])?'direct':'')+'" title="'+esc(row[1])+'">'+esc(row[0])+(direct.has(row[0])?'<b class="direct-tag">main</b>':'')+'</span>').join('')+'</div></section>').join('');
  return '<div class="branch-map"><div class="branch-intro"><p>El equipo separó funcionalidades, correcciones y reorganización en ramas de trabajo. El recorrido habitual pasó por <code>test</code> antes de llegar a <code>main</code>. Dos integraciones también llegaron directamente a <code>main</code>, por eso el gráfico distingue ambos caminos.</p><strong>16 ramas integradas</strong></div><div class="git-rails"><div class="git-rail main-rail"><span class="git-rail-name">main</span><div class="git-track"><span class="git-node"><i></i><small>base</small></span><span class="git-node"><i></i><small>PR directas</small></span><span class="git-node"><i></i><small>merge desde test</small></span><span class="git-node"><i></i><code>5b39324</code></span></div></div><div class="git-rail test-rail"><span class="git-rail-name">test</span><div class="git-track"><span class="git-node"><i></i><small>apertura</small></span><span class="git-node"><i></i><small>features y fixes</small></span><span class="git-node"><i></i><small>112 pruebas</small></span><span class="git-node"><i></i><small>integración final</small></span></div></div></div><div class="branch-groups">'+cards+'</div><p class="branch-note"><b>Cómo leerlo:</b> cada tarjeta representa una rama real del repositorio. Las tarjetas verdes con la etiqueta <b>main</b> señalan integraciones directas. El gráfico resume el flujo predominante y no pretende reconstruir la posición exacta de cada commit.</p><div class="branch-legend"><span><i style="--dot:var(--green)"></i>funcionalidad</span><span><i style="--dot:var(--red)"></i>corrección</span><span><i style="--dot:var(--purple)"></i>refactor</span><span><i style="--dot:var(--blue)"></i>rama de validación</span></div></div>';
}
$('branches').onclick=()=>modal('Árbol de trabajo del repositorio',branchTreeHtml());
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){modal('Pantalla completa','<p>Utiliza el botón verde de la ventana del navegador para entrar en pantalla completa.</p>')}};
$('timer-toggle').onclick=()=>{running=!running;lastTick=Date.now();$('timer-toggle').textContent=running?'Pausar':'Continuar'};$('timer-reset').onclick=()=>{elapsed=0;running=false;$('clock').textContent='00:00';$('timer-toggle').textContent='Iniciar ensayo';$('clock').classList.remove('over')};setInterval(()=>{let now=Date.now();if(running)elapsed+=(now-lastTick)/1000;lastTick=now;let s=Math.floor(elapsed);$('clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');$('clock').classList.toggle('over',s>600)},250);
window.addEventListener('keydown',e=>{if($('modal').open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const key=e.key.toLowerCase();if(['arrowright',' ','pagedown'].includes(key)){e.preventDefault();next()}else if(['arrowleft','pageup'].includes(key)){e.preventDefault();prev()}else if(key==='r'){step=0;render()}else if(key==='p'){document.body.classList.toggle('focus')}else if(key==='b')$('branches').click();else if(key==='f')$('fullscreen').click();else if(key==='home'){index=0;step=0;render()}else if(key==='end'){index=13;step=2;render()}});
window.addEventListener('storage',e=>{if(e.key!==channel)return;try{const d=JSON.parse(e.newValue);if(!d || d.time<=lastUpdate)return;if(Number.isInteger(d.index)&&d.index>=0&&d.index<14&&Number.isInteger(d.step)&&d.step>=0&&d.step<3){lastUpdate=d.time;index=d.index;step=d.step;render(false)}}catch(e){}});
function readHash(broadcast=false){const m=location.hash.match(/^#(\d+)(?:\/(\d+))?$/);if(m){index=Math.max(0,Math.min(13,+m[1]-1));step=Math.max(0,Math.min(2,+(m[2]||1)-1))}render(broadcast)}
window.addEventListener('hashchange',()=>readHash(false));if(presenter){document.body.classList.add('presenter');$('notes').hidden=false}readHash(false);

/* Interfaz didáctica inspirada en las referencias visuales del usuario. */
const MODERN_TITLES=[
  ['El sistema de un vistazo','El recorrido financiero','El recorrido de eventos'],
  ['Trabajo separado por ramas','Convergencia en test','Versión evaluable en main'],
  ['La fuente externa es variable','Una copia validada desacopla','El límite sigue siendo local'],
  ['Dos responsabilidades','CSV y RAM para consultar','SQLite para registrar'],
  ['Dos fuentes distintas','Descarga incremental','Una muestra reproducible'],
  ['Staging aísla la descarga','Validar antes de publicar','El puntero cambia al final'],
  ['FastAPI define el contrato','Persistir antes de confirmar','El error permite reintentar'],
  ['Estado actual local','Propuesta de una VM','Contenedor y CI como evolución'],
  ['Dos versiones financieras','Una clave compuesta','Duplicado frente a conflicto'],
  ['Tres tipos de acceso','Autenticación y autorización','La firma no cifra'],
  ['RAM por proceso','SQLite concentra escrituras','Compartir el estado'],
  ['Explorar empresas','Simular Buy and Hold','Medir retorno y riesgo'],
  ['Entrada reproducible','Diez sesiones comunes','Resultado de la muestra'],
  ['Evidencia automatizada','Señales sin observabilidad','Desplegar y medir']
];
const MODERN_KEYS=[
  'La exposición sigue el dato desde la fuente hasta la pantalla.',
  'El diagrama resume el flujo predominante; el anexo conserva el detalle.',
  'La API nunca consulta Yahoo durante una petición del usuario.',
  'Los precios no están almacenados en SQLite.',
  'La muestra de cinco empresas no representa el dataset completo.',
  'El 95 % mide cobertura de símbolos, no exactitud financiera absoluta.',
  'La confirmación 202 llega solamente después de guardar.',
  'La infraestructura cloud se presenta como propuesta, no como despliegue.',
  'Es idempotencia local, no ejecución exactamente una vez distribuida.',
  'HMAC aporta autenticidad e integridad, pero no cifra.',
  'Replicar la API exige externalizar primero el estado.',
  'La cartera es determinista; no usa predicción ni entrenamiento.',
  'Diez sesiones demuestran el cálculo, no una estrategia robusta.',
  'Las pruebas verifican el proyecto; no certifican producción.'
];
const MODERN_EXPLAINS=[
  ['La ingesta trabaja fuera de la consulta del usuario. Esto evita que cada pantalla dependa de una descarga nueva desde Yahoo Finance.','Los CSV publicados forman una versión estable. FastAPI los carga en memoria y entrega al navegador datos que ya han pasado los controles.','Los eventos siguen un camino distinto. FastAPI valida el mensaje y lo guarda en SQLite, mientras los precios permanecen en CSV y memoria.'],
  ['Cada rama concentra un cambio concreto. Esa separación facilita revisar el código sin mezclar funcionalidades, correcciones y reorganización interna.','La mayoría de los cambios se integra primero en test. Allí se comprueba que las piezas funcionan juntas antes de actualizar la rama principal.','Main representa la versión evaluable. El árbol de ramas también señala las integraciones directas para no presentar un flujo más uniforme de lo que fue.'],
  ['Yahoo Finance puede tardar, limitar peticiones o no responder. El servicio de consulta evita depender de esas condiciones durante cada visita.','La aplicación sirve la última versión que completó la validación. Una descarga fallida no sustituye automáticamente unos datos que ya funcionaban.','Esta protección cubre los fallos de la fuente durante la ingesta. El servidor local y su disco continúan siendo puntos únicos de fallo.'],
  ['El proyecto separa datos financieros y eventos porque tienen usos y ciclos de vida distintos. La separación también aclara qué componente falla.','Los CSV conservan la publicación financiera. La API los carga en RAM para reducir lecturas repetidas cuando el usuario consulta empresas o precios.','SQLite registra eventos y llamadas. No contiene el histórico financiero, una distinción importante para entender la arquitectura y sus límites.'],
  ['Wikipedia aporta la lista de símbolos del índice. Yahoo Finance aporta precios ajustados y fundamentales mediante la librería yfinance.','La descarga continúa desde las fechas guardadas y trabaja por lotes. Las pausas y reintentos reducen el impacto de los límites externos.','El repositorio incluye cinco empresas y cincuenta precios para repetir la demostración. Esa muestra no equivale a todo el S&P 500.'],
  ['Staging recibe la descarga antes de que pueda verla la API. Una descarga incompleta queda aislada y no altera la versión publicada.','La validación comprueba símbolos, fechas, cierres positivos, volúmenes y duplicados. El umbral del 95 % mide cobertura de símbolos.','Current.json cambia solamente cuando la nueva versión supera los controles. Si falla, el puntero conserva la publicación anterior.'],
  ['FastAPI define las rutas, los datos de entrada y las respuestas. Uvicorn ejecuta ese servicio como un único proceso de aplicación.','El webhook valida primero y escribe después. La respuesta 202 confirma que el evento ya quedó almacenado en SQLite.','Si SQLite no puede guardar el evento, la API responde 503. El emisor puede reintentar sin asumir que el mensaje quedó persistido.'],
  ['El estado verificable del repositorio corresponde a una ejecución local con Python y Uvicorn. No existe un despliegue cloud documentado.','Una primera evolución razonable utiliza una VM, HTTPS, disco persistente y una tarea programada para la ingesta.','El contenedor fija el entorno y la integración continua ejecuta pruebas. Estas mejoras no eliminan por sí solas los límites de RAM y SQLite.'],
  ['La aplicación conserva dos publicaciones financieras. La anterior permite volver atrás si la versión nueva presenta un problema.','Cada evento combina origen e identificador. El hash del contenido permite comparar un reenvío con lo que ya está guardado.','Un hash igual indica duplicado y evita otra fila. Un contenido distinto con la misma clave produce conflicto 409.'],
  ['Las consultas financieras son públicas. Las tareas administrativas y los webhooks necesitan controles distintos porque permiten acciones diferentes.','La API key identifica al usuario administrativo. El rol decide si puede leer eventos o ejecutar operaciones reservadas al administrador.','HMAC comprueba que el cuerpo no cambió y que procede de quien comparte el secreto. HTTPS sigue siendo necesario para cifrar el transporte.'],
  ['Cada proceso de FastAPI cargaría su propia copia de los datos en RAM. Añadir réplicas aumenta memoria antes de resolver el estado compartido.','SQLite concentra las escrituras y las serializa. El registro de cada consulta puede convertirse en contención cuando aumenta el tráfico.','Para escalar, los eventos podrían pasar a PostgreSQL y los CSV a almacenamiento compartido. La decisión debe apoyarse en métricas de carga.'],
  ['El explorador permite localizar empresas, filtrar sectores y consultar series históricas sin ejecutar una descarga nueva.','El simulador reparte el capital según los pesos y compra en la primera sesión común. Después mantiene las cantidades iniciales.','El resultado incluye rentabilidad, volatilidad y máxima caída. El cálculo usa datos históricos y no contiene un modelo predictivo.'],
  ['La entrada fija capital, pesos, empresas y fechas. Con los mismos datos publicados, el cálculo debe devolver el mismo resultado.','La cartera utiliza las diez sesiones disponibles para Apple y Microsoft dentro del intervalo de la muestra.','El capital termina en 9.626,47 USD, con una rentabilidad del -3,74 %. El periodo corto demuestra reproducibilidad, no calidad de inversión.'],
  ['Las 112 pruebas revisan contratos, validaciones y casos de error del proyecto. Su valor principal consiste en detectar cambios que rompen comportamiento existente.','Health, eventos e ingestas ofrecen señales básicas. Aún faltan métricas de latencia, memoria, errores y uso de disco.','El siguiente paso consiste en desplegar una versión medible y observarla bajo carga antes de elegir una arquitectura más compleja.']
];
const MODERN_SECTIONS=[
  {name:'Marc Joan · recorrido del dato',start:0,end:4},
  {name:'Francisco · servicio y cloud',start:5,end:7},
  {name:'Álvaro · estado y seguridad',start:8,end:10},
  {name:'Francesc · uso y evidencia',start:11,end:13}
];
const MODERN_SHORT=['Proyecto','Ramas','Problema','Arquitectura','Origen','Calidad','API y eventos','Cloud','Persistencia','Seguridad','Escalado','Explorador','Simulación','Cierre'];
const MODERN_THEME={
  'Marc Joan':['#668b6a','#dce7d3'],
  'Francisco':['#557da2','#d9e4ed'],
  'Álvaro':['#766b9f','#e2ddef'],
  'Francesc':['#c77d45','#f1dfca']
};
let animationPaused=false;
const legacyRender=render;

function modernSentences(text){
  return text.match(/[^.!?]+[.!?]+/g)||[text];
}
function modernCopy(slideText,stage){
  const sentences=modernSentences(slideText);
  const size=Math.max(1,Math.ceil(sentences.length/3));
  const start=Math.min(stage*size,sentences.length-1);
  const end=stage===2?sentences.length:Math.min(start+size,sentences.length);
  return sentences.slice(start,end).join(' ').trim();
}
function modernSection(){
  return MODERN_SECTIONS.find(function(section){return index>=section.start&&index<=section.end;})||MODERN_SECTIONS[0];
}
function modernTheme(speaker){
  const colors=MODERN_THEME[speaker]||MODERN_THEME['Marc Joan'];
  document.documentElement.style.setProperty('--speaker',colors[0]);
  document.documentElement.style.setProperty('--speaker-soft',colors[1]);
}
function modernTimeline(){
  const section=modernSection();
  $('timeline-title').textContent=section.name.toUpperCase();
  $('timeline-count').textContent='Escena '+(index-section.start+1)+' de '+(section.end-section.start+1);
  const buttons=[];
  for(let i=section.start;i<=section.end;i++){
    buttons.push('<button class="'+(i===index?'active':'')+'" data-slide="'+i+'" title="'+esc(SLIDES[i].title)+'"><span>'+(i+1)+'</span>'+esc(MODERN_SHORT[i])+'</button>');
  }
  $('timeline').style.setProperty('--scene-count',buttons.length);
  $('timeline').innerHTML=buttons.join('');
  $('timeline').querySelectorAll('button').forEach(function(button){button.onclick=function(){index=Number(button.dataset.slide);step=0;render();};});
}
render=function(broadcast=true){
  const slide=SLIDES[index];
  modernTheme(slide.speaker);
  $('section-number').textContent=String(index+1).padStart(2,'0');
  $('category').textContent=slide.category;
  $('speaker').textContent=slide.speaker;
  $('title').textContent=slide.title;
  $('deck-subtitle').textContent=slide.items.slice(0,3).join('  /  ');
  $('duration-badge').textContent=slide.duration+' s';
  $('number').textContent=String(index+1).padStart(2,'0')+' / 14';
  $('scene').innerHTML=scene(index+1);
  const labels=['ENTRADA','PROCESO','RESULTADO'];
  $('hud').innerHTML=slide.items.slice(0,3).map(function(item,i){return '<div class="hud-item '+(i===step?'active':'')+'"><span>'+labels[i]+'</span><strong>'+esc(item)+'</strong></div>';}).join('');
  $('guide-step').textContent='PASO '+(step+1)+' / 3';
  $('guide-label').textContent=['CONTEXTO','RECORRIDO','LÍMITE'][step];
  $('guide-title').textContent=MODERN_TITLES[index][step];
  $('guide-copy').textContent=modernCopy(slide.notes,step);
  $('guide-explain').textContent=MODERN_EXPLAINS[index][step];
  $('stage-focus').textContent=MODERN_TITLES[index][step];
  $('key-idea').textContent=MODERN_KEYS[index];
  $('legend').innerHTML='<span class="legend-item" style="--legend:#c77d45">Ingesta</span><span class="legend-item" style="--legend:#557da2">Servicio</span><span class="legend-item" style="--legend:#766b9f">Almacenamiento</span><span class="legend-item" style="--legend:#668b6a">Interfaz</span>';
  $('github-cta').classList.toggle('visible',index===13&&step===2);
  $('prev').disabled=index===0&&step===0;
  $('next').disabled=index===13&&step===2;
  $('next').textContent=step<2?'Siguiente paso →':index<13?'Siguiente escena →':'Final';
  $('progress').style.width=((index*3+step+1)/42*100)+'%';
  $('pause').textContent=animationPaused?'▶ Continuar':'Ⅱ Pausa';
  document.body.classList.toggle('anim-paused',animationPaused);
  document.querySelectorAll('#nav button').forEach(function(button,i){button.classList.toggle('active',i===index);button.setAttribute('aria-current',i===index?'step':'false');});
  $('notes-title').textContent=slide.speaker+' · '+slide.duration+' segundos';
  $('script').textContent=slide.notes;
  $('branch').textContent=slide.branch.replace(/\*\*/g,'');
  $('visual').textContent=slide.visual;
  modernTimeline();
  document.title=(index+1)+' · '+slide.title+' | S&P 500';
  history.replaceState(null,'','#'+(index+1)+'/'+(step+1));
  if(animationPaused){const svg=$('scene').querySelector('svg');if(svg&&svg.pauseAnimations)svg.pauseAnimations();}
  if(broadcast){try{lastUpdate=Math.max(Date.now(),lastUpdate+1);localStorage.setItem(channel,JSON.stringify({index:index,step:step,time:lastUpdate}));}catch(error){}}
};

$('replay').onclick=function(){render(false);};
$('pause').onclick=function(){
  animationPaused=!animationPaused;
  const svg=$('scene').querySelector('svg');
  if(svg){if(animationPaused&&svg.pauseAnimations)svg.pauseAnimations();if(!animationPaused&&svg.unpauseAnimations)svg.unpauseAnimations();}
  render(false);
};
render(false);
