'use strict';
/* ===== Seed data (deterministic, relative to today) ===== */
const DEPTS=[
 {id:'eng',name:'Engineering',n:72,c:'#2457D6',budget:3120000,desc:'Builds and runs the Nexora platform and client delivery engineering.',head:'VP of Engineering',titles:['Software Engineer','Senior Software Engineer','Staff Engineer','QA Engineer','DevOps Engineer','Frontend Engineer','Backend Engineer','Data Engineer','Engineering Manager']},
 {id:'sal',name:'Sales',n:34,c:'#1FA39A',budget:1460000,desc:'New business, renewals and strategic accounts across regions.',head:'VP of Sales',titles:['Account Executive','Senior Account Executive','Sales Development Rep','Sales Manager','Solutions Consultant']},
 {id:'cs',name:'Customer Success',n:28,c:'#EFA23A',budget:980000,desc:'Onboarding, adoption and retention for enterprise customers.',head:'Director of Customer Success',titles:['Customer Success Manager','Support Specialist','Implementation Lead','Technical Account Manager']},
 {id:'ops',name:'Operations',n:26,c:'#7A68DE',budget:1050000,desc:'Business operations, procurement, facilities and PMO.',head:'Head of Operations',titles:['Operations Analyst','Project Manager','Program Manager','Procurement Specialist','Facilities Coordinator']},
 {id:'mkt',name:'Marketing',n:22,c:'#E2596B',budget:1240000,desc:'Brand, demand generation, content and product marketing.',head:'Director of Marketing',titles:['Product Marketing Manager','Content Strategist','Growth Marketer','Marketing Designer','Events Manager']},
 {id:'prd',name:'Product',n:18,c:'#3B82B6',budget:890000,desc:'Product strategy, discovery and roadmap delivery.',head:'VP of Product',titles:['Product Manager','Senior Product Manager','Product Analyst','Technical Product Owner']},
 {id:'hr',name:'Human Resources',n:18,c:'#4F8A3C',budget:640000,desc:'Talent acquisition, people operations and learning.',head:'HR Director',titles:['HR Business Partner','Talent Acquisition Specialist','People Operations Specialist','L&D Manager','Payroll Specialist']},
 {id:'des',name:'Design',n:16,c:'#B4588F',budget:610000,desc:'Product design, research and design systems.',head:'Head of Design',titles:['Product Designer','Senior Product Designer','UX Researcher','Visual Designer']},
 {id:'fin',name:'Finance',n:14,c:'#5B6B85',budget:720000,desc:'Accounting, FP&A, billing and compliance.',head:'Finance Director',titles:['Financial Analyst','Accountant','Billing Specialist','FP&A Manager','Controller']}];
