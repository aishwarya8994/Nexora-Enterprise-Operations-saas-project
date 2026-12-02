'use strict';
/* ===== Utilities ===== */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const DAY=864e5;
function today(){const d=new Date();d.setHours(0,0,0,0);return d}
function pd(s){if(s instanceof Date)return new Date(s);const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)}
function iso(d){d=pd(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addDays(d,n){const x=pd(d);x.setDate(x.getDate()+n);return x}
const TODAY=iso(today());
function dd(a,b){return Math.round((pd(b)-pd(a))/DAY)}
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function fmtDate(s){if(!s)return'—';const d=pd(s),f=(typeof DB!=='undefined'&&DB.prefs&&DB.prefs.dateFmt)||'mdy';
  if(f==='dmy')return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
  if(f==='iso')return iso(d);
  return MON[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()}
function fmtShort(s){const d=pd(s);return MON[d.getMonth()]+' '+d.getDate()}
function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
function moneyK(n){const a=Math.abs(n);return a>=1e6?'$'+(n/1e6).toFixed(a>=1e7?1:2)+'M':a>=1e3?'$'+(n/1e3).toFixed(a>=1e5?0:1)+'K':'$'+Math.round(n)}
function num(n){return Number(n).toLocaleString('en-US')}
function kfmt(v){const a=Math.abs(v);return a>=1e6?(v/1e6).toFixed(1).replace(/\.0$/,'')+'M':a>=1e3?(v/1e3).toFixed(a>=1e4?0:1).replace(/\.0$/,'')+'k':String(Math.round(v*10)/10)}
function rel(ts){const s=(Date.now()-ts)/1000;if(s<60)return'Just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';const d=Math.floor(s/86400);if(d<7)return d+'d ago';return fmtDate(iso(new Date(ts)))}
function uid(p){return p+'-'+Date.now().toString(36).slice(-5).toUpperCase()+Math.floor(Math.random()*90+10)}
function workdays(a,b){let n=0,d=pd(a),e=pd(b);while(d<=e){const w=d.getDay();if(w&&w<6)n++;d.setDate(d.getDate()+1)}return n}
function hm(mins){if(mins==null)return'—';const h=Math.floor(mins/60),m=Math.round(mins%60);return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')}
function hrs(mins){return (Math.round(mins/6)/10).toFixed(1)}
function ic(n,c){return '<svg class="ic'+(c?' '+c:'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
function debounce(fn,ms){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}}
function csv(rows){return rows.map(r=>r.map(v=>{v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')).join('\n')}

const PAGES={},UI={};
/* ===== Store ===== */
const KEY='nexora-enterprise-v1';
let DB=null,EMAP=new Map(),PMAP=new Map(),CMAP=new Map(),DMAP=new Map();
function loadDB(){try{const r=localStorage.getItem(KEY);if(r){const d=JSON.parse(r);if(d&&d.v===1)return d}}catch(e){}return null}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function reindex(){EMAP=new Map(DB.employees.map(e=>[e.id,e]));PMAP=new Map(DB.projects.map(p=>[p.id,p]));CMAP=new Map(DB.clients.map(c=>[c.id,c]));DMAP=new Map(DB.departments.map(d=>[d.id,d]))}
const E=id=>EMAP.get(id),P=id=>PMAP.get(id),C=id=>CMAP.get(id),Dp=id=>DMAP.get(id);
function me(){return E(DB.meId)}
function log(type,text,link){DB.activities.unshift({id:uid('ACT'),type,text,link:link||'',by:DB.meId,ts:Date.now()});DB.activities.length=Math.min(DB.activities.length,120)}
function notify(type,text,link){DB.notifications.unshift({id:uid('N'),type,text,link:link||'',ts:Date.now(),read:false});updBell()}
function can(mod,act){const u=me();const role=DB.roles.find(r=>r.id===(u&&u.role))||DB.roles[0];return !!(role.perms[mod]&&role.perms[mod][act])}

/* ===== UI atoms ===== */
const AVC=['#2457D6','#1FA39A','#D9822B','#7A68DE','#D6456B','#3B82B6','#4F8A3C','#B4588F','#5B6B85','#C2683B'];
function initials(n){return String(n||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase()}
function av(e,size){if(!e)return'<span class="av '+(size||'')+'">?</span>';const c=AVC[hash(e.id)%AVC.length];
  return '<span class="av '+(size||'')+'" style="background:'+c+'" title="'+esc(e.name)+'">'+(e.photo?'<img src="'+esc(e.photo)+'" alt="">':esc(initials(e.name)))+'</span>'}
function avStack(ids,max){max=max||4;const l=ids.map(E).filter(Boolean);return '<span class="avs">'+l.slice(0,max).map(e=>av(e,'s')).join('')+(l.length>max?'<span class="av s more">+'+(l.length-max)+'</span>':'')+'</span>'}
function who(e,sub,href){if(!e)return'<span class="muted">Unassigned</span>';const tag=href===false?'div':'a';return '<'+tag+' class="who"'+(href===false?'':' href="#employee-'+esc(e.id)+'"')+'>'+av(e)+'<span class="col"><b>'+esc(e.name)+'</b>'+(sub!==undefined?'<small>'+esc(sub)+'</small>':'<small>'+esc(e.title)+'</small>')+'</span></'+tag+'>'}
const CHIPMAP={'In Progress':'pri','Completed':'ok','On Hold':'warn','Delayed':'bad','Active':'ok','On Leave':'warn','Probation':'info','Inactive':'','Pending':'warn','Approved':'ok','Rejected':'bad','Present':'ok','Late':'warn','Absent':'bad','Remote':'info','Leave':'vio','Weekend':'','Paid':'ok','Due':'warn','Overdue':'bad','Prospect':'info','Draft':'','Submitted':'warn','To Do':'','Review':'vio','Full-time':'pri','Contract':'vio','Intern':'info','Archived':''};
function chip(t,cls){return '<span class="chip '+(cls!==undefined?cls:(CHIPMAP[t]||''))+'">'+esc(t)+'</span>'}
function prio(p){return '<span class="prio '+esc(p)+'"><i></i>'+esc(p)+'</span>'}
function prog(v,cls){return '<div class="progw"><div class="prog '+(cls||'')+'"><i style="width:'+Math.max(0,Math.min(100,v))+'%"></i></div><span class="num">'+Math.round(v)+'%</span></div>'}
function empty(t,s,icon){return '<div class="empty"><div class="fi pri">'+ic(icon||'search','lg')+'</div><b>'+esc(t)+'</b>'+esc(s||'')+'</div>'}
function delta(v,goodUp){const up=v>=0,good=goodUp===false?!up:up;return '<span class="delta '+(good?'up':'dn')+'">'+ic(up?'up':'dn')+Math.abs(v).toFixed(1)+'%</span>'}
function spark(data,color){const w=84,h=34,mx=Math.max(...data),mn=Math.min(...data),r=mx-mn||1;const pts=data.map((v,i)=>[i*(w/(data.length-1)),h-3-(v-mn)/r*(h-6)]);
  const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
  return '<svg class="spark" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><path d="'+d+'L'+w+' '+h+'L0 '+h+'Z" fill="'+color+'" opacity=".1"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>'}
function opts(list,sel){return list.map(o=>{const v=typeof o==='object'?o.v:o,l=typeof o==='object'?o.l:o;return '<option value="'+esc(v)+'"'+(String(v)===String(sel)?' selected':'')+'>'+esc(l)+'</option>'}).join('')}
function seg(name,items,cur){return '<div class="seg" role="tablist" data-seg="'+name+'">'+items.map(i=>'<button role="tab" type="button" data-v="'+esc(i.v)+'" class="'+(String(i.v)===String(cur)?'on':'')+'" aria-selected="'+(String(i.v)===String(cur))+'">'+(i.icon?ic(i.icon):'')+esc(i.l)+(i.c!=null?'<span class="cnt">'+i.c+'</span>':'')+'</button>').join('')+'</div>'}
function tabs(name,items,cur){return '<div class="tabs" role="tablist" data-tabs="'+name+'">'+items.map(i=>'<button role="tab" type="button" data-v="'+esc(i.v)+'" class="'+(i.v===cur?'on':'')+'" aria-selected="'+(i.v===cur)+'">'+(i.icon?ic(i.icon):'')+esc(i.l)+(i.c!=null?'<span class="cnt">'+i.c+'</span>':'')+'</button>').join('')+'</div>'}
function onSeg(root,name,fn){const el=root.querySelector('[data-seg="'+name+'"],[data-tabs="'+name+'"]');if(!el)return;el.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;el.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});fn(b.dataset.v)})}

/* Pagination */
function paginate(arr,page,per){const pages=Math.max(1,Math.ceil(arr.length/per));page=Math.min(Math.max(1,page),pages);return{rows:arr.slice((page-1)*per,page*per),page,pages,total:arr.length,from:arr.length?(page-1)*per+1:0,to:Math.min(page*per,arr.length)}}
function pager(pg,label){label=label||'results';let b=[];const P=pg.pages,c=pg.page;const nums=[];for(let i=1;i<=P;i++){if(i===1||i===P||Math.abs(i-c)<=1)nums.push(i);else if(nums[nums.length-1]!=='…')nums.push('…')}
  b.push('<button data-pg="'+(c-1)+'" '+(c<=1?'disabled':'')+' aria-label="Previous page">'+ic('left','sm')+'</button>');
  nums.forEach(n=>b.push(n==='…'?'<button disabled>…</button>':'<button data-pg="'+n+'" class="'+(n===c?'on':'')+'" aria-label="Page '+n+'">'+n+'</button>'));
  b.push('<button data-pg="'+(c+1)+'" '+(c>=P?'disabled':'')+' aria-label="Next page">'+ic('right','sm')+'</button>');
  return '<div class="card-f"><span class="pinfo">Showing '+pg.from+'–'+pg.to+' of '+num(pg.total)+' '+label+'</span><div class="pager">'+b.join('')+'</div></div>'}
function onPager(root,fn){root.addEventListener('click',e=>{const b=e.target.closest('[data-pg]');if(b&&!b.disabled){fn(+b.dataset.pg)}})}

/* ===== Toast ===== */
function toast(msg,type){type=type||'ok';const t=document.createElement('div');t.className='toast '+type;t.setAttribute('role','status');
  t.innerHTML='<span class="ti">'+ic(type==='bad'?'alert':type==='info'?'info':'check','sm')+'</span><span>'+esc(msg)+'</span>';
  $('#toasts').appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),250)},3200)}

/* ===== Modal ===== */
let modalStack=[];
function modal({title,sub,body,foot,size,onMount}){const bg=document.createElement('div');bg.className='mb-bg';
  bg.innerHTML='<div class="modal '+(size||'')+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="m-h"><div><h2>'+esc(title)+'</h2>'+(sub?'<div class="sub">'+esc(sub)+'</div>':'')+'</div><button class="icon-btn" data-close aria-label="Close">'+ic('x')+'</button></div><div class="m-b">'+body+'</div>'+(foot!==false?'<div class="m-f">'+(foot||'<button class="btn" data-close>Close</button>')+'</div>':'')+'</div>';
  const prev=document.activeElement;bg._prev=prev;
  bg.addEventListener('mousedown',e=>{if(e.target===bg)closeModal()});
  bg.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal()});
  $('#modalRoot').appendChild(bg);modalStack.push(bg);document.body.style.overflow='hidden';
  const m=bg.querySelector('.modal');if(onMount)onMount(m);
  const f=m.querySelector('.m-b input:not([type=hidden]):not([type=checkbox]):not([type=file]),.m-b select,.m-b textarea');setTimeout(()=>{(f||m.querySelector('[data-close]')).focus()},30);
  return m}
