'use strict';
/* ===== Boot ===== */
DB=loadDB()||seed();
if(!DB.workspaces)DB.workspaces=['Nexora HQ','Nexora EMEA','Nexora APAC'];
reindex();save();
let LVX=null;
function commit(){save();reindex();LVX=null;updBell();renderNav()}
function leaveIdx(){if(!LVX){LVX=new Map();DB.leaves.forEach(l=>{if(l.status!=='Approved')return;if(!LVX.has(l.emp))LVX.set(l.emp,[]);LVX.get(l.emp).push(l)})}return LVX}
function leaveOn(emp,date){const l=leaveIdx().get(emp);return l?l.find(x=>x.from<=date&&x.to>=date):null}
function nowMins(){const d=new Date();return d.getHours()*60+d.getMinutes()}
/* Attendance: deterministic records, overridable */
function att(emp,date){const k=emp+'|'+date;const e=E(emp);
  if(DB.attEdits[k])return Object.assign({},DB.attEdits[k],{edited:true});
  const w=pd(date).getDay();
  if(e&&date<e.joined)return{st:'—'};
  if(date>TODAY)return{st:'Upcoming'};
  if(emp===DB.meId&&date===TODAY){const c=DB.myClock[TODAY];if(!c){if(w===0||w===6)return{st:'Weekend'};return{st:'Not clocked in'}}const out=c.out!=null?c.out:null;const mins=(out!=null?out:nowMins())-c.in;return{st:c.in>570?'Late':'Present',in:c.in,out,mins:Math.max(0,mins),ot:Math.max(0,mins-480),live:out==null}}
  if(w===0||w===6)return{st:'Weekend'};
  const lv=leaveOn(emp,date);if(lv)return lv.type==='Work From Home'?{st:'Remote',in:540,out:1050,mins:465,ot:0}:{st:'Leave',type:lv.type};
  const h=hash(k),r=(h%1000)/1000;if(r<.025)return{st:'Absent'};
  const inM=510+(h>>>10)%75,outM=1035+(h>>>18)%170;const st=r<.09?'Remote':inM>570?'Late':'Present';
  if(date===TODAY){const n=nowMins();if(n<inM)return{st:'Not clocked in'};if(n<outM){const mins=n-inM;return{st,in:inM,out:null,mins,ot:Math.max(0,mins-480),live:true}}}
  const mins=outM-inM-45;return{st,in:inM,out:outM,mins,ot:Math.max(0,mins-480)}}
function lastWorkday(){let d=today();while(d.getDay()===0||d.getDay()===6)d.setDate(d.getDate()-1);return iso(d)}
function weekStart(date){const d=pd(date),ws=DB.prefs.weekStart==='sun'?0:1;const off=(d.getDay()-ws+7)%7;return iso(addDays(d,-off))}
function projAlloc(emp,mins){const ps=DB.projects.filter(p=>!p.archived&&(p.team.includes(emp)||p.manager===emp)&&p.status!=='Completed').slice(0,4);if(!ps.length)return[{project:null,mins}];
  const w=ps.map(p=>1+hash(emp+p.id)%5),t=w.reduce((a,b)=>a+b,0);return ps.map((p,i)=>({project:p.id,mins:Math.round(mins*w[i]/t)}))}

/* ===== Navigation ===== */
const NAV=[{g:'Workspace',items:[['overview','Overview','grid'],['analytics','Analytics','chart']]},
 {g:'Work',items:[['projects','Projects','folder','proj'],['tasks','Tasks','check-sq','task']]},
 {g:'People',items:[['employees','Employees','users'],['departments','Departments','building'],['timesheets','Timesheets','clock','ts'],['leave','Leave Management','plane','leave']]},
 {g:'Business',items:[['clients','Clients','briefcase'],['reports','Reports','report'],['documents','Documents','file']]},
 {g:'System',items:[['org-settings','Settings','cog']]}];