const FN=['Aarav','Priya','Liam','Sofia','Noah','Ananya','Ethan','Meera','Lucas','Isha','Mateo','Zara','Oliver','Kavya','Daniel','Hannah','Rohan','Chloe','Arjun','Emily','Kenji','Fatima','Samuel','Nina','Vikram','Grace','Omar','Leah','Dev','Maya','Jonas','Aisha','Ryan','Elena','Karan','Olivia','Hiro','Sara','Marcus','Tara','Felix','Diya','Adrian','Julia','Nikhil','Ava','Tomás','Riya','Gabriel','Mei','Aditya','Lena','Caleb','Neha','Victor','Ines','Siddharth','Clara','Yusuf','Amara'];
const LN=['Sharma','Patel','Johnson','Garcia','Chen','Iyer','Williams','Kapoor','Müller','Nair','Rossi','Khan','Brown','Reddy','Kim','Fischer','Mehta','Martin','Gupta','Lopez','Tanaka','Ali','Davis','Novak','Rao','Wilson','Hassan','Cohen','Joshi','Silva','Berg','Okafor','Clarke','Petrova','Malhotra','Anderson','Sato','Larsen','Thomas','Desai','Schmidt','Menon','Evans','Costa','Kulkarni','Taylor','Ramos','Bhat','Moreau','Wang'];
const LOCS=['Bengaluru','Pune','London','New York','Austin','Singapore','Berlin','Toronto','Remote'];
const CLIENTS=[['Halcyon Health','Healthcare','Dr. Ruth Alvarez','Boston, MA'],['Brightline Logistics','Logistics','Marcus Webb','Chicago, IL'],['Meridian Bank','Financial Services','Sanjay Varma','New York, NY'],['Vantage Retail Group','Retail','Claire Dubois','Seattle, WA'],['Kestrel Aerospace','Aerospace','Thomas Grant','Denver, CO'],['Solace Insurance','Insurance','Linda Park','Hartford, CT'],['Orbit Telecom','Telecommunications','Ahmed Rahman','Dallas, TX'],['Cobalt Manufacturing','Manufacturing','Erik Johansson','Detroit, MI'],['Lumen Education','Education','Priscilla Moore','Austin, TX'],['Pinecrest Hospitality','Hospitality','Daniel Ortiz','Miami, FL'],['Arcadia Foods','Food & Beverage','Hannah Lee','Portland, OR'],['Summit Legal Partners','Legal','Jonathan Hale','Washington, DC'],['Tidewater Shipping','Logistics','Grace Okoye','Houston, TX'],['Evergreen Pharma','Pharmaceuticals','Dr. Kevin Shah','San Diego, CA'],['Quantum Analytics Co.','Technology','Mia Fernandes','San Francisco, CA'],['Riverstone Realty','Real Estate','Paul Nguyen','Atlanta, GA'],['Atlas Mobility','Automotive','Sven Lindqvist','Phoenix, AZ'],['Northgate Utilities','Energy','Rebecca Stone','Minneapolis, MN']];
const PTYPES=[['ERP Migration','Move legacy finance and inventory modules onto the cloud ERP with a zero-downtime cut-over.'],['Customer Portal','Self-service portal for orders, invoices, contracts and support tickets.'],['Mobile App Redesign','Rebuild of the field and customer mobile apps with a new design system.'],['Data Warehouse Modernization','Consolidate reporting sources into a governed cloud warehouse with dbt models.'],['Payroll Integration','Connect HRMS and payroll providers with automated reconciliation.'],['CRM Rollout','Configure CRM pipelines, territories and integrations for the sales team.'],['SOC 2 Readiness','Controls, policies and evidence collection for SOC 2 Type II audit.'],['Analytics Dashboard Suite','Executive and operational dashboards with role-based access.'],['Supply Chain Visibility','Real-time shipment tracking, ETAs and exception alerts.'],['E-commerce Replatform','Migrate storefront and checkout to a headless commerce stack.'],['HRMS Implementation','Core HR, onboarding and leave workflows for 3,000 staff.'],['Cloud Cost Optimization','Rightsizing, reservations and FinOps reporting across AWS accounts.'],['AI Support Assistant','LLM-powered triage and answer suggestions for the support desk.'],['Billing System Upgrade','Usage-based billing, dunning and revenue recognition.'],['Field Service App','Scheduling, dispatch and offline work orders for technicians.'],['Identity & SSO Rollout','Single sign-on, MFA and lifecycle provisioning for all apps.']];
const TASKS=['Finalize API contract for invoice sync','Design onboarding flow screens','Set up staging environment','Write UAT test scripts','Migrate customer master data','Review security questionnaire','Prepare steering committee deck','Configure SSO for pilot group','Build revenue dashboard filters','Fix timezone bug in scheduler','Draft data retention policy','Load test checkout service','Update runbook for on-call','Map legacy GL accounts','Interview pilot users','Create component library tokens','Implement role-based access','Optimize warehouse query costs','Set up error monitoring alerts','Translate UI strings (DE, FR)','Reconcile October payroll export','Plan cut-over weekend','QA offline sync on Android','Document integration endpoints','Run accessibility audit','Prepare training materials','Negotiate vendor SLA renewal','Set up CI pipeline for mobile','Design empty and error states','Archive deprecated reports','Validate tax rules for EU','Configure dunning emails','Build shipment ETA model','Clean up duplicate CRM accounts','Review sprint retro actions','Add audit log export','Test MFA recovery flow','Refine pricing page copy','Benchmark search latency','Approve final brand assets'];
const DOCS=[['Master Services Agreement – Meridian Bank','PDF','Contracts'],['SOW – Halcyon Customer Portal','DOCX','Contracts'],['Q3 Board Financial Pack','XLSX','Finance'],['FY27 Budget Planning Model','XLSX','Finance'],['Employee Handbook 2026','PDF','HR Policies'],['Leave & Attendance Policy','PDF','HR Policies'],['Remote Work Guidelines','DOCX','HR Policies'],['ERP Migration – Solution Design','DOCX','Projects'],['Cut-over Runbook v3','DOCX','Projects'],['Mobile App – UI Kit','FIG','Design'],['Brand Guidelines','PDF','Design'],['Steering Committee – November','PPTX','Projects'],['Data Processing Addendum','PDF','Contracts'],['Expense Reimbursement Policy','PDF','HR Policies'],['Vendor Risk Assessment','XLSX','Finance'],['Architecture Decision Records','DOCX','Projects'],['Customer Journey Maps','FIG','Design'],['NDA – Kestrel Aerospace','PDF','Contracts'],['Invoice Register – October','XLSX','Finance'],['Quarterly Business Review – Vantage','PPTX','Projects']];