function closeModal(){const bg=modalStack.pop();if(!bg)return;bg.remove();if(!modalStack.length)document.body.style.overflow='';if(bg._prev&&bg._prev.focus)try{bg._prev.focus()}catch(e){}}
function confirmDlg({title,text,ok,danger,onOk}){const m=modal({title,size:'sm',body:'<div class="cfm"><div class="fi '+(danger?'bad':'pri')+'">'+ic(danger?'alert':'info','lg')+'</div><p class="muted" style="padding-top:4px">'+esc(text)+'</p></div>',
  foot:'<button class="btn" data-close>Cancel</button><button class="btn '+(danger?'danger':'primary')+'" data-ok>'+esc(ok||'Confirm')+'</button>'});
  m.querySelector('[data-ok]').addEventListener('click',()=>{closeModal();onOk()})}

/* ===== Forms ===== */
function fld(o){const id='f_'+o.n;const req=o.req?'<span class="req">*</span>':'';let ctl;
  if(o.t==='select')ctl='<select class="sel" id="'+id+'" name="'+o.n+'">'+(o.ph?'<option value="">'+esc(o.ph)+'</option>':'')+opts(o.o,o.v)+'</select>';
  else if(o.t==='textarea')ctl='<textarea class="ta" id="'+id+'" name="'+o.n+'" placeholder="'+esc(o.ph||'')+'">'+esc(o.v||'')+'</textarea>';
  else if(o.t==='raw')ctl=o.html;
  else ctl='<input class="inp" id="'+id+'" name="'+o.n+'" type="'+(o.t||'text')+'" value="'+esc(o.v==null?'':o.v)+'" placeholder="'+esc(o.ph||'')+'"'+(o.min!=null?' min="'+o.min+'"':'')+(o.max!=null?' max="'+o.max+'"':'')+(o.step?' step="'+o.step+'"':'')+'>';
  return '<div class="f '+(o.full?'full':'')+'" data-f="'+o.n+'"><label for="'+id+'">'+esc(o.l)+req+'</label>'+ctl+(o.hint?'<span class="hint">'+esc(o.hint)+'</span>':'')+'<span class="emsg"></span></div>'}