let curKey='overview';
function badge(k){if(k==='proj')return DB.projects.filter(p=>!p.archived&&(p.status==='In Progress'||p.status==='Delayed')).length;if(k==='task')return DB.tasks.filter(t=>t.assignee===DB.meId&&t.status!=='done').length;if(k==='leave')return DB.leaves.filter(l=>l.status==='Pending').length;if(k==='ts')return DB.tsSubs.filter(s=>s.status==='Pending').length;return 0}
function renderNav(){const closed=DB.prefs.navClosed||{};$('#sbNav').innerHTML=NAV.map(g=>'<div class="ng '+(closed[g.g]?'closed':'')+'"><button class="ng-h" data-act="ng" data-g="'+g.g+'" aria-expanded="'+!closed[g.g]+'">'+g.g+ic('down','sm')+'</button><div class="ng-items">'+g.items.map(i=>{const b=i[3]?badge(i[3]):0;return '<a class="ni '+(curKey===i[0]?'on':'')+'" href="#'+i[0]+'" title="'+i[1]+'"'+(curKey===i[0]?' aria-current="page"':'')+'>'+ic(i[2])+'<span>'+i[1]+'</span>'+(b?'<em class="bdg">'+b+'</em>':'')+'</a>'}).join('')+'</div></div>').join('');
  const u=me();$('#meBtn').innerHTML=av(u)+'<span class="me-t"><b>'+esc(u.name)+'</b><small>'+esc(u.title)+'</small></span>'+ic('down','sm');$('#wsName').textContent=DB.ws}
function updBell(){const n=DB.notifications.filter(x=>!x.read).length;const b=$('#bellBtn');if(b){b.classList.toggle('has',n>0);b.setAttribute('aria-label','Notifications'+(n?' ('+n+' unread)':''))}}

/* ===== Router ===== */
function route(keep){const h=decodeURIComponent(location.hash.slice(1))||DB.prefs.landing||'overview';let key=h,arg=null;const m=h.match(/^(project|employee|client)-(.+)$/);if(m){key=m[1];arg=m[2]}
  const pg=PAGES[key]||PAGES.overview;disposeCharts();closePop();const y=scrollY;const old=$('#main');const main=old.cloneNode(false);old.replaceWith(main);
  curKey=key==='project'?'projects':key==='employee'?'employees':key==='client'?'clients':(PAGES[key]?key:'overview');renderNav();
  main.innerHTML=pg.render(arg);if(pg.mount)pg.mount(main,arg);
  const t=typeof pg.title==='function'?pg.title(arg):pg.title;document.title=(t?t+' · ':'')+'Nexora';
  document.body.classList.remove('sb-open','search-on');if(keep)scrollTo(0,y);else{scrollTo(0,0);main.focus({preventScroll:true})}}
function rerender(){route(true)}
function go(h){if(location.hash.slice(1)===h)rerender();else location.hash=h}
addEventListener('hashchange',()=>route());