function seed(){
  const R=rng(20261128),pick=a=>a[Math.floor(R()*a.length)],ri=(a,b)=>a+Math.floor(R()*(b-a+1));
  const T=TODAY,D=n=>iso(addDays(T,n));const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const emps=[],used=new Set();let seq=1001;
  const mk=(dept,title,fn,ln)=>{let f=fn||pick(FN),l=ln||pick(LN),k=f+' '+l,t=0;while(used.has(k)&&t++<40){f=pick(FN);l=pick(LN);k=f+' '+l}used.add(k);
    const joinedAgo=ri(20,3400);const id='EMP-'+(seq++);
    const e={id,fn:f,ln:l,name:f+' '+l,email:(f+'.'+l).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z.]/g,'')+'@nexora.io',phone:'+1 (555) '+ri(200,899)+'-'+String(ri(1000,9999)),
      dept,title,joined:D(-joinedAgo),type:R()<.86?'Full-time':R()<.7?'Contract':'Intern',status:'Active',loc:pick(LOCS),dob:iso(new Date(ri(1972,2001),ri(0,11),ri(1,28))),
      address:ri(12,980)+' '+pick(['Park Avenue','Maple Street','Harbor Road','Lake View Drive','Cedar Lane','MG Road','King Street','Elm Court'])+', '+pick(LOCS==='x'?[]:['Suite 4','Apt 12B','Floor 3','Unit 7']),
      emergency:pick(FN)+' '+l+' · +1 (555) '+ri(200,899)+'-'+ri(1000,9999),manager:null,role:'employee',photo:null,band:pick(['L2','L3','L4','L5','L6']),skills:[]};
    if(joinedAgo<90)e.status='Probation';return e};
  const alex=mk('ops','Head of Operations','Alex','Morgan');alex.joined='2019-04-15';alex.status='Active';alex.type='Full-time';alex.role='admin';alex.loc='New York';alex.email='alex.morgan@nexora.io';alex.band='L7';emps.push(alex);
  const heads={};heads.ops=alex.id;
  DEPTS.forEach(dp=>{const cnt=dp.n-(dp.id==='ops'?1:0);for(let i=0;i<cnt;i++){const isHead=i===0&&dp.id!=='ops';const e=mk(dp.id,isHead?dp.head:pick(dp.titles));if(isHead){heads[dp.id]=e.id;e.role='manager';e.band='L7';e.status='Active'}emps.push(e)}});
  emps.forEach(e=>{if(e.id!==heads[e.dept])e.manager=heads[e.dept];else if(e.id!==alex.id)e.manager=alex.id});
  // new hires this month
  emps.filter(e=>e.role==='employee'&&e.id!==alex.id).slice(5,9).forEach((e,i)=>{e.joined=D(-[1,4,8,13][i]);e.status='Probation'});
  // a few on leave
  shuffle(emps.filter(e=>e.id!==alex.id&&e.status==='Active')).slice(0,7).forEach(e=>e.status='On Leave');
  emps.filter(e=>/Manager|Lead|Director|Head|VP/.test(e.title)&&e.role==='employee').forEach(e=>e.role='manager');
  const hrOne=emps.find(e=>e.dept==='hr'&&e.role==='employee');if(hrOne)hrOne.role='hr';const finOne=emps.find(e=>e.dept==='fin'&&e.role==='employee');if(finOne)finOne.role='finance';
  const departments=DEPTS.map(d=>({id:d.id,name:d.name,head:heads[d.id],budget:d.budget,color:d.c,desc:d.desc,titles:d.titles}));

  const clients=CLIENTS.map((c,i)=>({id:'CL-'+(301+i),name:c[0],industry:c[1],contact:c[2],email:c[2].replace(/^Dr\. /,'').toLowerCase().split(' ')[0]+'@'+c[0].toLowerCase().replace(/[^a-z]/g,'').slice(0,14)+'.com',
    phone:'+1 (555) '+ri(300,899)+'-'+ri(1000,9999),city:c[3],status:i===16?'Prospect':i===17?'Prospect':i===12?'Inactive':'Active',since:D(-ri(120,1500)),contract:0,website:'www.'+c[0].toLowerCase().replace(/[^a-z]/g,'')+'.com',
    owner:pick(emps.filter(e=>e.dept==='sal')).id,size:pick(['200–500','500–1,000','1,000–5,000','5,000+']),invoices:[],comms:[]}));

  const pmPool=emps.filter(e=>/Project Manager|Program Manager|Engineering Manager|Product Manager|Implementation Lead|Senior Product Manager/.test(e.title));
  const statuses=shuffle([...Array(30).fill('In Progress'),...Array(6).fill('Delayed'),...Array(4).fill('On Hold'),...Array(12).fill('Completed')]);
  const projects=[];const usedN=new Set();
  statuses.forEach((st,i)=>{let cl,tp,nm,t=0;do{cl=clients[i<36?i%16:ri(0,15)];tp=pick(PTYPES);nm=cl.name.split(' ')[0]+' '+tp[0]}while(usedN.has(nm)&&t++<50);usedN.add(nm);
    let start,due,progress;
    if(st==='Completed'){start=D(-ri(150,420));due=iso(addDays(start,ri(70,160)));progress=100}
    else if(st==='Delayed'){start=D(-ri(120,260));due=D(-ri(3,30));progress=ri(48,82)}
    else if(st==='On Hold'){start=D(-ri(40,160));due=D(ri(30,140));progress=ri(12,55)}
    else{start=D(-ri(20,200));due=D(ri(i<6?2:12,i<6?20:220));progress=ri(18,88)}
    const team=shuffle(emps.filter(e=>['eng','des','prd','cs','ops'].includes(e.dept))).slice(0,ri(4,7)).map(e=>e.id);
    const budget=ri(6,48)*5000;
    const msNames=['Discovery & requirements','Design sign-off','Build & integration','UAT & launch'];
    const p={id:'PRJ-'+(2401+i),name:nm,desc:tp[1],client:cl.id,manager:pick(pmPool).id,team,start,due,priority:pick(['Low','Medium','Medium','High','High','Critical']),status:st,progress,budget,spent:Math.round(budget*Math.min(1.08,progress/100*(0.85+R()*.3))),
      archived:false,milestones:msNames.map((m,k)=>({id:'MS'+k,t:m,due:iso(addDays(start,Math.round(dd(start,due)*(k+1)/4))),done:progress>=(k+1)*25-(k===3?0:5)})),comments:[],created:start};
    if(R()<.5)p.comments.push({id:uid('CM'),by:p.manager,text:pick(['Client signed off on the revised scope. Moving into build next sprint.','Flagging a dependency on the client IT team for VPN access — escalated today.','Demo went well. Two change requests logged for the reporting module.','Velocity is back on track after the holiday dip.']),ts:Date.now()-ri(2,120)*3600e3});
    projects.push(p)});
  projects[0].priority='Critical';
  // contract values from projects
  clients.forEach(c=>{const ps=projects.filter(p=>p.client===c.id);c.contract=ps.reduce((a,p)=>a+p.budget,0)+(c.status==='Prospect'?ri(4,12)*10000:0);
    let inv=4100+clients.indexOf(c)*10;ps.slice(0,4).forEach((p,k)=>{const amt=Math.round(p.budget*(0.25+R()*.2)/100)*100;const issued=D(-ri(5,150));const due2=iso(addDays(issued,30));
      c.invoices.push({id:'INV-'+(inv+k),project:p.id,amount:amt,issued,due:due2,status:dd(due2,T)>0?(R()<.75?'Paid':'Overdue'):'Due'})});
    c.comms=[{id:uid('CO'),type:'Meeting',text:'Quarterly business review — reviewed roadmap and renewal timeline.',by:c.owner,ts:Date.now()-ri(3,30)*864e5},{id:uid('CO'),type:'Email',text:'Shared updated SOW and revised milestone dates.',by:c.owner,ts:Date.now()-ri(31,70)*864e5}]});

  const tstat=['todo','progress','review','done'];
  const tasks=TASKS.map((t,i)=>{const p=projects.filter(x=>x.status!=='Completed')[i%38];const st=i<11?'todo':i<22?'progress':i<30?'review':'done';const cl=ri(2,5);const doneN=st==='done'?cl:st==='review'?cl-1:ri(0,cl-1);
    return{id:'TSK-'+(5101+i),title:t,desc:'Part of '+p.name+'. Coordinate with the project manager on acceptance criteria and attach evidence to the ticket when complete.',project:p.id,assignee:pick(p.team),priority:pick(['Low','Medium','Medium','High','Critical']),status:st,due:D(st==='done'?-ri(1,12):ri(-4,24)),
      checklist:Array.from({length:cl},(_,k)=>({id:'c'+k,t:['Draft','Peer review','Update documentation','Stakeholder sign-off','Deploy to staging'][k],done:k<doneN})),comments:i%3===0?[{id:uid('CM'),by:p.manager,text:'Please prioritise this before the client demo.',ts:Date.now()-ri(1,40)*3600e3}]:[],created:Date.now()-ri(2,30)*864e5}});
  tasks[0].assignee=alex.id;tasks[12].assignee=alex.id;tasks[23].assignee=alex.id;

  const ltypes=['Annual Leave','Sick Leave','Casual Leave','Parental Leave','Unpaid Leave','Work From Home'];
  const reasons={'Annual Leave':['Family vacation','Travelling home for the holidays','Personal trip'],'Sick Leave':['Fever and doctor-advised rest','Medical appointment and recovery'],'Casual Leave':['Personal errands','Moving to a new apartment','Attending a family function'],'Parental Leave':['Birth of second child'],'Unpaid Leave':['Extended personal travel'],'Work From Home':['Home repairs scheduled','Waiting for a delivery']};
  const leaves=[];const lemp=shuffle(emps.filter(e=>e.id!==alex.id)).slice(0,42);
  lemp.forEach((e,i)=>{const type=i<2?'Parental Leave':pick(ltypes.filter(x=>x!=='Parental Leave'));const st=i<11?'Pending':i<34?'Approved':'Rejected';const off=st==='Pending'?ri(2,30):ri(-60,10);const from=D(off);const len=type==='Parental Leave'?40:ri(1,5);const to=iso(addDays(from,len-1));
    leaves.push({id:'LV-'+(7001+i),emp:e.id,type,from,to,days:Math.max(1,workdays(from,to)),reason:pick(reasons[type]),status:st,applied:Date.now()-ri(1,20)*864e5,by:st==='Pending'?null:heads[e.dept],comment:st==='Rejected'?'Overlaps with release freeze. Please pick alternate dates.':st==='Approved'?'Approved. Enjoy your time off.':''})});
  // on-leave employees get a current approved leave
  emps.filter(e=>e.status==='On Leave').forEach((e,i)=>leaves.push({id:'LV-'+(7100+i),emp:e.id,type:'Annual Leave',from:D(-ri(1,3)),to:D(ri(2,8)),days:5,reason:'Planned vacation',status:'Approved',applied:Date.now()-20*864e5,by:heads[e.dept],comment:'Approved.'}));

  const wkStart=iso(addDays(T,-((pd(T).getDay()+6)%7)-7));
  const tsSubs=shuffle(emps.filter(e=>['eng','des','prd','cs'].includes(e.dept))).slice(0,22).map((e,i)=>{const h=ri(2280,2760);const ps=projects.filter(p=>p.team.includes(e.id)).slice(0,3);
    return{id:'TS-'+(9001+i),emp:e.id,week:wkStart,mins:h,ot:Math.max(0,h-2400),split:(ps.length?ps:[projects[0]]).map((p,k,a)=>({project:p.id,mins:Math.round(h/a.length)})),status:i<7?'Pending':i<19?'Approved':'Rejected',comment:i>=19?'Missing hours for Friday — please resubmit.':'',ts:Date.now()-ri(1,4)*864e5}});

  const now=Date.now();const ago=h=>now-h*3600e3;
  const newJoin=emps.filter(e=>e.status==='Probation').sort((a,b)=>b.joined.localeCompare(a.joined));
  const activities=[
    {type:'join',text:'<b>'+esc(newJoin[0]?newJoin[0].name:'Maya Chen')+'</b> joined <b>'+esc(newJoin[0]?Dp0(newJoin[0].dept):'Design')+'</b> as '+esc(newJoin[0]?newJoin[0].title:'Product Designer'),link:newJoin[0]?'employee-'+newJoin[0].id:'',ts:ago(1.2)},
    {type:'task',text:'<b>'+esc(E0(tasks[31].assignee))+'</b> completed <b>'+esc(tasks[31].title)+'</b>',link:'tasks',ts:ago(2.5)},
    {type:'project',text:'<b>'+esc(projects[1].name)+'</b> moved to '+esc(projects[1].progress)+'% complete',link:'project-'+projects[1].id,ts:ago(3.1)},
    {type:'leave',text:'Leave approved for <b>'+esc(E0(leaves[12].emp))+'</b> · '+esc(leaves[12].type),link:'leave',ts:ago(4.4)},
    {type:'client',text:'New client added: <b>Atlas Mobility</b>',link:'client-CL-317',ts:ago(6)},
    {type:'task',text:'<b>'+esc(E0(tasks[33].assignee))+'</b> completed <b>'+esc(tasks[33].title)+'</b>',link:'tasks',ts:ago(9)},
    {type:'project',text:'Milestone <b>Design sign-off</b> reached on <b>'+esc(projects[4].name)+'</b>',link:'project-'+projects[4].id,ts:ago(22)},
    {type:'join',text:'<b>'+esc(newJoin[1]?newJoin[1].name:'Omar Ali')+'</b> joined <b>'+esc(newJoin[1]?Dp0(newJoin[1].dept):'Engineering')+'</b>',link:newJoin[1]?'employee-'+newJoin[1].id:'',ts:ago(27)},
    {type:'leave',text:'Leave approved for <b>'+esc(E0(leaves[15].emp))+'</b> · '+esc(leaves[15].type),link:'leave',ts:ago(30)},
    {type:'client',text:'Contract renewed with <b>Meridian Bank</b>',link:'client-CL-303',ts:ago(50)}].map((a,i)=>Object.assign({id:'ACT-'+i,by:alex.id},a));
  function E0(id){const e=emps.find(x=>x.id===id);return e?e.name:''}
  function Dp0(id){const d=DEPTS.find(x=>x.id===id);return d?d.name:''}
  const notifications=[
    {type:'task',text:'You were assigned <b>'+esc(tasks[0].title)+'</b>',link:'tasks',ts:ago(.4),read:false},
    {type:'approval',text:'7 timesheets are waiting for your approval',link:'timesheets',ts:ago(1),read:false},
    {type:'leave',text:'<b>'+esc(E0(leaves[0].emp))+'</b> requested '+leaves[0].days+' day(s) of '+esc(leaves[0].type),link:'leave',ts:ago(2),read:false},
    {type:'deadline',text:'<b>'+esc(projects.filter(p=>p.status==='In Progress').sort((a,b)=>a.due.localeCompare(b.due))[0].name)+'</b> is due soon',link:'projects',ts:ago(3),read:false},
    {type:'project',text:'<b>'+esc(projects[2].name)+'</b> status changed to '+esc(projects[2].status),link:'project-'+projects[2].id,ts:ago(5),read:false},
    {type:'leave',text:'<b>'+esc(E0(leaves[1].emp))+'</b> requested '+esc(leaves[1].type),link:'leave',ts:ago(20),read:true},
    {type:'task',text:'Task <b>'+esc(tasks[12].title)+'</b> is due this week',link:'tasks',ts:ago(26),read:true},
    {type:'project',text:'New comment on <b>'+esc(projects[3].name)+'</b>',link:'project-'+projects[3].id,ts:ago(48),read:true}].map((n,i)=>Object.assign({id:'N-'+i},n));

  const owners=emps.filter(e=>['ops','fin','hr','prd','des'].includes(e.dept));
  const documents=DOCS.map((d,i)=>({id:'DOC-'+(401+i),name:d[0],ext:d[1],folder:d[2],project:d[2]==='Projects'?projects[i%10].id:'',size:ri(120,9800)*1024,owner:pick(owners).id,modified:Date.now()-ri(1,90)*864e5}));

  const meetings=[{t:'Executive leadership sync',when:D(0)+'T15:00',with:'Leadership team'},{t:'Meridian Bank – renewal negotiation',when:D(1)+'T11:30',with:'Sanjay Varma'},{t:'Quarterly business review – Vantage',when:D(3)+'T10:00',with:'Claire Dubois'},{t:'Board pre-read review',when:D(5)+'T16:00',with:'Finance team'}];

  const mods=['projects','tasks','employees','clients','timesheets','leave','reports','settings'];
  const all=(v,c,e,d,a)=>Object.fromEntries(mods.map(m=>[m,{view:v,create:c,edit:e,delete:d,approve:a}]));
  const roles=[{id:'admin',name:'Administrator',desc:'Full access to every module and workspace setting.',perms:all(true,true,true,true,true)},
    {id:'manager',name:'Manager',desc:'Manages projects and team; approves leave and timesheets.',perms:Object.assign(all(true,true,true,false,true),{settings:{view:true,create:false,edit:false,delete:false,approve:false}})},
    {id:'hr',name:'HR',desc:'Manages employee records, leave and attendance.',perms:Object.assign(all(true,false,false,false,false),{employees:{view:true,create:true,edit:true,delete:true,approve:false},leave:{view:true,create:true,edit:true,delete:true,approve:true},timesheets:{view:true,create:true,edit:true,delete:false,approve:true}})},
    {id:'finance',name:'Finance',desc:'Access to clients, invoices and financial reports.',perms:Object.assign(all(true,false,false,false,false),{clients:{view:true,create:true,edit:true,delete:false,approve:true},reports:{view:true,create:true,edit:true,delete:false,approve:false}})},
    {id:'employee',name:'Employee',desc:'Works on assigned tasks, logs time and requests leave.',perms:Object.assign(all(false,false,false,false,false),{projects:{view:true,create:false,edit:false,delete:false,approve:false},tasks:{view:true,create:true,edit:true,delete:false,approve:false},leave:{view:true,create:true,edit:false,delete:false,approve:false},timesheets:{view:true,create:true,edit:true,delete:false,approve:false}})}];

  const revenue=[61200,63800,66400,64900,69800,72300,71100,74600,76900,79400,78900,84250];
  const expenses=[48300,49100,50800,51900,52600,54100,55400,55900,57300,58800,59600,61400];

  return{v:1,meId:alex.id,ws:'Nexora HQ',employees:emps,departments,clients,projects,tasks,leaves,tsSubs,activities,notifications,documents,meetings,roles,revenue,expenses,
    completedBase:1284-tasks.filter(t=>t.status==='done').length,attEdits:{},myClock:{},
    org:{name:'Nexora Technologies Inc.',legal:'Nexora Technologies Inc.',domain:'nexora.io',industry:'Enterprise Software',size:'201–500',hq:'350 Fifth Avenue, New York, NY 10118',tz:'America/New_York',fy:'January',phone:'+1 (555) 010-2400'},
    prefs:{dateFmt:'mdy',weekStart:'mon',landing:'overview',compact:false,rail:false},
    notifPrefs:{task:{app:true,email:true},project:{app:true,email:false},approval:{app:true,email:true},leave:{app:true,email:true},deadline:{app:true,email:false},digest:true},
    security:{mfa:true,timeout:'30',pwLen:'12',sso:false,ipAllow:false,sessions:[{id:'s1',dev:'Chrome on macOS',loc:'New York, US',last:'Active now',cur:true},{id:'s2',dev:'Nexora iOS app · iPhone 15',loc:'New York, US',last:'2 hours ago'},{id:'s3',dev:'Edge on Windows 11',loc:'Newark, US',last:'3 days ago'}]}}
}