function formData(m){const o={};$$('[name]',m).forEach(el=>{if(el.type==='checkbox'){if(el.dataset.multi){(o[el.name]=o[el.name]||[]);if(el.checked)o[el.name].push(el.value)}else o[el.name]=el.checked}else o[el.name]=el.value.trim()});return o}
function validate(m,rules){let ok=true;$$('.f.bad',m).forEach(f=>{f.classList.remove('bad');const c=f.querySelector('.inp,.sel,.ta');if(c)c.classList.remove('err')});
  const d=formData(m);for(const [n,fn] of Object.entries(rules)){const msg=fn(d[n],d);if(msg){ok=false;const f=m.querySelector('[data-f="'+n+'"]');if(f){f.classList.add('bad');f.querySelector('.emsg').textContent=msg;const c=f.querySelector('.inp,.sel,.ta,.msel');if(c&&c.classList)c.classList.add('err')}}}
  if(!ok){const first=m.querySelector('.f.bad .inp,.f.bad .sel,.f.bad .ta');if(first)first.focus()}return ok?d:null}
const V={req:l=>v=>(!v||(Array.isArray(v)&&!v.length))?l+' is required':'',email:v=>!v?'Email is required':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'Enter a valid email address':''};
function msel(name,items,sel){sel=sel||[];return '<div class="msel" data-f-ctl="'+name+'"><input class="inp" type="search" placeholder="Filter people…" style="margin-bottom:4px;height:36px" data-mfilter>'+items.map(e=>'<label data-q="'+esc((e.name+' '+e.title).toLowerCase())+'"><input type="checkbox" name="'+name+'" data-multi="1" value="'+esc(e.id)+'" '+(sel.includes(e.id)?'checked':'')+'>'+av(e,'s')+'<span>'+esc(e.name)+' <span class="muted">· '+esc(e.title)+'</span></span></label>').join('')+'</div>'}
function bindMsel(m){$$('[data-mfilter]',m).forEach(inp=>inp.addEventListener('input',()=>{const q=inp.value.toLowerCase();$$('label',inp.parentElement).forEach(l=>l.style.display=l.dataset.q.includes(q)?'':'none')}))}