/* ===== Global actions ===== */
const ACT={
  'sb-open':()=>document.body.classList.add('sb-open'),
  'sb-close':()=>document.body.classList.remove('sb-open'),
  'sb-rail':()=>{if(innerWidth<=1280){document.body.classList.toggle('rail-off')}else{document.body.classList.toggle('rail');DB.prefs.rail=document.body.classList.contains('rail');save()}railLabel()},
  'ng':b=>{const g=b.dataset.g;DB.prefs.navClosed=DB.prefs.navClosed||{};DB.prefs.navClosed[g]=!DB.prefs.navClosed[g];save();renderNav()},
  'search-open':()=>{document.body.classList.add('search-on');$('#gSearch').focus()},
  'quick-create':b=>pop(b,'<div class="mhead"><b>Quick create</b></div>'+menuItems([{v:'project',l:'New project',icon:'folder'},{v:'task',l:'New task',icon:'check-sq'},{v:'employee',l:'Add employee',icon:'user'},{v:'client',l:'Add client',icon:'briefcase'},{v:'leave',l:'Leave request',icon:'plane'},{v:'doc',l:'Upload document',icon:'upload'}]),{on:v=>({project:()=>projectForm(),task:()=>taskForm(),employee:()=>empForm(),client:()=>clientForm(),leave:()=>leaveForm(),doc:()=>docUpload()})[v]()}),
  'ws-menu':b=>pop(b,'<div class="mhead"><b>Switch workspace</b><div class="muted" style="font-size:12px">'+esc(DB.org.name)+'</div></div>'+menuItems(DB.workspaces.map(w=>({v:w,l:w,icon:'globe',on:w===DB.ws})).concat(['-',{v:'__new',l:'Create workspace',icon:'plus'}])),{left:true,on:v=>{if(v==='__new')return newWorkspace();DB.ws=v;commit();toast('Switched to '+v,'info');rerender()}}),
  'profile-menu':b=>{const u=me();const role=DB.roles.find(r=>r.id===u.role);pop(b,'<div class="mhead"><div class="who">'+av(u,'l')+'<span class="col"><b>'+esc(u.name)+'</b><small>'+esc(u.email)+'</small></span></div><div style="margin-top:8px">'+chip(role?role.name:'Employee','pri')+'</div></div><div class="msep"></div>'+menuItems([{v:'profile',l:'My profile',icon:'user'},{v:'tasks',l:'My tasks',icon:'check-sq'},{v:'settings',l:'Account & workspace settings',icon:'cog'},{v:'help',l:'Help & shortcuts',icon:'help'},'-',{v:'out',l:'Sign out',icon:'logout',danger:true}]),{on:v=>{if(v==='profile')go('employee-'+u.id);else if(v==='tasks'){UI.tasks=Object.assign(UI.tasks||{},{mine:true});go('tasks')}else if(v==='settings')go('org-settings');else if(v==='help')helpModal();else signOut()}})},
  'notif':b=>openNotif(b),
  'help':()=>helpModal(),
  'go':b=>go(b.dataset.h)
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const f=ACT[t.dataset.act];if(f){e.preventDefault();f(t,e)}});
document.addEventListener('keydown',e=>{const tag=(e.target.tagName||'').toLowerCase();const typing=['input','textarea','select'].includes(tag)||e.target.isContentEditable;
  if(e.key==='Escape'){if(popEl)return closePop();if(modalStack.length)return closeModal();hideSearch();document.body.classList.remove('sb-open','search-on');return}
  if(typing)return;if(e.key==='/'){e.preventDefault();if(innerWidth<=860)document.body.classList.add('search-on');$('#gSearch').focus()}else if(e.key==='?'){helpModal()}});
/* Modal focus trap */
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!modalStack.length)return;const m=modalStack[modalStack.length-1];const f=$$('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])',m).filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});

function newWorkspace(){const m=modal({title:'Create workspace',sub:'Workspaces separate regions or business units.',size:'sm',body:fld({n:'name',l:'Workspace name',req:true,ph:'e.g. Nexora LATAM'}),foot:'<button class="btn" data-close>Cancel</button><button class="btn primary" data-save>Create</button>'});
  m.querySelector('[data-save]').addEventListener('click',()=>{const d=validate(m,{name:v=>!v?'Name is required':DB.workspaces.includes(v)?'A workspace with this name already exists':''});if(!d)return;DB.workspaces.push(d.name);DB.ws=d.name;commit();closeModal();toast('Workspace “'+d.name+'” created');rerender()})}
function signOut(){const o=document.createElement('div');o.className='signout';o.innerHTML='<div class="card"><svg viewBox="0 0 32 32" style="width:44px;height:44px;margin-bottom:16px"><rect width="32" height="32" rx="9" fill="#2457D6"/><path d="M9 23V9l14 14V9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><h2 style="font-size:20px">You’ve been signed out</h2><p class="muted" style="margin:8px 0 20px">Your workspace data is saved in this browser.</p><button class="btn primary" style="width:100%">Sign in as '+esc(me().name)+'</button></div>';document.body.appendChild(o);o.querySelector('button').focus();o.querySelector('button').addEventListener('click',()=>{o.remove();toast('Welcome back, '+me().fn)})}

