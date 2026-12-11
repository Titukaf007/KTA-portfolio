(()=>{
const $=s=>document.querySelector(s),cv=$('#cv'),cx=cv.getContext('2d');
const A=a=>`rgba(143,214,196,${a})`,I=a=>`rgba(239,233,223,${a})`,TAU=6.2832;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,R,mx,my,t=0,scene=0,run=true,G=[],cols=[],nn,links=[],pulses=[],fl;
const rnd=Math.random;
/* menu */
const root=document.documentElement;
/* clock */
const clk=()=>{try{$('#clk').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Lagos'}).format(new Date())}catch(e){}};clk();setInterval(clk,30000);
/* sizing + scene data */
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
const wide=W>760;mx=wide?W*.66:W*.5;my=wide?H*.5:H*.44;R=Math.min(wide?H*.34:W*.34,300);
G=[];const N=wide?720:480;for(let i=0;i<N;i++){const y=1-2*i/(N-1),r=Math.sqrt(1-y*y),th=i*2.39996;G.push([Math.cos(th)*r,y,Math.sin(th)*r])}
const n=Math.max(2,Math.round(W/320));cols=[];for(let i=0;i<n;i++)cols.push({x:(i+.15)*W/n,sp:14+rnd()*22,off:rnd()*900,o:i*3});
const L=[3,5,6,5,2];nn=[];links=[];L.forEach((c,l)=>{nn[l]=[];for(let i=0;i<c;i++)nn[l].push({x:mx+(l-2)*R*.68,y:my+(i-(c-1)/2)*R*.34,p:rnd()*6})});
for(let l=0;l<4;l++)nn[l].forEach(a=>nn[l+1].forEach(b=>links.push([a,b])));
pulses=[];for(let i=0;i<30;i++)pulses.push({k:(rnd()*links.length)|0,p:rnd(),s:.004+rnd()*.007});
const s=Math.min(1,W*.42/280),P=[[-250,0,'Trigger'],[-110,-105,'Ingest'],[-110,105,'Validate'],[40,0,'Model'],[190,-105,'Route'],[190,105,'Notify']];
fl={s,n:P.map(p=>({x:mx+p[0]*s+(wide?0:-0),y:my+p[1]*s,l:p[2]})),e:[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5]],pk:[]};
fl.e.forEach((e,i)=>{fl.pk.push({e:i,p:rnd()},{e:i,p:rnd()})});}
const ll=(la,lo)=>{la*=.017453;lo*=.017453;return[Math.cos(la)*Math.sin(lo),-Math.sin(la),Math.cos(la)*Math.cos(lo)]};
/* scenes */
function globe(){const a=t*.22,ca=Math.cos(a),sa=Math.sin(a),tl=.42,ct=Math.cos(tl),st=Math.sin(tl);
const P=([x,y,z])=>{const X=x*ca+z*sa;let Z=-x*sa+z*ca;const Y=y*ct-Z*st;Z=y*st+Z*ct;return[X,Y,Z]};
cx.strokeStyle=I(.16);cx.lineWidth=1;cx.beginPath();cx.arc(mx,my,R,0,TAU);cx.stroke();
G.forEach(p=>{const[X,Y,Z]=P(p);if(Z<-.04)return;cx.fillStyle=I(.1+.55*Z);cx.beginPath();cx.arc(mx+X*R,my+Y*R,.7+Z*1.2,0,TAU);cx.fill()});
const[zx,zy,zz]=P(ll(9.1,8.7));if(zz>0){const px=mx+zx*R,py=my+zy*R;cx.fillStyle=A(.95);cx.beginPath();cx.arc(px,py,3.5,0,TAU);cx.fill();for(let k=0;k<2;k++){const q=((t*.6+k*.5)%1);cx.strokeStyle=A(.7*(1-q));cx.beginPath();cx.arc(px,py,4+q*34,0,TAU);cx.stroke()}}
[[1.5,.36,-.5,.45],[1.7,.5,.75,-.3],[1.35,.28,1.9,.62]].forEach((o,i)=>{const rx=o[0]*R,ry=o[1]*R;cx.strokeStyle=I(.1);cx.beginPath();cx.ellipse(mx,my,rx,ry,o[2],0,TAU);cx.stroke();
const u=t*o[3]+i*2.1,x=rx*Math.cos(u),y=ry*Math.sin(u),c=Math.cos(o[2]),s=Math.sin(o[2]),X=mx+x*c-y*s,Y=my+x*s+y*c;
cx.fillStyle=A(.18);cx.beginPath();cx.arc(X,Y,9,0,TAU);cx.fill();cx.fillStyle=A(1);cx.beginPath();cx.arc(X,Y,2.6,0,TAU);cx.fill()})}
const SN=['const map = await geo.load("region.tif");','def classify(raster, model):','import { render } from "./ui";','function transform(x, y, datum) {','  return molodensky(x, y, z);','async function deploy() {','  await pipeline.run(stages);','}','const ndvi = (nir - red) / (nir + red);','export default App;','class Surveyor extends Tool {','  const grid = utm.project(pt);'];
const KW=/^(const|def|import|function|async|export|class)$/;
function code(){cx.font='12px "JetBrains Mono",monospace';cols.forEach((c,i)=>{const L=H+40;for(let k=0;k<34;k++){const y=(((k*26-t*c.sp+c.off)%L)+L)%L-20,f=Math.max(0,Math.min(1,y/H)),a=.55*Math.pow(Math.sin(Math.PI*f),2),s=SN[(k+c.o)%SN.length],w=s.trim().split(' ')[0],ind=s.length-s.trimStart().length;
if(KW.test(w)){cx.fillStyle=A(a);cx.fillText(w,c.x+ind*7.2,y);cx.fillStyle=I(a*.75);cx.fillText(s.slice(ind+w.length),c.x+(ind+w.length)*7.2,y)}else{cx.fillStyle=I(a*.75);cx.fillText(s,c.x,y)}}});
cx.fillStyle=A(.12+.06*Math.sin(t*2));cx.font=`italic ${R*1.1}px "Bodoni Moda",serif`;cx.textAlign='center';cx.fillText('</>',mx,my+R*.35);cx.textAlign='left'}
function ai(){cx.lineWidth=1;links.forEach(([a,b])=>{cx.strokeStyle=I(.09);cx.beginPath();cx.moveTo(a.x,a.y+Math.sin(t+a.p)*4);cx.lineTo(b.x,b.y+Math.sin(t+b.p)*4);cx.stroke()});
pulses.forEach(p=>{p.p+=p.s;if(p.p>1){p.p=0;p.k=(rnd()*links.length)|0}const[a,b]=links[p.k],x=a.x+(b.x-a.x)*p.p,y=a.y+Math.sin(t+a.p)*4+(b.y+Math.sin(t+b.p)*4-a.y-Math.sin(t+a.p)*4)*p.p;cx.fillStyle=A(.9);cx.beginPath();cx.arc(x,y,2.2,0,TAU);cx.fill();cx.fillStyle=A(.15);cx.beginPath();cx.arc(x,y,7,0,TAU);cx.fill()});
nn.forEach(l=>l.forEach(n=>{const y=n.y+Math.sin(t+n.p)*4,g=.5+.5*Math.sin(t*1.4+n.p);cx.fillStyle=A(.08+.12*g);cx.beginPath();cx.arc(n.x,y,13,0,TAU);cx.fill();cx.fillStyle='#24221f';cx.strokeStyle=A(.5+.5*g);cx.beginPath();cx.arc(n.x,y,6,0,TAU);cx.fill();cx.stroke()}))}
function flow(){const s=fl.s,w=84*s+22,h=34*s+10;cx.font=`${Math.max(10,12*s)}px "JetBrains Mono",monospace`;cx.textAlign='center';
const B=(e,u)=>{const a=fl.n[e[0]],b=fl.n[e[1]],x0=a.x+w/2,x1=b.x-w/2,dx=(x1-x0)/2,m=1-u;return[m*m*m*x0+3*m*m*u*(x0+dx)+3*m*u*u*(x1-dx)+u*u*u*x1,m*m*m*a.y+3*m*m*u*a.y+3*m*u*u*b.y+u*u*u*b.y]};
fl.e.forEach(e=>{const a=fl.n[e[0]],b=fl.n[e[1]],x0=a.x+w/2,x1=b.x-w/2,dx=(x1-x0)/2;cx.strokeStyle=I(.18);cx.beginPath();cx.moveTo(x0,a.y);cx.bezierCurveTo(x0+dx,a.y,x1-dx,b.y,x1,b.y);cx.stroke()});
fl.pk.forEach(p=>{p.p=(p.p+.0045)%1;const[x,y]=B(fl.e[p.e],p.p);cx.fillStyle=A(.2);cx.beginPath();cx.arc(x,y,8,0,TAU);cx.fill();cx.fillStyle=A(1);cx.beginPath();cx.arc(x,y,2.8,0,TAU);cx.fill()});
fl.n.forEach((n,i)=>{const g=.5+.5*Math.sin(t*1.6+i*1.1);cx.fillStyle='#2b2825';cx.strokeStyle=A(.3+.45*g);cx.beginPath();cx.roundRect(n.x-w/2,n.y-h/2,w,h,h/2);cx.fill();cx.stroke();cx.fillStyle=I(.85);cx.fillText(n.l,n.x,n.y+4)});cx.textAlign='left'}
const S=[globe,code,ai,flow];
function loop(){if(run&&!reduce){t+=.016;cx.clearRect(0,0,W,H);S[scene]()}requestAnimationFrame(loop)}
var rdy=false,curSec='top';
/* slider */
const D=[['Geospatial Intelligence','Earth, satellites and spatial data, read as decisions.'],['Software Development','Interfaces and systems crafted with precision.'],['Artificial Intelligence','Intelligent systems that learn from the ground up.'],['Automation','Connected workflows that run themselves.']];
const bars=[...document.querySelectorAll('#bars button')];let cur=0,timer;
function go(i,first){cur=(i+4)%4;clearTimeout(timer);bars.forEach((b,k)=>{b.classList.remove('on');void b.offsetWidth;if(k===cur&&!reduce)b.classList.add('on');b.firstChild.style.right=k<cur?'0':''});
const sw=()=>{scene=cur;cv.style.opacity=1;if(reduce){t=1;cx.clearRect(0,0,W,H);S[scene]()}};
if(first)sw();else{cv.style.opacity=0;setTimeout(sw,550)}
$('#sn').textContent='0'+(cur+1)+' / 04';if(rdy)dyn();$('#st').textContent=D[cur][0];$('#sd').textContent=D[cur][1];const sc=$('#sc');sc.classList.remove('swap');void sc.offsetWidth;sc.classList.add('swap');
if(!reduce)timer=setTimeout(()=>go(cur+1),7000)}
bars.forEach((b,i)=>b.onclick=()=>go(i));$('#nx').onclick=()=>go(cur+1);$('#pv').onclick=()=>go(cur-1);
new IntersectionObserver(e=>{run=e[0].isIntersecting},{threshold:0}).observe($('.hero'));
addEventListener('resize',()=>{size();if(reduce){cx.clearRect(0,0,W,H);S[scene]()}});
document.fonts&&document.fonts.ready.then(()=>{});
size();go(0,true);loop();

/* data, pages, auth, admin */
const SB_CFG={url:'https://osxbhxskgcanfoscjakj.supabase.co',key:'sb_publishable_gFdFp7W-pS0akpGFpfrOxg_ltkZOoeW'}; // paste your Supabase project URL and anon key here
const sb=(SB_CFG.url&&SB_CFG.key&&window.supabase)?window.supabase.createClient(SB_CFG.url,SB_CFG.key):null;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https?:\/\//i.test(u||'')?u:'';
const AREAS={
geospatial:{n:'01',t:'Geospatial Intelligence',d:'GIS, remote sensing and spatial analysis — turning geographic data into decisions.'},
software:{n:'02',t:'Software Development',d:'Web tools and platforms built with clean interfaces and dependable logic.'},
ai:{n:'03',t:'AI & Automation',d:'Applied machine learning, GeoAI and automated workflows that learn from data and run on their own.'},
hacking:{n:'04',t:'Ethical Hacking',d:'Security fundamentals, vulnerability assessment and responsible testing.'},
blockchain:{n:'05',t:'Blockchain',d:'Smart contracts, decentralised applications and Web3 tooling.'}};
const keys=Object.keys(AREAS),base=document.title;
const P=(area,name,description,tag,url='')=>({id:'d-'+name,area,name,description,tag,url});
const DATA={projects:[
P('geospatial','N-FIRIS','Fibre-optic infrastructure vulnerability mapping across Nigeria.','Python GIS'),
P('geospatial','Lekki Vulnerability','Environmental vulnerability analysis using NDVI, NDWI and land surface temperature.','Remote sensing'),
P('geospatial','EcoFlood Intelligence','A WebGIS prototype for flood-vulnerability research.','WebGIS'),
P('geospatial','Emergency Services Mapping','Mapping emergency facilities and road networks for urban response.','GIS'),
P('geospatial','DEM Terrain Analysis','Terrain modelling and slope analysis in pure Python.','Terrain'),
P('software','NigeriaGeo Pro','Geodetic coordinate transformation for Nigerian datums and UTM belts.','Web tool'),
P('software','Surveyor’s Toolkit','Browser-based surveying calculations for the field and the classroom.','Platform')],
set:{"tg": "Software developer and geospatial professional — building considered, intelligent technology from the ground up.", "about": "I’m a software developer and geospatial professional based in Nigeria. I build tools that turn spatial data into clear decisions — from geodetic coordinate transformation to GeoAI — with an eye for precision, craft and the details people rarely see.", "photo": "", "journey": "2026 | AI & Automation | Graduate of the TS Academy AI and Automation course, Phoenix cohort.\n2025 | BTech, Surveying & Geoinformatics | Federal University of Technology, Minna, Niger State.\nIndustrial training | Aeronautical Information Services | Nigerian Airspace Management Agency at the National College of Aviation Technology — aeronautical spatial data, validation and documentation.", "disc": "Geospatial Intelligence | GIS, remote sensing, geodesy and spatial analysis — Python-driven workflows for mapping, terrain and vulnerability studies.\nSoftware Development | Clean, responsive web interfaces and dependable back-ends, from TypeScript front ends to Python and Node.js services.\nAI & Automation | Applied machine learning and GeoAI, joined with automated pipelines and workflows that validate, process and deliver data on their own.\nBlockchain | Smart contracts and decentralised applications, built with security and transparency in mind.\nEthical Hacking | Security testing and vulnerability assessment, done responsibly to make systems safer.", "skills_geo": "Geodesy & datum transformation, GIS & WebGIS, Remote sensing, Terrain & DEM analysis, Python GIS, GeoAI, QGIS", "skills_sw": "Python, TypeScript, JavaScript, Node.js, React, Next.js, Flask, FastAPI, Tailwind CSS, Vite, HTML & CSS, PostgreSQL, Supabase, Docker, Linux, Git & GitHub, Vercel", "skills_ai": "Machine learning, GeoAI, TensorFlow, PyTorch, Pandas, NumPy, Workflow automation, n8n, Data pipelines", "skills_sec": "Security fundamentals, Vulnerability assessment, Web application security, Kali Linux, Wireshark, Burp Suite, Responsible disclosure", "skills_chain": "Solidity, Ethereum, Smart contracts, Web3", "cv_geo": "", "cv_sw": "", "email": "ajiguabomkafewo@gmail.com", "li": "https://www.linkedin.com/in/kafewo-ajiguabom-titus-9294b2334", "gh1": "https://github.com/Ajigu777", "gh2": "https://github.com/Titukaf007", "wa": "https://wa.me/2349027110285", "x": "https://x.com/", "cap_t0": "Geospatial Intelligence", "cap_d0": "Earth, satellites and spatial data, read as decisions.", "cap_t1": "Software Development", "cap_d1": "Interfaces and systems crafted with precision.", "cap_t2": "Artificial Intelligence", "cap_d2": "Intelligent systems that learn from the ground up.", "cap_t3": "Automation", "cap_d3": "Connected workflows that run themselves.", "ph_s0": "Mapping the world", "ph_s1": "Shipping clean code", "ph_s2": "Teaching machines to see", "ph_s3": "Automating the routine", "ph_about": "The person behind the code", "ph_journey": "Learning in the field", "ph_expertise": "Five disciplines, one practice", "ph_skills": "Tools of the trade", "ph_work": "Built with precision", "ph_contact": "Let’s build something", "ph_geospatial": "Reading the Earth", "ph_software": "Code with craft", "ph_ai": "Intelligence that runs itself", "ph_hacking": "Securing what we build", "ph_blockchain": "Trust, decentralised", "wa_msg": "Hello Titus, I found your website and would like to talk."}};
const cnt=k=>DATA.projects.filter(p=>p.area===k).length;
const cardsHTML=ks=>ks.map(k=>{const a=AREAS[k],c=cnt(k);return `<a class="card" href="#${k}"><span class="mono">${a.n}</span><div><h3>${esc(a.t)}</h3><p>${esc(a.d)}</p></div><div class="cf"><span class="mono">${c?c+(c>1?' projects':' project'):'Coming soon'}</span><i>→</i></div></a>`}).join('');
const SLUG={'python':'python','flask':'flask','javascript':'javascript','node.js':'nodedotjs','react':'react','vite':'vite','tailwind css':'tailwindcss','html & css':'html5','git & github':'github','git':'git','github':'github','qgis':'qgis','arcgis':'arcgis','supabase':'supabase','solidity':'solidity','ethereum':'ethereum','docker':'docker','postgresql':'postgresql','tensorflow':'tensorflow','pytorch':'pytorch','pandas':'pandas','numpy':'numpy','kali linux':'kalilinux','wireshark':'wireshark','burp suite':'portswigger','vercel':'vercel','linux':'linux','n8n':'n8n','typescript':'typescript','next.js':'nextdotjs','fastapi':'fastapi','mongodb':'mongodb'};
const GI={geo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',sw:'<path d="m8 8-5 4 5 4"/><path d="m16 8 5 4-5 4"/>',ai:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',sec:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',chain:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'};
const DK=['github','nextdotjs','vercel','flask','ethereum','solidity','linux','pandas','express'],LM=matchMedia('(prefers-color-scheme: light)').matches;
const lines=t=>(t||'').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]);
function paint(){const s=DATA.set;$('#tg').textContent=s.tg;$('#ablead').textContent=s.about;
if(safe(s.photo))$('#ph').src=s.photo;
D.forEach((d,i)=>{d[0]=s['cap_t'+i]||d[0];d[1]=s['cap_d'+i]||d[1]});$('#st').textContent=D[cur][0];$('#sd').textContent=D[cur][1];
$('#disc').innerHTML=lines(s.disc).map((a,i)=>`<div class="pill"><span class="mono">${String(i+1).padStart(2,'0')}</span><h3>${esc(a[0])}</h3><p>${esc(a[1]||'')}</p></div>`).join('');
$('#tl').innerHTML=lines(s.journey).map(a=>`<div><span class="mono">${esc(a[0])}</span><h3>${esc(a[1]||'')}</h3><p>${esc(a[2]||'')}</p></div>`).join('');
$('#sk').innerHTML=[['Geospatial','skills_geo','geo'],['Software','skills_sw','sw'],['AI & Automation','skills_ai','ai'],['Security','skills_sec','sec'],['Blockchain','skills_chain','chain']].map(([l,k,g])=>`<div class="sg"><span class="mono">${esc(l)}</span><div>${(s[k]||'').split(',').map(x=>x.trim()).filter(Boolean).map(x=>`<span class="tool"><span class="ti" data-s="${esc(SLUG[x.toLowerCase()]||'')}"><svg viewBox="0 0 24 24" aria-hidden="true">${GI[g]}</svg></span>${esc(x)}</span>`).join('')}</div></div>`).join('');
document.querySelectorAll('.ti[data-s]').forEach(el=>{const sl=el.dataset.s;if(!sl)return;const im=new Image();im.alt='';im.onload=()=>{el.textContent='';el.appendChild(im)};im.src='https://cdn.simpleicons.org/'+sl+(DK.includes(sl)&&!LM?'/efe9df':'')});
{const w=safe(s.wa),f=$('#wa-fab');f.hidden=!w;if(w)f.href=w+(/wa\.me/.test(w)&&!w.includes('?')&&s.wa_msg?'?text='+encodeURIComponent(s.wa_msg):'')}
$('#c-mail').href='mailto:'+s.email;[['c-li','li'],['c-gh1','gh1'],['c-gh2','gh2'],['c-wa','wa'],['c-x','x']].forEach(([i,k])=>{$('#'+i).href=safe(s[k])||'#contact'});
[['cv-geo','cv_geo','Geospatial CV'],['cv-sw','cv_sw','Software & AI CV']].forEach(([i,k,l])=>{const a=$('#'+i),u=safe(s[k]);a.classList.toggle('off',!u);if(u){a.href=u;a.target='_blank';a.rel='noopener';a.setAttribute('download','');a.textContent=l+' ↓'}else{a.removeAttribute('href');a.removeAttribute('target');a.textContent=l+' — soon'}});
$('#cards').innerHTML=cardsHTML(keys);const h=location.hash.slice(1);if(AREAS[h])renderArea(h);dyn()}
function dyn(){if(!rdy)return;const h=location.hash.slice(1),k=AREAS[h]?h:(!curSec||curSec==='top'?'s'+cur:curSec),t=DATA.set['ph_'+k],b=$('#dtx');if(t&&b.textContent!==t){b.textContent=t;b.classList.remove('swap');void b.offsetWidth;b.classList.add('swap')}}
function renderArea(k){const a=AREAS[k],ps=DATA.projects.filter(p=>p.area===k);$('#avn').textContent=a.n+' — Field';$('#avt').textContent=a.t;$('#avd').textContent=a.d;
$('#avl').className='pgrid';
$('#avl').innerHTML=ps.length?ps.map((p,i)=>`<article class="pc"><div class="pm"><span class="mono">${String(i+1).padStart(2,'0')}</span>${p.tag?`<i class="tg">${esc(p.tag)}</i>`:''}</div><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>${safe(p.url)?`<a class="lk" href="${esc(safe(p.url))}" target="_blank" rel="noopener">Open project ↗</a>`:'<span class="lk off">Link soon</span>'}</article>`).join(''):'<article class="pc soon"><div class="pm"><span class="mono">—</span></div><h3>New work in progress</h3><p>Projects in this field are being prepared and will appear here soon.</p></article>';
$('#avo').innerHTML=cardsHTML(keys.filter(x=>x!==k));document.title=a.t+' — Kafewo Ajiguabom Titus'}
async function load(){if(!sb)return;try{const[p,st]=await Promise.all([sb.from('projects').select('*').order('created_at'),sb.from('site_settings').select('*')]);if(!p.error&&p.data)DATA.projects=p.data;if(!st.error&&st.data)st.data.forEach(r=>{DATA.set[r.key]=r.value})}catch(e){}paint()}
/* tab bar highlight */
const TS={top:'top',about:'about',journey:'about',expertise:'skills',skills:'skills',work:'work',contact:'contact'},tl=[...document.querySelectorAll('#tb a')];
function act(){let sec='',tab='';if(!document.body.classList.contains('inarea')){sec='top';tab='top';Object.keys(TS).forEach(id=>{const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.45){sec=id;tab=TS[id]}})}tl.forEach(a=>a.classList.toggle('on',a.dataset.t===tab));curSec=sec;dyn()}
addEventListener('scroll',()=>requestAnimationFrame(act),{passive:true});
/* router */
const PG=[];let wasPg=false;
async function route(){const h=location.hash.slice(1),a=AREAS[h],p=PG.includes(h);
document.body.classList.toggle('inarea',!!(a||p));document.body.dataset.pg=a?'area':p?h:'';
if(a)renderArea(h);
if(a||p){wasPg=true;scrollTo({top:0,behavior:'instant'});act();return}
document.title=base;if(wasPg){wasPg=false;size()}
const el=h&&document.getElementById(h);if(el)setTimeout(()=>el.scrollIntoView(),30);act()}
addEventListener('hashchange',route);paint();rdy=true;load();route();
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
})();