/* ===== Popover menus ===== */
let popEl=null;
function closePop(){if(popEl){popEl.remove();popEl=null;$$('[aria-expanded="true"]').forEach(b=>b.setAttribute('aria-expanded','false'))}}
function pop(anchor,html,opt){closePop();opt=opt||{};const p=document.createElement('div');p.className='pop '+(opt.cls||'');p.innerHTML=html;p.setAttribute('role','menu');$('#popRoot').appendChild(p);popEl=p;
  anchor.setAttribute('aria-expanded','true');
  const r=anchor.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight,vw=innerWidth,vh=innerHeight;
  let left=opt.left?r.left:r.right-w;left=Math.max(8,Math.min(left,vw-w-8));let top=r.bottom+6;if(top+h>vh-8&&r.top-h-6>8)top=r.top-h-6;
  if(vw<600&&opt.sheet){p.style.left='8px';p.style.right='8px';p.style.width='auto'}else p.style.left=left+'px';p.style.top=Math.max(8,top)+'px';
  p.addEventListener('click',e=>{const b=e.target.closest('[data-mi]');if(b&&opt.on){const v=b.dataset.mi;closePop();opt.on(v,b)}});
  const f=p.querySelector('.mi');if(f&&opt.focus!==false)f.focus();return p}
function menuItems(items){return items.map(i=>i==='-'?'<div class="msep"></div>':'<button class="mi '+(i.danger?'danger':'')+'" role="menuitem" data-mi="'+esc(i.v)+'">'+(i.icon?ic(i.icon):'')+'<span>'+esc(i.l)+'</span>'+(i.on?'<span class="chk">'+ic('check','sm')+'</span>':'')+'</button>').join('')}
document.addEventListener('mousedown',e=>{if(popEl&&!popEl.contains(e.target)&&!e.target.closest('[aria-expanded="true"]'))closePop()});
addEventListener('resize',()=>closePop());
document.addEventListener('scroll',e=>{if(popEl&&!popEl.contains(e.target))closePop()},true);