/* ===== Notifications ===== */
const NIC={task:['check-sq','pri'],approval:['clock','warn'],leave:['plane','vio'],deadline:['flag','bad'],project:['folder','info']};
function openNotif(b){const list=DB.notifications.slice(0,30);const unread=list.filter(n=>!n.read).length;
  const p=pop(b,'<div class="np-h"><div><b>Notifications</b> '+(unread?'<span class="chip pri nodot">'+unread+' new</span>':'')+'</div><button class="btn sm ghost" data-mi="__all">Mark all read</button></div><div class="np-l">'+(list.length?list.map(n=>{const k=NIC[n.type]||['bell','pri'];return '<div class="np-i '+(n.read?'':'unread')+'" data-mi="'+n.id+'" role="menuitem" tabindex="0"><div class="fi '+k[1]+'">'+ic(k[0])+'</div><div><div class="tx">'+n.text+'</div><div class="tm">'+rel(n.ts)+'</div></div></div>'}).join(''):empty('You’re all caught up','No notifications yet.','bell'))+'</div><div class="card-f" style="justify-content:center"><button class="btn sm ghost" data-mi="__prefs">'+ic('sliders')+'Notification preferences</button></div>',
    {cls:'np',sheet:true,focus:false,on:v=>{if(v==='__all'){DB.notifications.forEach(n=>n.read=true);commit();toast('All notifications marked as read')}else if(v==='__prefs'){UI.settings={tab:'notifications'};go('org-settings')}else{const n=DB.notifications.find(x=>x.id===v);if(n){n.read=true;commit();if(n.link)go(n.link)}}}})}

/* ===== Global search ===== */
const gs=$('#gSearch'),gr=$('#srchRes');let gsSel=-1;
function hideSearch(){gr.hidden=true;gsSel=-1}
function doSearch(){const q=gs.value.trim().toLowerCase();if(!q){hideSearch();return}
  const m=(s)=>String(s).toLowerCase().includes(q);
  const groups=[['Projects',DB.projects.filter(p=>m(p.name)||m(p.id)).slice(0,4).map(p=>({h:'project-'+p.id,i:'<span class="fi pri" style="width:28px;height:28px;border-radius:8px">'+ic('folder','sm')+'</span>',t:p.name,s:p.id}))],
    ['People',DB.employees.filter(e=>m(e.name)||m(e.email)||m(e.id)||m(e.title)).slice(0,5).map(e=>({h:'employee-'+e.id,i:av(e,'s'),t:e.name,s:e.title}))],
    ['Clients',DB.clients.filter(c=>m(c.name)||m(c.contact)).slice(0,3).map(c=>({h:'client-'+c.id,i:'<span class="fi info" style="width:28px;height:28px;border-radius:8px">'+ic('briefcase','sm')+'</span>',t:c.name,s:c.industry}))],
    ['Tasks',DB.tasks.filter(t=>m(t.title)||m(t.id)).slice(0,4).map(t=>({h:'tasks',task:t.id,i:'<span class="fi ok" style="width:28px;height:28px;border-radius:8px">'+ic('check-sq','sm')+'</span>',t:t.title,s:t.id}))],
    ['Documents',DB.documents.filter(d=>m(d.name)).slice(0,3).map(d=>({h:'documents',i:'<span class="fi vio" style="width:28px;height:28px;border-radius:8px">'+ic('file','sm')+'</span>',t:d.name,s:d.ext}))]].filter(g=>g[1].length);
  gr.innerHTML=groups.length?groups.map(g=>'<div class="sr-g">'+g[0]+'</div>'+g[1].map(r=>'<a class="sr-i" href="#'+esc(r.h)+'" '+(r.task?'data-task="'+esc(r.task)+'"':'')+'>'+r.i+'<span>'+esc(r.t)+'</span><small>'+esc(r.s)+'</small></a>').join('')).join(''):'<div class="sr-e">No results for “'+esc(gs.value)+'”</div>';gr.hidden=false;gsSel=-1}
gs.addEventListener('input',debounce(doSearch,120));gs.addEventListener('focus',()=>{if(gs.value)doSearch()});
gs.addEventListener('keydown',e=>{const it=$$('.sr-i',gr);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!it.length)return;gsSel=(gsSel+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;it.forEach((x,i)=>x.classList.toggle('on',i===gsSel));it[gsSel].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){const t=it[gsSel>=0?gsSel:0];if(t)t.click()}else if(e.key==='Escape'){gs.blur();hideSearch();document.body.classList.remove('search-on')}});
gr.addEventListener('click',e=>{const a=e.target.closest('.sr-i');if(!a)return;if(a.dataset.task){UI.openTask=a.dataset.task}gs.value='';hideSearch();document.body.classList.remove('search-on')});
document.addEventListener('mousedown',e=>{if(!e.target.closest('#srch')&&!e.target.closest('.srch-btn')){hideSearch();if(document.body.classList.contains('search-on')&&!e.target.closest('#srch'))document.body.classList.remove('search-on')}});

