(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ===== configuration ===== */
const SB_CFG={url:'https://osxbhxskgcanfoscjakj.supabase.co',key:'sb_publishable_gFdFp7W-pS0akpGFpfrOxg_ltkZOoeW'};      // paste your Supabase project URL and anon key here
const REQUIRE_MFA=true;            // editing stays locked until two-step login is set up
const IDLE_MIN=15;                 // automatic sign-out after this many idle minutes
const MAX_TRIES=5;                 // failed sign-ins before a temporary lock-out
const sb=(SB_CFG.url&&SB_CFG.key&&window.supabase)?window.supabase.createClient(SB_CFG.url,SB_CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}}):null;
const DEF={"tg": "Software developer and geospatial professional — building considered, intelligent technology from the ground up.", "about": "I’m a software developer and geospatial professional based in Nigeria. I build tools that turn spatial data into clear decisions — from geodetic coordinate transformation to GeoAI — with an eye for precision, craft and the details people rarely see.", "photo": "", "journey": "2026 | AI & Automation | Graduate of the TS Academy AI and Automation course, Phoenix cohort.\n2025 | BTech, Surveying & Geoinformatics | Federal University of Technology, Minna, Niger State.\nIndustrial training | Aeronautical Information Services | Nigerian Airspace Management Agency at the National College of Aviation Technology — aeronautical spatial data, validation and documentation.", "disc": "Geospatial Intelligence | GIS, remote sensing, geodesy and spatial analysis — Python-driven workflows for mapping, terrain and vulnerability studies.\nSoftware Development | Clean, responsive web interfaces and dependable back-ends, from TypeScript front ends to Python and Node.js services.\nAI & Automation | Applied machine learning and GeoAI, joined with automated pipelines and workflows that validate, process and deliver data on their own.\nBlockchain | Smart contracts and decentralised applications, built with security and transparency in mind.\nEthical Hacking | Security testing and vulnerability assessment, done responsibly to make systems safer.", "skills_geo": "Geodesy & datum transformation, GIS & WebGIS, Remote sensing, Terrain & DEM analysis, Python GIS, GeoAI, QGIS", "skills_sw": "Python, TypeScript, JavaScript, Node.js, React, Next.js, Flask, FastAPI, Tailwind CSS, Vite, HTML & CSS, PostgreSQL, Supabase, Docker, Linux, Git & GitHub, Vercel", "skills_ai": "Machine learning, GeoAI, TensorFlow, PyTorch, Pandas, NumPy, Workflow automation, n8n, Data pipelines", "skills_sec": "Security fundamentals, Vulnerability assessment, Web application security, Kali Linux, Wireshark, Burp Suite, Responsible disclosure", "skills_chain": "Solidity, Ethereum, Smart contracts, Web3", "cv_geo": "", "cv_sw": "", "email": "ajiguabomkafewo@gmail.com", "li": "https://www.linkedin.com/in/kafewo-ajiguabom-titus-9294b2334", "gh1": "https://github.com/Ajigu777", "gh2": "https://github.com/Titukaf007", "wa": "https://wa.me/2349027110285", "x": "https://x.com/", "cap_t0": "Geospatial Intelligence", "cap_d0": "Earth, satellites and spatial data, read as decisions.", "cap_t1": "Software Development", "cap_d1": "Interfaces and systems crafted with precision.", "cap_t2": "Artificial Intelligence", "cap_d2": "Intelligent systems that learn from the ground up.", "cap_t3": "Automation", "cap_d3": "Connected workflows that run themselves.", "ph_s0": "Mapping the world", "ph_s1": "Shipping clean code", "ph_s2": "Teaching machines to see", "ph_s3": "Automating the routine", "ph_about": "The person behind the code", "ph_journey": "Learning in the field", "ph_expertise": "Five disciplines, one practice", "ph_skills": "Tools of the trade", "ph_work": "Built with precision", "ph_contact": "Let’s build something", "ph_geospatial": "Reading the Earth", "ph_software": "Code with craft", "ph_ai": "Intelligence that runs itself", "ph_hacking": "Securing what we build", "ph_blockchain": "Trust, decentralised", "wa_msg": "Hello Titus, I found your website and would like to talk."};
const SET={...DEF};let PROJ=[],MF={on:false,list:[]},ENR=null;
const AREAS={geospatial:'Geospatial Intelligence',software:'Software Development',ai:'AI & Automation',hacking:'Ethical Hacking',blockchain:'Blockchain'};
const say=(id,t,bad)=>{const e=$(id);if(!e)return;e.textContent=t;e.classList.toggle('bad',!!bad)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* ===== security: brute-force lock-out (client-side deterrent; Supabase enforces the real server limits) ===== */
const LK='adm_lock';
const getL=()=>{try{return JSON.parse(localStorage.getItem(LK))||{n:0,until:0}}catch(e){return{n:0,until:0}}};
const setL=o=>{try{localStorage.setItem(LK,JSON.stringify(o))}catch(e){}};
const lockMs=()=>Math.max(0,getL().until-Date.now());
function failed(){const l=getL();l.n++;if(l.n>=MAX_TRIES)l.until=Date.now()+Math.min(240,15*2**Math.floor((l.n-MAX_TRIES)/2))*60000;setL(l)}
const okay=()=>setL({n:0,until:0});
let lt;function watchLock(msg,btn){clearInterval(lt);const f=()=>{const ms=lockMs();btn.disabled=ms>0;if(ms>0)say(msg,'Too many attempts. Try again in '+Math.ceil(ms/60000)+' min.',1);else if($(msg).textContent.startsWith('Too many'))say(msg,'')};f();lt=setInterval(f,1000)}
/* ===== security: password strength ===== */
const strong=p=>p.length>=12&&/[a-z]/.test(p)&&/[A-Z]/.test(p)&&/\d/.test(p)&&/[^A-Za-z0-9]/.test(p);
const score=p=>[p.length>=12,/[a-z]/.test(p),/[A-Z]/.test(p),/\d/.test(p),/[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
document.addEventListener('input',e=>{const i=e.target;if(i.dataset&&i.dataset.meter){const m=$('#'+i.dataset.meter),n=score(i.value);m.style.width=n*20+'%';m.style.background=n>=5?'var(--acc)':'var(--bad)'}});
/* ===== security: idle sign-out ===== */
let idleT,last=Date.now();const IDLE=IDLE_MIN*60000;
async function idleOut(){if(sb&&document.body.dataset.pg==='dash'){await sb.auth.signOut();location.hash='signin';await route();say('#m-signin','Signed out after '+IDLE_MIN+' minutes of inactivity.')}}
function touch(){last=Date.now();clearTimeout(idleT);idleT=setTimeout(idleOut,IDLE)}
['pointerdown','keydown','scroll','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(sb&&document.body.dataset.pg==='dash')touch()},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sb&&document.body.dataset.pg==='dash'&&Date.now()-last>IDLE)idleOut()});
/* ===== auth forms ===== */
const NOSB='Supabase isn’t connected yet — add your URL and anon key in SB_CFG.';
$('#f-signin').onsubmit=async e=>{e.preventDefault();if(!sb)return say('#m-signin',NOSB,1);if(lockMs()>0)return;const o=Object.fromEntries(new FormData(e.target)),b=$('#b-signin');b.disabled=true;say('#m-signin','Signing in…');
const{error}=await sb.auth.signInWithPassword({email:o.email.trim(),password:o.password});
if(error){failed();await wait(1200);b.disabled=false;say('#m-signin','Incorrect email or password.',1);watchLock('#m-signin',b);return}
okay();e.target.reset();say('#m-signin','');b.disabled=false;location.hash='dash';route()};
$('#f-forgot').onsubmit=async e=>{e.preventDefault();if(!sb)return say('#m-forgot',NOSB,1);const o=Object.fromEntries(new FormData(e.target));await sb.auth.resetPasswordForEmail(o.email.trim(),{redirectTo:location.origin+location.pathname});say('#m-forgot','If that email is registered, a reset link is on its way.')};
$('#f-reset').onsubmit=async e=>{e.preventDefault();if(!sb)return say('#m-reset',NOSB,1);const o=Object.fromEntries(new FormData(e.target));if(o.password!==o.confirm)return say('#m-reset','Passwords do not match.',1);if(!strong(o.password))return say('#m-reset','Password is not strong enough.',1);const{error}=await sb.auth.updateUser({password:o.password});if(error)return say('#m-reset',error.message,1);location.hash='dash';route()};
$('#f-mfa').onsubmit=async e=>{e.preventDefault();if(!sb||lockMs()>0)return;const code=new FormData(e.target).get('code').trim(),b=$('#b-mfa');b.disabled=true;
const{data:fl}=await sb.auth.mfa.listFactors(),f=fl&&fl.totp&&fl.totp[0];if(!f){b.disabled=false;return say('#m-mfa-login','No authenticator found.',1)}
const ch=await sb.auth.mfa.challenge({factorId:f.id});const v=ch.error?ch:await sb.auth.mfa.verify({factorId:f.id,challengeId:ch.data.id,code});
if(v.error){failed();await wait(1200);b.disabled=false;say('#m-mfa-login','That code didn’t work. Try again.',1);watchLock('#m-mfa-login',b);return}
okay();e.target.reset();b.disabled=false;say('#m-mfa-login','');location.hash='dash';route()};
$('#mfa-out').onclick=async()=>{if(sb)await sb.auth.signOut()};
if(sb)sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'){location.hash='reset';route()}});
if(!sb)$('#demo-a').hidden=false;
$('#so').onclick=async()=>{if(sb)await sb.auth.signOut();location.hash='signin';route()};
/* ===== what can be edited ===== */
const IC={ov:'M4 13h6V4H4zM14 20h6V4h-6zM4 20h6v-3H4z',home:'M3 11l9-8 9 8M5 10v10h14V10',about:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',disc:'M4 6h16M4 12h16M4 18h10',skills:'m8 8-5 4 5 4m8-8 5 4-5 4m-2-7-4 14',contact:'M3 7l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z',phr:'M4 5h16v10H8l-4 4z',pj:'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',sec:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'};
const PH=[['s0','Home — slide 1'],['s1','Home — slide 2'],['s2','Home — slide 3'],['s3','Home — slide 4'],['about','About'],['journey','Journey'],['expertise','Disciplines'],['skills','Skills'],['work','Work'],['contact','Contact'],['geospatial','Geospatial'],['software','Software'],['ai','AI & Automation'],['hacking','Ethical Hacking'],['blockchain','Blockchain']];
/* tab = [id,label,description,cards]; card = [title,hint,fields,wide]; field = [key,label,type]  (t=textarea, T=big textarea, f:mime=upload) */
const TABS=[
['home','Home','Hero text and slider captions.',[['Hero tagline','Shown top-right on the home screen.',[['tg','Tagline','t']]],...[0,1,2,3].map(i=>['Slide '+(i+1),'Slider caption under the hero.',[['cap_t'+i,'Title'],['cap_d'+i,'Text','t']]])]],
['about','About & journey','Your story and portrait.',[['About paragraph','',[['about','Text','T']],1],['Portrait photo','Upload an image, wait for “Uploaded”, then Save.',[['photo','Photo','f:image/*']]],['Journey timeline','One entry per line: When | Title | Details',[['journey','Entries','T']],1]]],
['disc','Disciplines','What you do, one per line.',[['Disciplines','One per line: Title | Description. Add or remove lines freely.',[['disc','Disciplines','T']],1]]],
['skills','Skills & tools','Comma-separated. Known tools get their real brand logo automatically.',[['Geospatial','',[['skills_geo','Tools & skills','t']]],['Software','',[['skills_sw','Tools & skills','t']]],['AI & Automation','',[['skills_ai','Tools & skills','t']]],['Security','',[['skills_sec','Tools & skills','t']]],['Blockchain','',[['skills_chain','Tools & skills','t']]]]],
['contact','Contact & CVs','Links, WhatsApp and downloadable CVs.',[['Links','',[['email','Email'],['li','LinkedIn URL'],['gh1','GitHub — Software URL'],['gh2','GitHub — GIS and Geospatial URL'],['x','X (Twitter) URL']]],['WhatsApp','Floating button and contact icon.',[['wa','WhatsApp link (https://wa.me/number)'],['wa_msg','Pre-filled message','t']]],['CVs','Upload a PDF, wait for “Uploaded”, then Save.',[['cv_geo','Geospatial CV (PDF)','f:application/pdf'],['cv_sw','Software & AI CV (PDF)','f:application/pdf']]]]],
['phr','Page phrases','The short rotating label at the top-left of the site.',[['Home slides','',PH.slice(0,4).map(([k,l])=>['ph_'+k,l])],['Sections','',PH.slice(4,10).map(([k,l])=>['ph_'+k,l])],['Field pages','',PH.slice(10).map(([k,l])=>['ph_'+k,l])]]]];
const NAV=[['ov','Overview'],...TABS.map(t=>[t[0],t[1]]),['pj','Projects'],['sec','Security']];
const field=([k,l,t],cid)=>t&&t.startsWith('f:')?`<div class="fl"><label>${esc(l)}<input name="${k}" type="url" placeholder="https://"></label><input type="file" accept="${t.slice(2)}" data-k="${k}" data-c="${cid}"></div>`:`<label>${esc(l)}${t?`<textarea name="${k}" rows="${t==='T'?9:3}"></textarea>`:`<input name="${k}">`}</label>`;
const card=(tid,i,[title,hint,fs,wide])=>{const cid=tid+'-'+i;return `<form class="card${wide?' wide':''}" data-c="${cid}"><header><h3>${esc(title)}</h3>${hint?`<p class="hint">${esc(hint)}</p>`:''}</header><div class="fm">${fs.map(f=>field(f,cid)).join('')}</div><footer><button class="btn sm" type="submit">Save</button><span class="msg" id="m-${cid}" role="status"></span></footer></form>`};
const head=(t,d)=>`<div class="ph"><h2>${esc(t)}</h2><p class="hint">${esc(d)}</p></div>`;
let built=false;
function build(){if(built)return;built=true;
$('#nv').innerHTML=NAV.map(([id,l],n)=>`<button type="button" data-p="${id}" class="${n?'':'on'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[id]}"/></svg>${esc(l)}</button>`).join('');
const pj=`<section class="panel" id="p-pj" hidden>${head('Projects','Add, edit or remove projects. Each one appears on its field page with an “Open project” button.')}<div class="grid"><div class="card"><header><h3>All projects</h3></header><div class="pl" id="adl"></div></div><form class="card" id="f-pr"><header><h3>Add or edit a project</h3></header><div class="fm"><input type="hidden" name="pid"><label>Field<select name="area">${Object.entries(AREAS).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></label><label>Name<input name="name" required maxlength="120"></label><label>Description<textarea name="description" rows="4" maxlength="600"></textarea></label><label>Tag<input name="tag" placeholder="e.g. Python GIS" maxlength="40"></label><label>Project link<input name="url" type="url" placeholder="https://"></label></div><footer><button class="btn sm" type="submit">Save project</button><button class="btn sm ghost" type="reset">New</button><span class="msg" id="m-pr" role="status"></span></footer></form></div></section>`;
const sec=`<section class="panel" id="p-sec" hidden>${head('Security','Protect the admin. Strong sign-in, two-step login and automatic sign-out.')}<div class="grid">
<div class="card"><header><h3>Two-step login</h3><p class="hint" id="mfa-st">Checking…</p></header><div id="mf-list"></div><div id="qr"></div><form class="fm" id="f-enr" hidden><label>Code from your app<input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="one-time-code"></label><button class="btn sm" type="submit">Confirm</button></form><footer><button class="btn sm" type="button" id="mfa-start">Set up authenticator app</button><span class="msg" id="m-mfa" role="status"></span></footer></div>
<form class="card" id="f-pw"><header><h3>Change password</h3><p class="hint">12+ characters with upper and lower case, a number and a symbol.</p></header><div class="fm"><label>New password<input name="password" type="password" minlength="12" required autocomplete="new-password" maxlength="200" data-meter="m2"></label><div class="meter"><i id="m2"></i></div><label>Confirm<input name="confirm" type="password" minlength="12" required autocomplete="new-password" maxlength="200"></label></div><footer><button class="btn sm" type="submit">Update password</button><span class="msg" id="m-pw" role="status"></span></footer></form>
<div class="card"><header><h3>Sessions</h3><p class="hint">Automatic sign-out after ${IDLE_MIN} minutes of inactivity. If you used a shared device, sign out everywhere else.</p></header><footer><button class="btn sm ghost" type="button" id="so-others">Sign out other devices</button><span class="msg" id="m-ses" role="status"></span></footer></div>
<div class="card"><header><h3>Protection in place</h3></header><ul class="chk"><li class="ok"><i>✓</i>Owner-only database and file writes</li><li class="ok"><i>✓</i>Lock-out after ${MAX_TRIES} failed attempts</li><li class="ok"><i>✓</i>Idle sign-out and strong passwords</li><li class="ok"><i>✓</i>All content escaped before display</li><li><i>○</i>Set rate limits and turn off sign-ups in Supabase (see the checklist file)</li></ul></div></div></section>`;
$('#panels').innerHTML=`<section class="panel" id="p-ov">${head('Overview','A quick look at what is live on your site.')}<div class="stats" id="ov-s"></div><div class="card"><header><h3>Launch checklist</h3></header><ul class="chk" id="ov-c"></ul></div></section>`+
TABS.map(([id,l,d,cs])=>`<section class="panel" id="p-${id}" hidden>${head(l,d)}<div class="grid">${cs.map((c,i)=>card(id,i,c)).join('')}</div></section>`).join('')+pj+sec;
$('#nv').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.p)};
$$('form[data-c]').forEach(f=>f.onsubmit=saveCard);
$$('input[type=file]').forEach(i=>i.onchange=()=>upload(i));
$('#adl').onclick=projClick;$('#f-pr').onsubmit=saveProj;
$('#mfa-start').onclick=mfaStart;$('#f-enr').onsubmit=mfaConfirm;$('#f-pw').onsubmit=changePw;$('#so-others').onclick=async()=>{if(!sb)return say('#m-ses','Connect Supabase first.',1);const{error}=await sb.auth.signOut({scope:'others'});say('#m-ses',error?error.message:'Other devices signed out.',!!error)}}
function show(id){const lock=REQUIRE_MFA&&sb&&!MF.on;if(lock&&id!=='sec')id='sec';$$('#nv button').forEach(b=>b.classList.toggle('on',b.dataset.p===id));$$('.panel').forEach(p=>p.hidden=p.id!=='p-'+id);if(id==='ov')renderOv()}
function applyLock(){const lock=REQUIRE_MFA&&sb&&!MF.on;$('#lockb').hidden=!lock;$$('#nv button').forEach(b=>{b.hidden=lock&&b.dataset.p!=='sec'});show(lock?'sec':($('#nv .on')||{dataset:{p:'ov'}}).dataset.p)}
function fill(){$$('form[data-c]').forEach(f=>[...f.elements].forEach(el=>{if(el.name&&el.name in SET)el.value=SET[el.name]||''}));listProj();renderOv()}
function renderOv(){const fields=new Set(PROJ.map(p=>p.area)).size,cv=(SET.cv_geo?1:0)+(SET.cv_sw?1:0);
$('#ov-s').innerHTML=[['Projects',PROJ.length],['Fields with projects',fields+' / '+Object.keys(AREAS).length],['CVs uploaded',cv+' / 2'],['Two-step login',sb?(MF.on?'On':'Off'):'—']].map(([l,v])=>`<div class="card stat"><span class="mono">${esc(l)}</span><b>${esc(v)}</b></div>`).join('');
$('#ov-c').innerHTML=[['Portrait photo uploaded',!!SET.photo],['Geospatial CV uploaded',!!SET.cv_geo],['Software & AI CV uploaded',!!SET.cv_sw],['Every field has a project',fields===Object.keys(AREAS).length],['Two-step login enabled',MF.on]].map(([l,o])=>`<li class="${o?'ok':''}"><i>${o?'✓':'○'}</i>${esc(l)}</li>`).join('')}
/* ===== data ===== */
async function loadAll(){if(sb){try{const[st,p]=await Promise.all([sb.from('site_settings').select('*'),sb.from('projects').select('*').order('created_at')]);if(!st.error&&st.data)st.data.forEach(r=>{SET[r.key]=r.value});if(!p.error&&p.data)PROJ=p.data}catch(e){}await mfaRefresh()}
else if(!PROJ.length)PROJ=[{id:'s1',area:'geospatial',name:'N-FIRIS',description:'Fibre-optic infrastructure vulnerability mapping.',tag:'Python GIS',url:''},{id:'s2',area:'software',name:'NigeriaGeo Pro',description:'Geodetic coordinate transformation.',tag:'Web tool',url:''}];
fill();applyLock()}
async function saveCard(e){e.preventDefault();const f=e.currentTarget,o=Object.fromEntries(new FormData(f)),m='#m-'+f.dataset.c;
if(sb){const{error}=await sb.from('site_settings').upsert(Object.entries(o).map(([key,value])=>({key,value})),{onConflict:'key'});if(error)return say(m,error.message,1)}
Object.assign(SET,o);renderOv();say(m,sb?'Saved. The site updates on next load.':'Saved in preview only.')}
async function upload(inp){const f=inp.files[0];if(!f)return;const m='#m-'+inp.dataset.c;if(!sb)return say(m,'Connect Supabase to upload files.',1);
if(f.size>10*1024*1024)return say(m,'File is larger than 10 MB.',1);say(m,'Uploading…');
const path=inp.dataset.k+'-'+Date.now()+'-'+f.name.replace(/[^\w.\-]/g,'_');
const{error}=await sb.storage.from('site-files').upload(path,f,{upsert:true,contentType:f.type});if(error)return say(m,error.message,1);
const{data}=sb.storage.from('site-files').getPublicUrl(path);inp.form.elements[inp.dataset.k].value=data.publicUrl;say(m,'Uploaded — now press Save.')}
function listProj(){$('#adl').innerHTML=PROJ.map(p=>`<div class="pi"><div><b>${esc(p.name)}</b><span class="chip">${esc(AREAS[p.area]||p.area)}</span></div><div><button class="btn sm ghost" type="button" data-e="${esc(p.id)}">Edit</button><button class="btn sm bad" type="button" data-d="${esc(p.id)}">Delete</button></div></div>`).join('')||'<p class="hint">No projects yet.</p>'}
async function projClick(e){const b=e.target.closest('button');if(!b)return;
if(b.dataset.e){const p=PROJ.find(x=>String(x.id)===b.dataset.e),f=$('#f-pr').elements;f.pid.value=p.id;f.area.value=p.area;f.name.value=p.name;f.description.value=p.description||'';f.tag.value=p.tag||'';f.url.value=p.url||'';$('#f-pr').scrollIntoView({behavior:'smooth',block:'center'})}
if(b.dataset.d){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirm?';return}
if(sb){const{error}=await sb.from('projects').delete().eq('id',b.dataset.d);if(error)return say('#m-pr',error.message,1);await loadAll()}else{PROJ=PROJ.filter(x=>String(x.id)!==b.dataset.d);listProj();renderOv()}}}
async function saveProj(e){e.preventDefault();const o=Object.fromEntries(new FormData(e.target)),rec={area:o.area,name:o.name.trim(),description:o.description.trim(),tag:o.tag.trim(),url:o.url.trim()};
if(sb){const{error}=await(o.pid?sb.from('projects').update(rec).eq('id',o.pid):sb.from('projects').insert(rec));if(error)return say('#m-pr',error.message,1);await loadAll()}
else{if(o.pid)Object.assign(PROJ.find(x=>String(x.id)===o.pid),rec);else PROJ.push({id:'l-'+Date.now(),...rec});listProj();renderOv()}
e.target.reset();say('#m-pr','Saved.')}
/* ===== two-step login (TOTP) ===== */
async function mfaRefresh(){if(!sb)return;const{data}=await sb.auth.mfa.listFactors();MF.list=(data&&data.totp)||[];MF.on=MF.list.length>0;
$('#mfa-st').textContent=MF.on?'On — an authenticator app is required at every sign-in.':'Off — set it up to unlock editing and protect your account.';
$('#mfa-start').hidden=MF.on;
$('#mf-list').innerHTML=MF.list.map(f=>`<div class="pi"><div><b>Authenticator app</b><span class="chip">Active</span></div><div><button class="btn sm bad" type="button" data-f="${esc(f.id)}">Remove</button></div></div>`).join('');
$$('#mf-list [data-f]').forEach(b=>b.onclick=async()=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Confirm?';return}const{error}=await sb.auth.mfa.unenroll({factorId:b.dataset.f});say('#m-mfa',error?error.message:'Removed.',!!error);await mfaRefresh();applyLock()})}
async function mfaStart(){if(!sb)return say('#m-mfa','Connect Supabase first.',1);
const{data:all}=await sb.auth.mfa.listFactors();for(const f of ((all&&all.all)||[]))if(f.status==='unverified')await sb.auth.mfa.unenroll({factorId:f.id});
const{data,error}=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Authenticator '+Date.now()});if(error)return say('#m-mfa',error.message,1);
ENR=data;$('#qr').innerHTML=`<img alt="QR code to scan with your authenticator app" src="${esc(data.totp.qr_code)}" width="180" height="180"><p class="hint">Scan with Google Authenticator, Authy or similar. Or type this key: <b>${esc(data.totp.secret)}</b></p>`;$('#f-enr').hidden=false;say('#m-mfa','')}
async function mfaConfirm(e){e.preventDefault();if(!ENR)return;const code=new FormData(e.target).get('code').trim();
const ch=await sb.auth.mfa.challenge({factorId:ENR.id});if(ch.error)return say('#m-mfa',ch.error.message,1);
const v=await sb.auth.mfa.verify({factorId:ENR.id,challengeId:ch.data.id,code});if(v.error)return say('#m-mfa','That code didn’t work. Try again.',1);
e.target.reset();e.target.hidden=true;$('#qr').innerHTML='';ENR=null;say('#m-mfa','Two-step login is on.');await mfaRefresh();applyLock();renderOv()}
async function changePw(e){e.preventDefault();if(!sb)return say('#m-pw','Connect Supabase first.',1);const o=Object.fromEntries(new FormData(e.target));if(o.password!==o.confirm)return say('#m-pw','Passwords do not match.',1);if(!strong(o.password))return say('#m-pw','Password is not strong enough.',1);
const{error}=await sb.auth.updateUser({password:o.password});say('#m-pw',error?error.message:'Password updated.',!!error);if(!error)e.target.reset()}
/* ===== router ===== */
const PGS=['signin','forgot','reset','mfa','dash'];
async function route(){let h=location.hash.slice(1);const ses=sb?(await sb.auth.getSession()).data.session:null;
if(!PGS.includes(h))h=ses?'dash':'signin';
if(sb&&!ses&&(h==='dash'||h==='mfa'))h='signin';
if(sb&&ses&&h==='dash'){const a=(await sb.auth.mfa.getAuthenticatorAssuranceLevel()).data;if(a&&a.nextLevel==='aal2'&&a.currentLevel!=='aal2')h='mfa'}
document.body.dataset.pg=h;
if(h==='signin')watchLock('#m-signin',$('#b-signin'));if(h==='mfa')watchLock('#m-mfa-login',$('#b-mfa'));
if(h==='dash'){$('#banner').hidden=!!sb;$('#who').textContent=ses?'Signed in as '+ses.user.email:'Owner dashboard';build();if(sb)touch();await loadAll()}
else clearTimeout(idleT)}
addEventListener('hashchange',route);route();
})();