/* ===== Charts ===== */
const CHARTS=[];
function disposeCharts(){CHARTS.splice(0).forEach(r=>r.disconnect())}
function niceStep(v){const p=10**Math.floor(Math.log10(v||1)),m=v/p;return(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
function mount(el,draw){if(!el)return;const ro=new ResizeObserver(()=>{if(el.isConnected&&el.clientWidth)draw()});ro.observe(el);CHARTS.push(ro)}
function tipHTML(title,rows){return '<b>'+esc(title)+'</b>'+rows.map(r=>'<div class="tr"><i style="background:'+r.c+'"></i>'+esc(r.n)+': <strong>'+esc(r.v)+'</strong></div>').join('')}
function placeTip(tip,el,x,y){tip.style.opacity=1;const tw=tip.offsetWidth,th=tip.offsetHeight,W=el.clientWidth;let l=x+14;if(l+tw>W)l=x-tw-14;if(l<0)l=Math.max(0,(W-tw)/2);tip.style.left=l+'px';tip.style.top=Math.max(0,y-th/2)+'px'}
function lineChart(el,o){mount(el,()=>{const W=el.clientWidth,H=el.clientHeight,sm=W<520;const fmt=o.fmt||kfmt,tf=o.tipFmt||(v=>num(v));
  const pad={l:sm?36:48,r:sm?8:14,t:10,b:26};const n=o.labels.length;const all=o.series.flatMap(s=>s.data);const mx=Math.max(...all,1);const st=niceStep(mx/4),top=st*Math.ceil(mx/st);
  const iw=W-pad.l-pad.r,ih=H-pad.t-pad.b;const x=i=>pad.l+(n<2?iw/2:i*iw/(n-1)),y=v=>pad.t+ih*(1-v/top);
  let g='';for(let v=0;v<=top+1e-9;v+=st){g+='<line x1="'+pad.l+'" x2="'+(W-pad.r)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#EEF1F6"/><text x="'+(pad.l-8)+'" y="'+(y(v)+4)+'" text-anchor="end">'+(o.prefix||'')+fmt(v)+'</text>'}
  const step=Math.ceil(n/(sm?4:9));o.labels.forEach((l,i)=>{if(i%step===0||i===n-1&&(n-1)%step>step/2)g+='<text x="'+x(i)+'" y="'+(H-6)+'" text-anchor="middle">'+esc(sm&&o.short?o.short(l):l)+'</text>'});
  let p='';o.series.forEach(s=>{const d=s.data.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');if(s.area)p+='<path d="'+d+'L'+x(n-1)+' '+y(0)+'L'+x(0)+' '+y(0)+'Z" fill="'+s.c+'" opacity=".08"/>';p+='<path d="'+d+'" fill="none" stroke="'+s.c+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" '+(s.dash?'stroke-dasharray="5 5"':'')+'/>'});
  el.innerHTML='<svg width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(o.label||'Line chart')+'">'+g+p+'<g class="hv" style="display:none"><line class="hl" y1="'+pad.t+'" y2="'+(pad.t+ih)+'" stroke="#CBD3E1" stroke-dasharray="3 3"/>'+o.series.map(s=>'<circle r="4.5" fill="#fff" stroke="'+s.c+'" stroke-width="2.2"/>').join('')+'</g><rect x="'+pad.l+'" y="0" width="'+iw+'" height="'+H+'" fill="transparent" class="ov"/></svg><div class="tip"></div>';
  const ov=el.querySelector('.ov'),hv=el.querySelector('.hv'),tip=el.querySelector('.tip'),cs=hv.querySelectorAll('circle'),hl=hv.querySelector('.hl');
  const mv=e=>{const r=el.getBoundingClientRect();const mx2=e.clientX-r.left;const i=Math.max(0,Math.min(n-1,Math.round((mx2-pad.l)/(n<2?1:iw/(n-1)))));hv.style.display='';hl.setAttribute('x1',x(i));hl.setAttribute('x2',x(i));
    o.series.forEach((s,k)=>{cs[k].setAttribute('cx',x(i));cs[k].setAttribute('cy',y(s.data[i]))});tip.innerHTML=tipHTML(o.labels[i],o.series.map(s=>({c:s.c,n:s.name,v:tf(s.data[i])})));placeTip(tip,el,x(i),y(Math.max(...o.series.map(s=>s.data[i]))))};
  ov.addEventListener('pointermove',mv);ov.addEventListener('pointerdown',mv);ov.addEventListener('pointerleave',()=>{hv.style.display='none';tip.style.opacity=0})})}
function barChart(el,o){mount(el,()=>{const W=el.clientWidth,H=el.clientHeight,sm=W<520;const fmt=o.fmt||kfmt,tf=o.tipFmt||(v=>num(v));
  const pad={l:sm?34:48,r:8,t:10,b:26};const n=o.labels.length,S=o.series.length;const tot=i=>o.stacked?o.series.reduce((a,s)=>a+s.data[i],0):Math.max(...o.series.map(s=>s.data[i]));
  const mx=Math.max(1,...o.labels.map((_,i)=>tot(i)));const st=niceStep(mx/4),top=st*Math.ceil(mx/st);const iw=W-pad.l-pad.r,ih=H-pad.t-pad.b;const bw=iw/n;const y=v=>pad.t+ih*(1-v/top);
  let g='';for(let v=0;v<=top+1e-9;v+=st)g+='<line x1="'+pad.l+'" x2="'+(W-pad.r)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#EEF1F6"/><text x="'+(pad.l-8)+'" y="'+(y(v)+4)+'" text-anchor="end">'+(o.prefix||'')+fmt(v)+'</text>';
  const step=Math.ceil(n/(sm?5:12));let b='';
  o.labels.forEach((l,i)=>{const gx=pad.l+i*bw;if(i%step===0)g+='<text x="'+(gx+bw/2)+'" y="'+(H-6)+'" text-anchor="middle">'+esc(sm&&o.short?o.short(l):l)+'</text>';
    if(o.stacked){let acc=0;const w=Math.min(34,bw*.56);o.series.forEach((s,k)=>{const v=s.data[i];const y0=y(acc),y1=y(acc+v);acc+=v;b+='<rect x="'+(gx+(bw-w)/2)+'" y="'+y1+'" width="'+w+'" height="'+Math.max(0,y0-y1)+'" fill="'+s.c+'" '+(k===S-1?'rx="3"':'')+'/>'})}
    else{const gw=Math.min(bw*.7,S*22),w=gw/S-2;o.series.forEach((s,k)=>{const v=s.data[i];b+='<rect x="'+(gx+(bw-gw)/2+k*(w+2))+'" y="'+y(v)+'" width="'+Math.max(1,w)+'" height="'+Math.max(0,y(0)-y(v))+'" rx="3" fill="'+s.c+'"/>'})}
    b+='<rect class="hit" data-i="'+i+'" x="'+gx+'" y="'+pad.t+'" width="'+bw+'" height="'+ih+'" fill="transparent"/>'});
  el.innerHTML='<svg width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(o.label||'Bar chart')+'">'+g+'<rect class="hb" x="0" y="'+pad.t+'" width="'+bw+'" height="'+ih+'" fill="#F3F6FB" style="display:none"/>'+b+'</svg><div class="tip"></div>';
  const tip=el.querySelector('.tip'),hb=el.querySelector('.hb');const svg=el.querySelector('svg');svg.insertBefore(hb,svg.querySelector('rect:not(.hb)'));
  const mv=e=>{const h=e.target.closest('.hit');if(!h)return;const i=+h.dataset.i;hb.style.display='';hb.setAttribute('x',pad.l+i*bw);tip.innerHTML=tipHTML(o.labels[i],o.series.map(s=>({c:s.c,n:s.name,v:tf(s.data[i])})));placeTip(tip,el,pad.l+i*bw+bw/2,y(tot(i)))};
  svg.addEventListener('pointermove',mv);svg.addEventListener('pointerdown',mv);svg.addEventListener('pointerleave',()=>{hb.style.display='none';tip.style.opacity=0})})}
function donut(items,center,sub){const tot=items.reduce((a,b)=>a+b.v,0)||1;let acc=0;const R=52,Cc=2*Math.PI*R;
  const arcs=items.map(it=>{const len=it.v/tot*Cc;const s='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+it.c+'" stroke-width="14" stroke-dasharray="'+Math.max(0,len-1.5)+' '+(Cc-len+1.5)+'" stroke-dashoffset="'+(-acc)+'"><title>'+esc(it.l+': '+it.v)+'</title></circle>';acc+=len;return s}).join('');
  return '<div class="donut-w"><div class="donut"><svg viewBox="0 0 120 120" role="img" aria-label="Distribution chart"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="#EEF1F6" stroke-width="14"/>'+arcs+'</svg><div class="ctr"><b>'+esc(center)+'</b><small>'+esc(sub)+'</small></div></div><div class="dl">'+items.map(it=>'<div><i style="background:'+it.c+'"></i><span>'+esc(it.l)+'</span><b>'+esc(it.fv||it.v)+'</b><span class="muted" style="width:40px;text-align:right">'+Math.round(it.v/tot*100)+'%</span></div>').join('')+'</div></div>'}
function hbars(items,max,fmt){max=max||Math.max(...items.map(i=>i.v),1);return '<div class="hbar">'+items.map(i=>'<div class="hr"><span title="'+esc(i.l)+'">'+esc(i.l)+'</span><div class="bar"><i style="width:'+(i.v/max*100)+'%;background:'+(i.c||'var(--primary)')+'"></i></div><b>'+esc(fmt?fmt(i.v):i.v)+'</b></div>').join('')+'</div>'}
function legend(s){return '<div class="legend">'+s.map(x=>'<span><i style="background:'+x.c+'"></i>'+esc(x.name||x.l)+'</span>').join('')+'</div>'}

/* ===== Copy / export ===== */
function exportModal(title,rows){const text=csv(rows);const m=modal({title,sub:rows.length-1+' rows · CSV',size:'lg',body:'<p class="muted" style="margin-bottom:10px">Copy the CSV below and paste it into Excel, Google Sheets or any BI tool.</p><textarea class="ta" readonly style="min-height:260px;font:12px/1.5 ui-monospace,Menlo,monospace">'+esc(text)+'</textarea>',
  foot:'<button class="btn" data-close>Close</button><button class="btn primary" data-copy>'+ic('copy')+'Copy CSV</button>'});
  m.querySelector('[data-copy]').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);toast('CSV copied to clipboard')}catch(e){const ta=m.querySelector('textarea');ta.focus();ta.select();toast('Select all is ready — press Ctrl/⌘+C to copy','info')}})}
function readImage(file,size){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=size;const s=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,size,size);res(c.toDataURL('image/jpeg',.85))};img.onerror=rej;img.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