/* ===== Help ===== */
function helpModal(){const faq=[['How do I approve leave requests?','Open Leave Management, choose the Pending tab and click Approve or Reject. You can add a comment that the employee will see. Approval needs the “approve” permission for Leave under Settings → Roles & permissions.'],['How is attendance calculated?','Clock-in and clock-out times are recorded per day. Working hours exclude a 45-minute break, and anything above 8 hours counts as overtime. Managers can correct a record from the Daily view.'],['Can I move tasks between stages?','Yes. Drag cards between columns on the Kanban board, or open a task and change its status. On phones use the status menu on each card.'],['Where is my data stored?','In this demo, everything you create or edit is saved in your browser’s local storage. Use Settings → Workspace → Reset demo data to start over.'],['How do I export a report?','Open Reports, pick a report type and date range, then choose Export to copy the data as CSV.']];
  const m=modal({title:'Help & support',sub:'Guides, keyboard shortcuts and contact options',size:'lg',body:
   '<div class="sinp" style="margin-bottom:14px">'+ic('search')+'<input class="inp" id="hq" placeholder="Search help articles" style="width:100%"></div><div id="hfaq">'+faq.map(f=>'<details class="acc" data-q="'+esc((f[0]+' '+f[1]).toLowerCase())+'"><summary>'+esc(f[0])+ic('down','sm')+'</summary><p>'+esc(f[1])+'</p></details>').join('')+'</div>'+
   '<h3 style="margin:20px 0 10px">Keyboard shortcuts</h3><dl class="kv"><dt><span class="kbd">/</span></dt><dd>Focus global search</dd><dt><span class="kbd">?</span></dt><dd>Open help</dd><dt><span class="kbd">Esc</span></dt><dd>Close dialogs, menus and search</dd><dt><span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">Enter</span></dt><dd>Move through and open search results</dd></dl>'+
   '<h3 style="margin:22px 0 10px">Contact support</h3><div class="fg">'+fld({n:'topic',l:'Topic',t:'select',o:['Technical issue','Billing','Feature request','Account access'],v:'Technical issue'})+fld({n:'prio',l:'Urgency',t:'select',o:['Normal','High','Critical'],v:'Normal'})+fld({n:'msg',l:'How can we help?',t:'textarea',req:true,full:true,ph:'Describe what happened and what you expected…'})+'</div><p class="note">Support hours: Mon–Fri, 8am–8pm ET · support@nexora.io · +1 (555) 010-2499</p>',
   foot:'<button class="btn" data-close>Close</button><button class="btn primary" data-send>'+ic('msg')+'Send to support</button>'});
  m.querySelector('#hq').addEventListener('input',e=>{const q=e.target.value.toLowerCase();$$('#hfaq details',m).forEach(d=>{d.style.display=d.dataset.q.includes(q)?'':'none';if(q)d.open=d.dataset.q.includes(q)})});
  m.querySelector('[data-send]').addEventListener('click',()=>{const d=validate(m,{msg:v=>!v?'Please describe your issue':v.length<10?'Add a little more detail (10+ characters)':''});if(!d)return;closeModal();toast('Ticket SUP-'+(4800+Math.floor(Math.random()*199))+' created · we’ll reply by email')})}

/* ===== Start ===== */
function railLabel(){const b=$('#railBtn');if(!b)return;const collapsed=innerWidth<=1280?!document.body.classList.contains('rail-off'):document.body.classList.contains('rail');const t=collapsed?'Expand sidebar':'Collapse sidebar';b.setAttribute('aria-label',t);b.title=t;b.setAttribute('aria-expanded',String(!collapsed))}
addEventListener('resize',debounce(railLabel,100));
if(DB.prefs.rail&&innerWidth>1280)document.body.classList.add('rail');
renderNav();updBell();route();railLabel();
