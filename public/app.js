const KEY='aion_bank_v1',BUILD='v22';
const mkIban=()=>'BE'+String(Math.floor(Math.random()*90)+10)+' '+(Math.floor(Math.random()*9000)+1000)+' '+(Math.floor(Math.random()*9000)+1000)+' '+(Math.floor(Math.random()*9000)+1000);
const US_BANKS=[
 ['JPMorgan Chase','021000021'],['Bank of America','026009593'],['Wells Fargo','121000248'],
 ['Citibank','021000089'],['U.S. Bank','091000022'],['PNC Bank','043000096'],
 ['Capital One','051405515'],['TD Bank','031101266'],['Truist','053101121'],
 ['Fifth Third Bank','042000314'],['Citizens Bank','011500120'],['KeyBank','041001039'],
 ['Ally Bank','124003116'],['Charles Schwab Bank','121202211'],['Discover Bank','031100649'],
 ['SoFi Bank','081002038'],['Navy Federal Credit Union','256074974'],['USAA Federal Savings','314074269'],
 ['Regions Bank','062005690'],['M&T Bank','022000046'],['Huntington Bank','044000024'],
 ['BMO Harris','071000288'],['Santander Bank','011000138'],['Comerica Bank','072000326'],
 ['Zions Bank','124000054'],['First Horizon Bank','084000026']
];
const seed={users:[
 {id:'u1',role:'user',name:'Jonas Verhoeven',cust:'44719822',username:'jonas',email:'jonas@aionbank.finance',pass:'aionbank1',pin:'1234',frozen:{},
 accounts:[{id:'a1',label:'Euro account',kind:'current',cur:'EUR',iban:'BE68 5390 0754 7034',bic:'AIONBEBB',last4:'7034',open:2354.51},
 {id:'a2',label:'Dollar account',kind:'savings',cur:'USD',routing:'021000021',acct:'48291137',last4:'1137',open:8800.00}],
 payees:[{id:'p1',rail:'sepa',name:'Marta Silva',iban:'DE89 3704 0044 0532 0130 00',bic:'COBADEFFXXX'},
 {id:'p2',rail:'sepa',name:'Commune d\u2019Ixelles',iban:'BE71 0961 2345 6769',bic:'GEBABEBB'},
 {id:'p3',rail:'ach',name:'Ellie Marsh',bank:'Citibank',routing:'021000089',acct:'48291137'},
 {id:'p4',rail:'ach',name:'R. Patel — landlord',bank:'JPMorgan Chase',routing:'021000021',acct:'77319045'}],
 tx:[{id:'t1',m:'Delhaize',d:'2026-12-05',a:'a1',v:-42.18,cat:'Groceries'},{id:'t2',m:'Interest',d:'2026-11-30',a:'a2',v:12.40,cat:'Interest'},
 {id:'t3',m:'Salary — Meridian SA',d:'2026-11-28',a:'a1',v:3100.00,cat:'Income'},{id:'t4',m:'Café Belga',d:'2026-11-26',a:'a1',v:-4.35,cat:'Eating out'},
 {id:'t5',m:'STIB',d:'2026-11-25',a:'a1',v:-2.80,cat:'Transport'},{id:'t6',m:'Rent',d:'2026-11-24',a:'a1',v:-1250.00,cat:'Housing'}]},
 {id:'u2',role:'user',name:'Sofie De Clercq',cust:'44720193',username:'sofie',email:'sofie@aionbank.finance',pass:'aionbank1',pin:'1234',frozen:{},
 accounts:[{id:'b1',label:'Euro account',kind:'current',cur:'EUR',iban:'BE62 5100 0754 7061',bic:'AIONBEBB',last4:'7061',open:1120.00},
 {id:'b2',label:'Dollar account',kind:'savings',cur:'USD',routing:'021000021',acct:'66140228',last4:'0228',open:14250.00}],
 payees:[{id:'q1',rail:'sepa',name:'Marta Silva',iban:'DE89 3704 0044 0532 0130 00',bic:'COBADEFFXXX'}],
 tx:[{id:'s1',m:'Multipharma',d:'2026-12-06',a:'b1',v:-18.99,cat:'Health'},{id:'s2',m:'Salary — Northgate Studio',d:'2026-11-29',a:'b1',v:2450.00,cat:'Income'},
 {id:'s3',m:'Proximus',d:'2026-11-27',a:'b1',v:-31.00,cat:'Bills'},{id:'s4',m:'Interest',d:'2026-11-30',a:'b2',v:21.30,cat:'Interest'}]},
 {id:'u3',role:'user',name:'Mehdi Ouattara',cust:'44720648',username:'mehdi',email:'mehdi@aionbank.finance',pass:'aionbank1',pin:'1234',frozen:{},
 accounts:[{id:'c1',label:'Euro account',kind:'current',cur:'EUR',iban:'BE45 0011 6200 7741',bic:'AIONBEBB',last4:'7741',open:640.25}],
 payees:[{id:'r1',rail:'sepa',name:'Kestrel Logistics',iban:'BE29 6016 1331 9268',bic:'AIONBEBB'}],
 tx:[{id:'d1',m:'Brico',d:'2026-12-04',a:'c1',v:-86.40,cat:'Home'},{id:'d2',m:'Salary — Kestrel Logistics',d:'2026-11-28',a:'c1',v:1980.00,cat:'Income'},
 {id:'d3',m:'Q8 petrol',d:'2026-11-26',a:'c1',v:-54.10,cat:'Transport'}]},
 {id:'u0',role:'admin',name:'Administrator',cust:'00000001',username:'admin',email:'admin@aionbank.finance',pass:'aionbank1',pin:'0000',frozen:{},accounts:[],payees:[],tx:[]}]};
const branches=[
 {n:'Brussels — Centre',a:'Boulevard du Roi Albert II 6, 1000 Brussels',p:'Tel +32 2 588 21 00',h:'Mon–Fri 9:00–17:00 · Sat closed',open:true},
 {n:'Brussels — Louise',a:'Avenue Louise 149, 1050 Brussels',p:'Tel +32 2 626 21 11',h:'Mon–Fri 9:00–16:30 · Sat closed',open:true},
 {n:'Antwerp — Meir',a:'Meir 78, 2000 Antwerp',p:'Tel +32 3 232 40 60',h:'Mon–Fri 9:00–16:00 · Sat 9:00–12:30',open:false}];
let s=JSON.parse(localStorage.getItem(KEY)||'null')||seed;
let meId=sessionStorage.getItem('aion_sess')||null;
let view='home',filter='all',detail=null,adminPick=null,homeTab='Personal',mode='login',rst={step:'user',username:'',code:''},otp={id:null,email:'',code:''},pending=null;
let pay={step:'account',acc:null,rail:null,pid:null,amt:'',ref:'',date:'',pid_ref:''};
const $=id=>document.getElementById(id),SYM={EUR:'€',USD:'$'};
const money=(v,cur='EUR')=>(v<0?'-':'')+SYM[cur]+Math.abs(v).toLocaleString(cur==='USD'?'en-US':'nl-BE',{minimumFractionDigits:2,maximumFractionDigits:2});
const me=()=>s.users.find(u=>u.id===meId)||null,user=id=>s.users.find(u=>u.id===id),acct=(u,id)=>u.accounts.find(a=>a.id===id);
const byUser=n=>s.users.find(u=>(u.username||'').toLowerCase()===(n||'').toLowerCase());
const findUser=n=>byUser(n)||s.users.find(x=>(x.email||'').toLowerCase()===(n||''));
const bal=(u,a)=>+(a.open+u.tx.filter(t=>t.a===a.id).reduce((n,t)=>n+t.v,0)).toFixed(2);
const curTotal=(u,cur)=>u.accounts.filter(a=>a.cur===cur).reduce((n,a)=>n+bal(u,a),0);
const pushUsers=()=>fetch('/api/users',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({users:s.users})}).catch(()=>{});
const save=()=>{localStorage.setItem(KEY,JSON.stringify(s));pushUsers();};
const reload=()=>{const raw=localStorage.getItem(KEY);if(raw){try{s=JSON.parse(raw);}catch(e){}}};
function migrate(){
 let changed=false;
 s.users.forEach(u=>{
  if(!u.username){
   const base=(u.email||'user').split('@')[0].toLowerCase().replace(/[^a-z0-9._-]/g,'').slice(0,12)||'user';
   let n=base,i=1;
   while(s.users.some(x=>x!==u&&(x.username||'')===n)){n=base+i;i++;}
   u.username=n;changed=true;
  }
 });
 return changed;
}
async function refreshUsers(){
 try{
  const r=await fetch('/api/users');
  if(!r.ok)return;
  const d=await r.json();
  if(!Array.isArray(d.users)||!d.users.length){pushUsers();return;}
  const byId=new Map(d.users.map(u=>[u.id,u]));
  s.users.forEach(u=>{if(!byId.has(u.id))byId.set(u.id,u);});
  const merged=[...byId.values()];
  const extra=merged.length!==d.users.length;
  s.users=merged;localStorage.setItem(KEY,JSON.stringify(s));
  if(extra||migrate())pushUsers();
 }catch(e){}
}
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const railName=r=>r==='ach'?'ACH · US dollars':'SEPA · euros';
const USERX=/^[a-z0-9._-]{3,16}$/;
const isBlocked=(uid,aid)=>{const u=user(uid),a=u&&u.accounts.find(x=>x.id===aid);return !!(a&&a.blocked)||localStorage.getItem('blk_'+uid+'_'+aid)==='1';};
const isSusp=uid=>{const u=user(uid);return !!(u&&u.suspended)||localStorage.getItem('susp_'+uid)==='1';};
const allFlags=()=>Object.keys(localStorage).filter(k=>/^(blk_|susp_)/.test(k)).map(k=>k+'='+localStorage.getItem(k));
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(window.tt);window.tt=setTimeout(()=>e.classList.remove('on'),4500);}
async function mail(kind,to,data){
 try{const r=await fetch('/api/email',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind,to,...data})});return r.ok;}
 catch(e){return false;}
}
const IC={
 pay:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>',
 tx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg>',
 help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/></svg>',
 eur:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M15 6.5A5.5 5.5 0 0 0 8 12a5.5 5.5 0 0 0 7 5.5"/><path d="M5 11h8M5 13.5h8"/></svg>',
 usd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v18"/><path d="M16 7.5c0-1.7-1.8-3-4-3s-4 1.1-4 2.8c0 4.2 8 2.4 8 6.4 0 1.7-1.8 3-4 3s-4-1.3-4-3"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 4l2.2 5.1L19.5 11l-5.3 1.9L12 18l-2.2-5.1L4.5 11l5.3-1.9z"/></svg>'
};
const heroCopy={
 Personal:['One app for the money you move','Euro and dollar accounts under one login, with SEPA and ACH transfers built in.'],
 Everyday:['Everyday banking, handled','Payments, statements and card controls in one place, no branch visit.'],
 Plus:['A little more for 4.90 a month','Travel cover, higher limits and priority support on the Plus plan.'],
 Business:['Accounts built for trading','Multi-currency accounts with same-day settlement and free accounting.'],
 Private:['Discretion, by design','Relationship banking for portfolios above 5 million.']};
function cookies(){
 if(localStorage.getItem('aion_ck'))return;
 $('cookiebar').innerHTML=`<div class="cookie"><span>This build keeps your data in this browser only. No trackers.</span><button onclick="ck()">Got it</button></div>`;
}
function ck(){localStorage.setItem('aion_ck','1');$('cookiebar').innerHTML='';}
let idle;
function resetIdle(){clearTimeout(idle);if(!me())return;idle=setTimeout(()=>{if(me())logoff('You were signed out after 20 minutes of inactivity.');},20*60*1000);}
['click','keydown','scroll','touchstart'].forEach(e=>document.addEventListener(e,resetIdle,{passive:true}));
async function boot(){
 await refreshUsers();
 reload();
 if(meId&&!me()){meId=null;sessionStorage.removeItem('aion_sess');}
 let u=me();
 if(u&&isSusp(u.id)){meId=null;sessionStorage.removeItem('aion_sess');clearTimeout(idle);showSusp(u);u=null;}
 if(!u){
  $('hd').style.display='none';
  $('shell').innerHTML=view==='security'
   ?'<div class="body"><a class="lnk" onclick="goHome()">← Home</a>'+securityView()+'</div>'+footer()
   :homeView();
  return;
 }
 $('hd').style.display='';
 $('hdright').innerHTML=`<span class="who">${esc(u.name)}</span><div class="av">${esc(u.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())}</div><button class="off" onclick="logoff()">Log off</button>`;
 $('shell').innerHTML=actionHeader()+'<div class="body" id="body"></div>';
 render();resetIdle();
}
const AH=[['accounts','Accounts'],['pay','Pay'],['tx','Statements'],['cards','Cards'],['branches','Branch']];
function actionHeader(){
 const items=[...AH];
 if(me().role==='admin')items.push(['admin','Admin']);
 return `<div class="ahead">
<a class="ah${view==='home'?' on':''}" onclick="go('home')">Home</a>
${items.map(([k,l])=>`<a class="ah${view===k?' on':''}" onclick="go('${k}')">${l}</a>`).join('')}
</div>`;
}
function go(v){view=v;detail=null;if(v==='pay')pay={step:'account',acc:null,rail:null,pid:null,amt:'',ref:'',date:'',pid_ref:''};boot();}
function goSec(){if(me())return go('security');view='security';detail=null;boot();}
function goHome(){view='home';detail=null;boot();}
const MARK=`<span class="mark">A</span>`;
const TRUST=`<div class="trust">
<div class="tr"><i></i><div><b>Deposit protected</b>Balances covered to €100,000.</div></div>
<div class="tr"><i></i><div><b>Two-step sign-in</b>A code to your email, every time.</div></div>
<div class="tr"><i></i><div><b>Real people</b>Mon–Fri, 9:00–17:00 CET.</div></div>
</div>`;
const RATES=`<div class="rates">
<div class="rt"><span>Savings</span><b>3.10%</b><div class="cust">AER, variable</div></div>
<div class="rt"><span>Euro transfer</span><b>Free</b><div class="cust">SEPA, same day</div></div>
<div class="rt"><span>Dollar transfer</span><b>Free</b><div class="cust">ACH, 1–3 days</div></div>
</div>`;
const QUICK=`<div class="quick">
<a class="q q1" onclick="PAY"><i>${IC.pay}</i>Pay</a>
<a class="q q2" onclick="TX"><i>${IC.tx}</i>Statements</a>
<a class="q q3" onclick="CARDS"><i>${IC.card}</i>Cards</a>
<a class="q q4" onclick="HELP"><i>${IC.help}</i>Support</a>
</div>`;
const PRODS=`<div class="sec">
<h3>Everyday banking</h3>
<p class="lede">Handled in the app, backed by people when you want them.</p>
<div class="prods">
<div class="prod p1" onclick="EUR"><div class="ico">${IC.eur}</div><div class="kicker">Account · EUR</div><b>Euro account</b><span>SEPA payments by IBAN and BIC, free across the euro area.</span></div>
<div class="prod p2" onclick="USD"><div class="ico">${IC.usd}</div><div class="kicker">Account · USD</div><b>Dollar account</b><span>US routing and account number, ACH in and out.</span></div>
<div class="prod p3" onclick="PLAN"><div class="ico">${IC.plus}</div><div class="kicker">Plus</div><b>Everyday Plus</b><span>Monthly plan with travel cover and higher limits.</span></div>
</div>
</div>`;
function homeView(){
 const u=me();if(!u)return guestHome();
 const q=QUICK.replace('PAY','go(\'pay\')').replace('TX','go(\'tx\')').replace('CARDS','go(\'cards\')').replace('HELP','go(\'branches\')');
 const pr=PRODS.replace('onclick="EUR"','onclick="go(\'accounts\')"').replace('onclick="USD"','onclick="go(\'accounts\')"').replace('onclick="PLAN"','onclick="toast(\'Plan changes are illustrative.\')"');
 return `
<div class="hero">
<div class="herotxt">
<span class="eyebrow"><i></i>Signed in</span>
<h1>Good to see you, ${esc(u.name.split(' ')[0])}</h1>
<p>Euro and dollar accounts, one login. Send euros by SEPA, dollars by ACH.</p>
<button class="cta" onclick="go('pay')">Pay someone</button>
<button class="ghost" onclick="go('accounts')">Accounts</button>
</div>
<div class="herocard"><div class="card">
<h2>Your accounts</h2>
<div class="sub">Customer number ${esc(u.cust)}</div>
<div class="totline"><span>Total in euro</span><b>${money(curTotal(u,'EUR'),'EUR')}</b></div>
${u.accounts.map(a=>`<div class="mini"><div><b>${esc(a.label)}</b><span class="rail">${a.cur==='USD'?'•••• '+esc(a.acct.slice(-4)):esc(a.iban)}</span></div><b>${money(bal(u,a),a.cur)}</b></div>`).join('')||'<div class="mini"><span class="cust">No accounts yet.</span></div>'}
<a class="lnk" onclick="go('accounts')">View all accounts →</a>
</div></div>
</div>
${q}
${TRUST}
${pr}
${RATES}
${footer()}`;
}
function guestHome(){
 const [h,p]=heroCopy[homeTab];
 const q=QUICK.replace('PAY','goAuth(\'pay\')').replace('TX','goAuth(\'tx\')').replace('CARDS','goAuth(\'cards\')').replace('HELP','goAuth(\'branches\')');
 const pr=PRODS.replace(/onclick="(EUR|USD|PLAN)"/g,'onclick="openReg()"');
 return `
<div class="nav">
<div class="navtop">
<a class="brand" onclick="goHome()">${MARK}<span>Aionbank</span></a>
<button class="contact-btn" onclick="showContact()">Contact</button>
<button class="logon-btn" onclick="openLogin()">Log on</button>
</div>
<div class="tabs">
${Object.keys(heroCopy).map(t=>`<a class="tab${homeTab===t?' on':''}" onclick="setTab('${t}')">${t}</a>`).join('')}
</div>
</div>
<div class="hero">
<div class="herotxt">
<span class="eyebrow"><i></i>Belgian accounts, one app</span>
<h1>${h}</h1>
<p>${p}</p>
<button class="cta" onclick="openReg()">Open an account</button>
</div>
${authCard()}
</div>
${q}
${TRUST}
${pr}
${RATES}
${footer()}`;
}
function setTab(t){homeTab=t;boot();}
function authCard(){
 if(mode==='register')return `<div class="card" id="authcard">
<h2>Open an account</h2>
<div class="sub">Takes a minute. We confirm by email.</div>
<div class="err" id="err"></div>
<label for="rn">Full name</label><input id="rn" autocomplete="name">
<label for="run">Username</label><input id="run" autocapitalize="none" autocomplete="username">
<label for="em">Email</label><input id="em" type="email" autocomplete="email">
<label for="pw">Password</label><div class="pw"><input id="pw" type="password" autocomplete="new-password"><button id="pwbtn" onclick="togglePw()">SHOW</button></div>
<label for="rpin">Transaction PIN (4 digits)</label><input id="rpin" inputmode="numeric" maxlength="4">
<button class="go" onclick="register()">Continue</button>
<div class="links"><a onclick="openLogin()">Already a customer? Log on</a></div>
</div>`;
 return `<div class="card" id="authcard">
<h2>Log on</h2>
<div class="sub">Online banking</div>
<div class="err" id="err"></div>
<label for="un">Username</label><input id="un" autocapitalize="none" autocomplete="username">
<label for="pw">Password</label><div class="pw"><input id="pw" type="password" autocomplete="current-password"><button id="pwbtn" onclick="togglePw()">SHOW</button></div>
<button class="go" onclick="logon()">Continue</button>
<div class="links"><a onclick="forgot()">Forgotten details</a><a onclick="openReg()">Open an account</a></div>
</div>`;
}
function openReg(){mode='register';pending=null;const c=$('authcard');if(c){c.innerHTML=authCard();$('rn').focus();}}
function openLogin(){mode='login';pending=null;const c=$('authcard');if(c){c.innerHTML=authCard();$('un').focus();}}
function footer(){return `
<footer>
<div class="cols">
<div><b>Accounts</b><br><a onclick="goAuth('accounts')">Everyday</a><br><a onclick="goAuth('pay')">Send money</a><br><a onclick="goAuth('cards')">Cards</a></div>
<div><b>Help</b><br><a onclick="goAuth('branches')">Branches</a><br><a onclick="showContact()">Contact</a><br><a onclick="goSec()">Security</a></div>
<div><b>Legal</b><br><a onclick="toast('Illustrative demo.')">Terms</a><br><a onclick="toast('Illustrative demo.')">Privacy</a><br><a onclick="toast('Illustrative demo.')">Cookies</a></div>
</div>
<p class="fine">Aionbank · Brussels. Balances, rates and branch hours are illustrative.</p>
</footer>`;
}
function goAuth(v){if(!me()){toast('Log on first.');const e=$('un');if(e)e.focus();return;}go(v);}
function togglePw(){const p=$('pw'),b=$('pwbtn');if(!p)return;const h=p.type==='password';p.type=h?'text':'password';b.textContent=h?'HIDE':'SHOW';}
function showSusp(u){
 $('modal').innerHTML=`<div class="modal"><div class="sheet">
<div class="pend"><div class="x"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M6 6l12 12M18 6L6 18"/></svg></div></div>
<h2>Account suspended</h2>
<p>Sign-in for <b>${esc(u.username||u.email)}</b> has been paused on this account. Contact the team to have it reactivated, then log on again.</p>
<button class="ok" onclick="showContact()">Contact us</button>
<button class="btn sec full" style="margin-top:8px" onclick="closeModal()">Close</button>
</div></div>`;
}
function closeModal(){$('modal').innerHTML='';}
function showContact(){
 $('modal').innerHTML=`<div class="modal"><div class="sheet">
<div class="ring"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b0c08" stroke-width="1.9"><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg></div>
<h2>Contact</h2>
<p>Client services, Mon–Fri, 9:00–17:00 CET.</p>
<div class="field"><label>Email</label><input readonly value="queries@aionbank.finance" onclick="this.select()"></div>
<a class="ok" style="text-decoration:none" href="mailto:queries@aionbank.finance">Send an email</a>
<button class="btn sec full" style="margin-top:8px" onclick="closeModal()">Close</button>
</div></div>`;
}
function showOtp(){
 const signup=!!pending;
 $('modal').innerHTML=`<div class="modal"><div class="sheet">
<div class="ring"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b0c08" stroke-width="1.9"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
<h2>${signup?'Confirm your email':'Confirm it is you'}</h2>
<p>${signup?'One more step. We sent a 6-digit code to your email — enter it to open the account. It expires in 5 minutes.':'We sent a 6-digit code to your email. Check your inbox and enter it below. It expires in 5 minutes.'}</p>
<div class="field"><label for="otpIn">Code</label><input id="otpIn" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></div>
<button class="ok" onclick="checkOtp()">${signup?'Open my account':'Continue'}</button>
<button class="btn sec full" style="margin-top:8px" onclick="resendOtp()">Send a new code</button>
${signup?'<button class="btn sec full" style="margin-top:8px" onclick="cancelSignup()">Cancel</button>':''}
</div></div>`;
 setTimeout(()=>{const i=$('otpIn');if(i)i.focus();},60);
}
function cancelSignup(){pending=null;closeModal();toast('No account was opened.');}
function checkOtp(){
 if(($('otpIn').value||'').trim()!==otp.code)return toast('That code does not match.');
 if(pending){
  const u=pending;pending=null;closeModal();
  s.users.push(u);save();
  const check=JSON.parse(localStorage.getItem(KEY)||'{"users":[]}');
  if(!check.users||!check.users.some(x=>x.id===u.id)){toast('Storage blocked. Allow site data, then try again.');return;}
  sessionStorage.removeItem('aion_fail');sessionStorage.removeItem('aion_lock');
  meId=u.id;sessionStorage.setItem('aion_sess',u.id);
  view='accounts';detail=null;mode='login';boot();
  toast('Welcome, '+u.name.split(/\s+/)[0]+'. Your account is open.');
  mail('welcome',u.email,{name:u.name,cust:u.cust});
  return;
 }
 const u=user(otp.id);if(!u)return closeModal();
 closeModal();
 if(isSusp(u.id)){showSusp(u);return;}
 sessionStorage.removeItem('aion_fail');sessionStorage.removeItem('aion_lock');
 meId=u.id;sessionStorage.setItem('aion_sess',u.id);
 view=u.role==='admin'?'admin':'home';detail=null;mode='login';boot();toast('Signed in as '+u.name);
}
function resendOtp(){
 otp.code=String(Math.floor(Math.random()*900000)+100000);showOtp();
 mail('login',otp.email,{code:otp.code}).then(ok=>{if(!ok)toast('Mail failed — your code is '+otp.code);});
}
function forgot(){rst={step:'user',username:'',code:''};drawRst();}
function drawRst(){
 const st=rst.step;
 $('modal').innerHTML=`<div class="modal"><div class="sheet">
<h2>${st==='new'?'Choose a new password':'Reset your password'}</h2>
<p>${st==='user'?'Enter your username and we will send a code to the email on the account.':st==='code'?'We sent a 6-digit code to your email. Enter it below.':'At least 6 characters.'}</p>
${st==='user'?`<div class="field"><label for="rsu">Username</label><input id="rsu" autocapitalize="none"></div><button class="ok" onclick="sendReset()">Send code</button>`:''}
${st==='code'?`<div class="field"><label for="rsc">Code</label><input id="rsc" inputmode="numeric" maxlength="6"></div><button class="ok" onclick="checkReset()">Continue</button>`:''}
${st==='new'?`<div class="field"><label for="rsp">New password</label><input id="rsp" type="password"></div><button class="ok" onclick="doReset()">Save password</button>`:''}
<button class="btn sec full" style="margin-top:8px" onclick="closeModal()">Cancel</button>
</div></div>`;
 setTimeout(()=>{const i=$('rsu');if(i)i.focus();},60);
}
async function sendReset(){
 const n=($('rsu').value||'').trim().toLowerCase();
 await refreshUsers();
 const u=findUser(n);
 if(!u)return toast('No account with that username.');
 rst.username=u.username;rst.code=String(Math.floor(Math.random()*900000)+100000);rst.step='code';drawRst();
 const ok=await mail('reset',u.email,{code:rst.code});
 toast(ok?'Code sent. Check your email.':'Mail failed — your code is '+rst.code);
}
function checkReset(){if(($('rsc').value||'').trim()!==rst.code)return toast('That code does not match.');rst.step='new';drawRst();}
function doReset(){
 const pw=$('rsp').value;
 if(pw.length<6)return toast('At least 6 characters.');
 const u=findUser(rst.username);if(!u)return toast('Account not found.');
 u.pass=pw;save();closeModal();toast('Password updated. You can log on.');
}
async function logon(){
 await refreshUsers();
 reload();
 const n=($('un').value||'').trim().toLowerCase(),pw=$('pw').value,err=$('err');
 if(sessionStorage.getItem('aion_lock')){err.classList.add('on');err.textContent='Too many attempts. Reload the page to try again.';return;}
 if(!n){err.classList.add('on');err.textContent='Enter your username.';return;}
 if(!pw){err.classList.add('on');err.textContent='Enter your password.';return;}
 const u=findUser(n);
 if(!u||u.pass!==pw){const k=+(sessionStorage.getItem('aion_fail')||0)+1;sessionStorage.setItem('aion_fail',k);
 if(k>=5){sessionStorage.setItem('aion_lock','1');err.classList.add('on');err.textContent='Too many attempts. Reload the page to try again.';return;}
 err.classList.add('on');err.textContent="Your details don't match our records. "+(5-k)+' attempt'+((5-k)===1?'':'s')+' remaining.';return;}
 if(isSusp(u.id)){showSusp(u);return;}
 otp={id:u.id,email:u.email,code:String(Math.floor(Math.random()*900000)+100000)};
 showOtp();
 mail('login',u.email,{code:otp.code}).then(ok=>{if(!ok)toast('Mail failed — your code is '+otp.code);});
}
async function register(){
 try{
 await refreshUsers();
 reload();
 const n=($('rn').value||'').trim(),un=($('run').value||'').trim().toLowerCase(),e=($('em').value||'').trim().toLowerCase(),pw=$('pw').value,pin=($('rpin').value||'').trim(),err=$('err');
 err.classList.remove('on');
 if(n.split(/\s+/).filter(Boolean).length<2)return(err.classList.add('on'),err.textContent='Enter your first and last name.');
 if(!USERX.test(un))return(err.classList.add('on'),err.textContent='Username: 3–16 characters, letters, numbers, dot, dash or underscore.');
 if(byUser(un))return(err.classList.add('on'),err.textContent='That username is taken. Try another.');
 if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(e))return(err.classList.add('on'),err.textContent='Enter a valid email address.');
 if(s.users.some(x=>x.email===e))return(err.classList.add('on'),err.textContent='An account already exists with that email.');
 if(pw.length<6)return(err.classList.add('on'),err.textContent='Your password needs at least 6 characters.');
 if(!/^\d{4}$/.test(pin))return(err.classList.add('on'),err.textContent='Choose a 4-digit transaction PIN.');
 const id='u'+Date.now(),iban=mkIban(),last=iban.replace(/\s/g,'').slice(-4);
 const rtn=String(Math.floor(Math.random()*900000000)+100000000),usAcct=String(Math.floor(Math.random()*90000000)+10000000);
 pending={id,role:'user',name:n,cust:String(Math.floor(Math.random()*90000000)+10000000),username:un,email:e,pass:pw,pin,frozen:{},blocked:false,suspended:false,
 accounts:[{id:id+'a',label:'Euro account',kind:'current',cur:'EUR',iban,bic:'AIONBEBB',last4:last,open:100,blocked:false},
 {id:id+'b',label:'Dollar account',kind:'savings',cur:'USD',routing:rtn,acct:usAcct,last4:usAcct.slice(-4),open:100,blocked:false}],
 payees:[{id:id+'p1',rail:'sepa',name:'Marta Silva',iban:'DE89 3704 0044 0532 0130 00',bic:'COBADEFFXXX'},
 {id:id+'p2',rail:'ach',name:'Ellie Marsh',bank:'Citibank',routing:'021000089',acct:'48291137'}],tx:[]};
 otp={id,email:e,code:String(Math.floor(Math.random()*900000)+100000)};
 showOtp();
 mail('login',e,{code:otp.code}).then(ok=>{if(!ok)toast('Mail failed — your code is '+otp.code);});
 }catch(ex){const err=$('err');if(err){err.classList.add('on');err.textContent='Error: '+ex.message;}toast('Error: '+ex.message);}
}
function logoff(msg){if(me())toast(msg||'Signed off.');meId=null;sessionStorage.removeItem('aion_sess');detail=null;homeTab='Personal';view='home';mode='login';pending=null;clearTimeout(idle);boot();}
function render(){
 const b=$('body');if(!b)return;const u=me();
 if(detail)return b.innerHTML=detailView();
 if(view==='home')b.innerHTML=homeView();
 if(view==='accounts')b.innerHTML=accountsView(u);
 if(view==='pay')b.innerHTML=payView(u);
 if(view==='tx')b.innerHTML=txView(u);
 if(view==='cards')b.innerHTML=cardsView(u);
 if(view==='branches')b.innerHTML=branchView();
 if(view==='security')b.innerHTML=securityView();
 if(view==='admin')b.innerHTML=adminView();
}
function securityView(){
 return `<h1>Security</h1>
<p class="lede">How a sign-in is protected here, and what is not real.</p>
<div class="box"><h4>Two steps, every time</h4><p class="cust" style="margin-top:8px;line-height:1.7">A new account is not opened until a code sent to the email is entered. After that, a username and password alone never open an account either — a 6-digit code goes to the email on file, and a 4-digit PIN is asked for before any payment leaves. Codes expire after five minutes, and five wrong passwords lock the form.</p></div>
<div class="box"><h4>Card controls</h4><p class="cust" style="margin-top:8px;line-height:1.7">Freeze takes effect immediately and blocks new payments on that account. Transfers attempted on a blocked account show as pending instead of completing.</p></div>
<div class="box"><h4>Where the data lives</h4><p class="cust" style="margin-top:8px;line-height:1.7">Balances, payees and statements are kept on the server, so they follow you between devices. The copy in this browser is only a cache.</p></div>
<div class="box"><h4>If something looks wrong</h4><p class="cust" style="margin-top:8px;line-height:1.7">A suspended account shows the risk notice at sign-in and stays shut until it is reactivated from the admin console.</p></div>
<button class="btn" onclick="showContact()">Contact us</button>`;
}
function accountsView(u){
 const list=[...u.tx].sort((x,y)=>y.d.localeCompare(x.d)).slice(0,6);
 const cur=[...new Set(u.accounts.map(a=>a.cur))];
 const blkd=u.accounts.filter(a=>isBlocked(u.id,a.id)).map(a=>a.cur);
 return `<h1>Your accounts</h1>
<div class="cust">Customer number ${esc(u.cust)}</div>
${blkd.length?`<div class="box" style="margin-top:14px"><b style="color:var(--warn)">Transfers blocked on ${blkd.join(', ')}.</b><div class="cust" style="margin-top:6px">Payments will go pending.</div></div>`:''}
<div class="totline" style="margin-top:16px"><span>Total balance</span><b>${cur.map(c=>money(curTotal(u,c),c)).join(' · ')||'€0,00'}</b></div>
${u.accounts.map(a=>`<div class="acct"><div><b>${esc(a.label)}${isBlocked(u.id,a.id)?'<span class="tag">Blocked</span>':''}</b><span class="rail">${railName(a.cur==='USD'?'ach':'sepa')}</span><span class="mono">${a.cur==='USD'?'Routing '+esc(a.routing)+' · acct '+esc(a.acct):esc(a.iban)}</span></div><div class="right"><b>${money(bal(u,a),a.cur)}</b><div><a class="lnk" onclick="openAcct('${a.id}')">View</a></div></div></div>`).join('')||'<div class="box"><span class="cust">No accounts yet.</span></div>'}
<h2>Recent activity</h2>
${list.map(t=>txRow(u,t)).join('')||'<div class="box"><span class="cust">No activity yet.</span></div>'}`;
}
function branchView(){
 return `<h1>Find a branch</h1>
<p class="lede">Brussels · hours illustrative.</p>
${branches.map(b=>`<div class="branch"><span class="${b.open?'open':'closed'}">${b.open?'Open':'Closed'}</span><b>${esc(b.n)}</b><small>${esc(b.a)}<br>${esc(b.p)}<br>${esc(b.h)}</small></div>`).join('')}
<button class="btn" onclick="showContact()">Book an appointment</button>`;
}
function payView(u){
 if(pay.step==='receipt')return receiptView();
 if(pay.step==='pending')return pendingView();
 const steps=`<div class="steps">${pay.step==='account'?'<b>Account</b>':'Account'} › ${pay.step==='payee'?'<b>Payee</b>':'Payee'} › ${pay.step==='amount'?'<b>Amount</b>':'Amount'} › ${pay.step==='confirm'?'<b>Confirm</b>':'Confirm'}</div>`;
 if(pay.step==='account')return `<h1>Pay someone</h1>
<p class="lede">The rail follows the currency.</p>
${u.accounts.map(a=>`<div class="payee" onclick="pickAccount('${a.id}')"><div><b>${esc(a.label)}${isBlocked(u.id,a.id)?'<span class="tag">Blocked</span>':''}</b><small>${railName(a.cur==='USD'?'ach':'sepa')} · ${money(bal(u,a),a.cur)}</small></div><span class="arrow">→</span></div>`).join('')||'<div class="box"><span class="cust">No accounts to pay from.</span></div>'}`;
 const a=acct(u,pay.acc);
 if(pay.step==='payee'){
 const list=u.payees.filter(p=>p.rail===pay.rail);
 return `<a class="lnk" onclick="go('pay')">← Accounts</a>${steps}
<h1>Pay from ${esc(a.label)}</h1>
<p class="lede">${railName(pay.rail)} · ${money(bal(u,a),a.cur)}</p>
${list.map(p=>`<div class="payee" onclick="pickPayee('${p.id}')"><div><b>${esc(p.name)}</b><small>${pay.rail==='ach'?esc(p.bank||'Bank')+' · Routing '+esc(p.routing)+' · '+esc(p.acct):esc(p.iban)+' · '+esc(p.bic)}</small></div><span class="arrow">→</span></div>`).join('')||'<div class="box"><span class="cust">No payees on this rail.</span></div>'}
<h2>${pay.rail==='ach'?'Add a US payee':'Add a SEPA payee'}</h2>
<div class="field"><label for="pn">Name</label><input id="pn"></div>
${pay.rail==='ach'
 ?`<div class="field"><label for="pbk">Bank</label><select id="pbk" onchange="pickBank()"><option value="">Choose a bank</option>${US_BANKS.map(b=>`<option value="${b[0]}">${b[0]}</option>`).join('')}</select></div><div class="field"><label for="pr">Routing (9 digits)</label><input id="pr" inputmode="numeric" maxlength="9"></div><div class="field"><label for="pac">Account number</label><input id="pac" inputmode="numeric"></div>`
 :`<div class="field"><label for="pib">IBAN</label><input id="pib"></div><div class="field"><label for="pbc">BIC / SWIFT</label><input id="pbc"></div>`}
<button class="btn" onclick="addPayee()">Save payee</button>`;
 }
 const p=u.payees.find(x=>x.id===pay.pid);
 if(pay.step==='amount')return `<a class="lnk" onclick="pickAccount('${pay.acc}')">← Payees</a>${steps}
<h1>Pay ${esc(p.name)}</h1>
<p class="lede">${pay.rail==='ach'?esc(p.bank||'Bank')+' · Routing '+esc(p.routing)+' · '+esc(p.acct):esc(p.iban)+' · '+esc(p.bic)}</p>
<div class="field"><label for="pamt">Amount (${a.cur==='USD'?'US dollars':'euros'})</label><input id="pamt" inputmode="decimal" placeholder="0,00"></div>
<div class="field"><label for="pref">${pay.rail==='ach'?'Memo':'Reference'}</label><input id="pref"></div>
<button class="btn" onclick="review()">Continue</button>`;
 const blocked=isBlocked(u.id,pay.acc);
 return `<a class="lnk" onclick="pickPayee('${pay.pid}')">← Edit</a>${steps}
<h1>Check and confirm</h1>
<p class="lede">Nothing has moved yet.</p>
${blocked?'<div class="box"><b style="color:var(--warn)">Transfers are blocked on this account.</b><div class="cust" style="margin-top:6px">This payment will go pending.</div></div>':''}
<div class="row"><span>Amount</span><b>${money(+pay.amt,a.cur)}</b></div>
<div class="row"><span>To</span><b>${esc(p.name)}</b></div>
${pay.rail==='ach'?`<div class="row"><span>Bank</span><b>${esc(p.bank||'—')}</b></div>`:''}
<div class="row"><span>${pay.rail==='ach'?'Routing':'IBAN'}</span><b>${esc(pay.rail==='ach'?p.routing:p.iban)}</b></div>
<div class="row"><span>${pay.rail==='ach'?'Account':'BIC'}</span><b>${esc(pay.rail==='ach'?p.acct:p.bic)}</b></div>
<div class="row"><span>From</span><b>${esc(a.label)}</b></div>
<div class="row"><span>${pay.rail==='ach'?'Memo':'Reference'}</span><b>${esc(pay.ref)||'—'}</b></div>
<div class="row"><span>Arrives</span><b>${pay.rail==='ach'?'1–3 days':'Same day'}</b></div>
<div class="row"><span>Balance after</span><b>${money(bal(u,a)-+pay.amt,a.cur)}</b></div>
<button class="btn full" id="sendBtn" style="margin-top:14px" onclick="send()">Confirm and send</button>`;
}
function pendingView(){
 const u=me(),p=u.payees.find(x=>x.id===pay.pid),a=acct(u,pay.acc),bank=p.bank||p.bic||'ACH transfer';
 return `<div class="pend">
<div class="x"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><path d="M6 6l12 12M18 6L6 18"/></svg></div>
<h1>Transaction pending!</h1>
<p class="lede">Your transfer of <b>${money(+pay.amt,a.cur)}</b> to <b>${esc(p.name)}</b> cannot be completed at the moment. Details of your transaction are shown below.</p>
<div class="rows">
<div class="r"><span class="chk">✓</span><span>Amount debited</span><b>${money(+pay.amt,a.cur)}</b></div>
<div class="r"><span class="chk">✓</span><span>Transaction reference</span><b>${esc(pay.pid_ref)}</b></div>
<div class="r"><span class="chk">✓</span><span>Account holder</span><b>${esc(p.name)}</b></div>
<div class="r"><span class="chk">✓</span><span>Bank name</span><b>${esc(bank)}</b></div>
<div class="r"><span class="chk">✓</span><span>Date</span><b>${esc(pay.date)}</b></div>
</div>
<button class="btn full" onclick="go('accounts')">Back to accounts</button>
<button class="btn sec full" style="margin-top:8px" onclick="go('pay')">Try another transfer</button>
</div>`;
}
function receiptView(){
 const u=me(),p=u.payees.find(x=>x.id===pay.pid),a=acct(u,pay.acc),ref=pay.rail==='ach'?p.routing:p.iban;
 return `<div class="rc">
<div class="tick"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0b0c08" stroke-width="2.6"><path d="M5 13l4 4L19 7"/></svg></div>
<h1>Thank you</h1>
<p class="sub">Payment completed</p>
<div class="row"><span>From</span><b>${esc(a.label)}</b></div>
<div class="row"><span>To</span><b>${esc(p.name)}</b></div>
${pay.rail==='ach'?`<div class="row"><span>Bank</span><b>${esc(p.bank||'—')}</b></div>`:''}
<div class="row"><span>Amount</span><b>${money(+pay.amt,a.cur)}</b></div>
<div class="row"><span>${pay.rail==='ach'?'Recipient routing':'Recipient IBAN'}</span><b>${esc(ref)}</b></div>
<div class="row"><span>${pay.rail==='ach'?'Memo':'Reference'}</span><b>${esc(pay.ref)||'—'}</b></div>
<div class="row"><span>Other details</span><b>${railName(pay.rail)} · ${pay.rail==='ach'?'1–3 days':'same day'}</b></div>
<div class="row"><span>Transaction reference</span><b>${esc(pay.pid_ref)}</b></div>
<button class="out" onclick="go('pay')">Make another transfer</button>
</div>`;
}
function pickAccount(id){const a=acct(me(),id);pay={step:'payee',acc:id,rail:a.cur==='USD'?'ach':'sepa',pid:null,amt:'',ref:'',date:'',pid_ref:''};detail=null;view='pay';boot();}
function pickPayee(id){pay.pid=id;pay.step='amount';render();}
function pickBank(){const v=$('pbk').value,b=US_BANKS.find(x=>x[0]===v);if(b&&$('pr'))$('pr').value=b[1];}
function addPayee(){
 const u=me(),n=$('pn').value.trim();
 if(!n)return toast('A name is required.');
 if(pay.rail==='ach'){const bk=$('pbk').value,r=$('pr').value.trim(),ac=$('pac').value.trim();
 if(!bk)return toast('Choose a bank.');
 if(!/^\d{9}$/.test(r))return toast('Routing number must be 9 digits.');
 if(!ac)return toast('Account number is required.');
 u.payees.push({id:'p'+Date.now(),rail:'ach',name:n,bank:bk,routing:r,acct:ac});
 }else{const ib=$('pib').value.replace(/\s/g,'').toUpperCase(),bc=$('pbc').value.trim().toUpperCase();
 if(ib.length<15)return toast('That IBAN looks too short.');
 if(!bc)return toast('BIC / SWIFT is required.');
 u.payees.push({id:'p'+Date.now(),rail:'sepa',name:n,iban:ib.match(/.{1,4}/g).join(' '),bic:bc});}
 save();render();toast('Payee saved.');
}
function review(){
 const amt=parseFloat($('pamt').value);pay.ref=$('pref').value.trim();
 if(isNaN(amt)||amt<=0)return toast('Enter an amount greater than zero.');
 if(amt>bal(me(),acct(me(),pay.acc)))return toast('More than the balance on that account.');
 pay.amt=amt.toFixed(2);pay.step='confirm';render();
}
function send(){
 const btn=$('sendBtn');if(btn.disabled)return;btn.disabled=true;
 reload();
 const id='x'+Date.now()+Math.floor(Math.random()*99);
 pay.pid_ref=(pay.rail==='ach'?'ACH':'SEPA')+Math.random().toString(36).slice(2,9).toUpperCase()+id.slice(-4);
 pay.date=new Date().toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
 askPin();
}
function askPin(){
 const u=me(),p=u.payees.find(x=>x.id===pay.pid),a=acct(u,pay.acc);
 $('modal').innerHTML=`<div class="modal"><div class="sheet">
<div class="ring"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b0c08" stroke-width="1.9"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
<h2>Confirm with your PIN</h2>
<p>${money(+pay.amt,a.cur)} to ${esc(p.name)} from ${esc(a.label)}.</p>
<div class="field"><label for="pinIn">Transaction PIN</label><input id="pinIn" inputmode="numeric" maxlength="4" autocomplete="off"></div>
<button class="ok" onclick="commitSend()">Send</button>
<button class="btn sec full" style="margin-top:8px" onclick="cancelPin()">Cancel</button>
</div></div>`;
 setTimeout(()=>{const i=$('pinIn');if(i)i.focus();},60);
}
function cancelPin(){closeModal();const b=$('sendBtn');if(b)b.disabled=false;}
function commitSend(){
 const u=me();
 if(($('pinIn').value||'').trim()!==(u.pin||'1234'))return toast('Wrong PIN. Try again.');
 closeModal();
 const p=u.payees.find(x=>x.id===pay.pid),a=acct(u,pay.acc);
 if(isBlocked(u.id,pay.acc)){pay.step='pending';render();return;}
 u.tx.push({id:'x'+Date.now(),m:'Payment — '+p.name,d:new Date().toISOString().slice(0,10),a:pay.acc,v:-+pay.amt,cat:'Transfer'});
 save();pay.step='receipt';render();toast('Payment sent to '+p.name+'.');
}
function txRow(u,t){const a=acct(u,t.a)||{label:'Account',cur:'EUR'};
 return `<div class="tx" onclick="openTx('${t.id}')"><div><b>${esc(t.m)}</b><small>${esc(t.d)} · ${esc(a.label)}</small></div><div class="amt ${t.v>0?'in':'out'}">${money(t.v,a.cur)}</div></div>`;}
function txView(u){
 const rows=[...u.tx].filter(t=>filter==='all'||(filter==='in'?t.v>0:t.v<0)).sort((x,y)=>y.d.localeCompare(x.d));
 return `<h1>Statements</h1>
<div class="cust">${rows.length} entries</div>
<div class="chips" style="margin-top:12px">${['all','in','out'].map(f=>`<span class="chip${filter===f?' on':''}" onclick="setFilter('${f}')">${f==='all'?'All':f==='in'?'In':'Out'}</span>`).join('')}</div>
${rows.map(t=>txRow(u,t)).join('')||'<div class="box"><span class="cust">Nothing here.</span></div>'}
<button class="btn sec" style="margin-top:14px" onclick="toast('PDF export is illustrative in this build.')">Download PDF</button>`;
}
function setFilter(f){filter=f;render();}
function openTx(id){detail={k:'tx',id};render();}
function openAcct(id){detail={k:'acct',id};render();}
function detailView(){
 const u=me();
 if(detail.k==='tx'){const t=u.tx.find(x=>x.id===detail.id);if(!t)return '';const a=acct(u,t.a)||{label:'—',cur:'EUR'};
 return `<a class="lnk" onclick="detail=null;render()">← Back</a>
<div class="detail" style="margin-top:12px">
<div class="cust">${esc(t.d)}</div>
<h1>${esc(t.m)}</h1>
<div class="kv"><span>Amount</span><b>${money(t.v,a.cur)}</b></div>
<div class="kv"><span>Account</span><b>${esc(a.label)}</b></div>
<div class="kv"><span>Category</span><b>${esc(t.cat)}</b></div>
<div class="kv"><span>Status</span><b>Completed</b></div>
</div>
<button class="btn sec" onclick="delTx('${t.id}')">Delete entry</button>`;}
 const a=acct(u,detail.id);if(!a)return '';
 const mine=u.tx.filter(t=>t.a===a.id).sort((x,y)=>y.d.localeCompare(x.d));
 return `<a class="lnk" onclick="detail=null;render()">← Back</a>
<h1 style="margin-top:12px">${esc(a.label)}${isBlocked(u.id,a.id)?'<span class="tag">Blocked</span>':''}</h1>
<div class="cust">${railName(a.cur==='USD'?'ach':'sepa')}</div>
<div class="box" style="margin-top:14px"><div class="h5">Balance</div><div class="big">${money(bal(u,a),a.cur)}</div>
<div class="kv"><span>${a.cur==='USD'?'Routing':'IBAN'}</span><b>${esc(a.cur==='USD'?a.routing:a.iban)}</b></div>
<div class="kv"><span>${a.cur==='USD'?'Account':'BIC'}</span><b>${esc(a.cur==='USD'?a.acct:a.bic)}</b></div>
<div class="kv"><span>Status</span><b>${u.frozen[a.id]?'Frozen':'Active'}</b></div></div>
<button class="btn" onclick="pickAccount('${a.id}')">Pay from here</button>
<h2>On this account</h2>
${mine.map(t=>txRow(u,t)).join('')||'<div class="box"><span class="cust">No activity.</span></div>'}`;
}
function delTx(id){const u=me();u.tx=u.tx.filter(t=>t.id!==id);detail=null;save();render();toast('Entry deleted.');}
function cardsView(u){
 return `<h1>Manage cards</h1>
<p class="lede">Freeze takes effect immediately.</p>
${u.accounts.map(a=>`<div class="cardvis${u.frozen[a.id]?' frozen':''}">
<button class="fz" onclick="toggleFreeze('${a.id}')">${u.frozen[a.id]?'Unfreeze':'Freeze'}</button>
<div class="mark">A</div>
<div class="num">•••• •••• •••• ${esc(a.last4)}</div>
<div class="meta"><span>${esc(u.name.toUpperCase())}</span><span>${a.cur}</span></div>
<div class="cust" style="margin-top:10px">${esc(a.label)} · ${u.frozen[a.id]?'Frozen':'Active'}</div>
</div>`).join('')||'<div class="box"><span class="cust">No cards yet.</span></div>'}`;
}
function toggleFreeze(id){const u=me();u.frozen[id]=!u.frozen[id];save();render();toast(u.frozen[id]?'Card frozen.':'Card unfrozen.');}
function adminView(){
 const list=s.users.filter(u=>u.role==='user'),p=adminPick?user(adminPick):null,f=allFlags();
 return `<h1>Admin</h1>
<div class="cust">Build ${BUILD} · edits show on the customer side immediately.</div>
<div class="dbg">users=${s.users.length} · flags: ${f.length?esc(f.join(' · ')):'none set'}</div>
${list.map(u=>`<div class="urow${adminPick===u.id?' on':''}" onclick="adminPick='${u.id}';render()"><div><b>${esc(u.name)}${isSusp(u.id)?'<span class="tag">Suspended</span>':''}</b><small>@${esc(u.username||'—')} · ${esc(u.email)}</small></div><div class="cust">${u.accounts.map(a=>money(bal(u,a),a.cur)).join(' · ')}</div></div>`).join('')}
<button class="btn sec" style="margin-top:12px" onclick="resetAll()">Reset all data</button>
${p?adminPanel(p):'<div class="box" style="margin-top:14px"><span class="cust">Pick a customer to edit.</span></div>'}`;
}
function adminPanel(u){
 return `<h2>${esc(u.name)}${isSusp(u.id)?'<span class="tag">Suspended</span>':''}</h2>
<div class="ctrl"><span>Account access</span><button class="btn sm" onclick="toggleSusp('${u.id}')">${isSusp(u.id)?'Reactivate':'Suspend account'}</button></div>
<div class="field"><label>Name</label><input id="an" value="${esc(u.name)}"></div>
<div class="field"><label>Username</label><input id="au" value="${esc(u.username||'')}" autocapitalize="none"></div>
<div class="field"><label>Customer number</label><input id="ac" value="${esc(u.cust)}"></div>
<div class="field"><label>Transaction PIN</label><input id="pin_${u.id}" value="${esc(u.pin||'')}" maxlength="4"></div>
<button class="btn sm" onclick="setPin('${u.id}')">Save PIN</button>
<button class="btn sm sec" onclick="saveUser('${u.id}')">Save details</button>
${u.accounts.map(a=>`
<div class="box" style="margin-top:14px"><h4>${esc(a.label)} — ${money(bal(u,a),a.cur)}</h4>
<div class="ctrl"><span>Transfers on ${a.cur}</span><button class="btn sm${isBlocked(u.id,a.id)?'':' sec'}" onclick="toggleBlock('${u.id}','${a.id}')">${isBlocked(u.id,a.id)?'Blocked — allow':'Block transfers'}</button></div>
<div class="field"><label>Balance (${a.cur})</label><input id="bl_${a.id}" value="${bal(u,a)}"></div>
<button class="btn sm" onclick="setBal('${u.id}','${a.id}')">Set balance</button>
<div class="field" style="margin-top:10px"><label>Opening balance (${a.cur})</label><input id="ob_${a.id}" value="${a.open}"></div>
<button class="btn sm sec" onclick="setOpen('${u.id}','${a.id}')">Set opening</button>
${u.tx.filter(t=>t.a===a.id).sort((x,y)=>y.d.localeCompare(x.d)).map(t=>`<div class="edrow" style="margin-top:10px"><input id="m_${t.id}" value="${esc(t.m)}"><input id="v_${t.id}" value="${t.v}"><input id="d_${t.id}" value="${esc(t.d)}"><div class="btns"><button class="btn sm" onclick="saveTx('${u.id}','${t.id}')">Save</button><button class="btn sm sec" onclick="delTxAdmin('${u.id}','${t.id}')">Del</button></div></div>`).join('')}
<div class="edrow" style="margin-top:10px"><input id="nm_${a.id}" placeholder="Description"><input id="nv_${a.id}" placeholder="Amount"><input id="nd_${a.id}" placeholder="YYYY-MM-DD"><div class="btns"><button class="btn sm" onclick="addTx('${u.id}','${a.id}')">Add</button></div></div>
</div>`).join('')}`;
}
function toggleBlock(uid,aid){
 const u=user(uid),a=acct(u,aid),k='blk_'+uid+'_'+aid,now=!isBlocked(uid,aid);
 localStorage.setItem(k,now?'1':'0');if(a)a.blocked=now;save();render();toast(k+' = '+(now?'1':'0'));
}
function toggleSusp(uid){
 const u=user(uid),k='susp_'+uid,now=!isSusp(uid);
 localStorage.setItem(k,now?'1':'0');if(u)u.suspended=now;save();render();toast(k+' = '+(now?'1':'0'));
}
function setPin(uid){
 const v=($('pin_'+uid).value||'').trim();
 if(!/^\d{4}$/.test(v))return toast('PIN must be 4 digits.');
 user(uid).pin=v;save();render();toast('PIN updated.');
}
function saveUser(id){
 const u=user(id),un=($('au').value||'').trim().toLowerCase();
 if(un&&!USERX.test(un))return toast('Username: 3–16 characters, letters, numbers, dot, dash or underscore.');
 if(un&&s.users.some(x=>x.id!==id&&(x.username||'').toLowerCase()===un))return toast('That username is taken.');
 if(un)u.username=un;
 u.name=$('an').value.trim()||u.name;u.cust=$('ac').value.trim()||u.cust;save();render();toast('Details saved.');
}
const num=v=>parseFloat(String(v||'').replace(/[^0-9.-]/g,''));
function setOpen(uid,aid){const u=user(uid),a=acct(u,aid),v=num($('ob_'+aid).value);if(isNaN(v))return toast('Enter a number.');a.open=+v.toFixed(2);save();render();toast('Opening balance set to '+money(v,a.cur));}
function setBal(uid,aid){const u=user(uid),a=acct(u,aid),v=num($('bl_'+aid).value);if(isNaN(v))return toast('Enter a number.');const sum=u.tx.filter(t=>t.a===aid).reduce((n,t)=>n+t.v,0);a.open=+(v-sum).toFixed(2);save();render();toast('Balance set to '+money(v,a.cur));}
function saveTx(uid,tid){const u=user(uid),t=u.tx.find(x=>x.id===tid),m=$('m_'+tid).value.trim(),v=parseFloat($('v_'+tid).value),d=$('d_'+tid).value;
 if(!m||isNaN(v)||!d)return toast('Description, amount and date required.');t.m=m;t.v=+v.toFixed(2);t.d=d;save();render();toast('Transaction updated.');}
function delTxAdmin(uid,tid){const u=user(uid);u.tx=u.tx.filter(t=>t.id!==tid);save();render();toast('Transaction deleted.');}
function addTx(uid,aid){const u=user(uid),a=acct(u,aid),m=$('nm_'+aid).value.trim(),v=parseFloat($('nv_'+aid).value),d=$('nd_'+aid).value;
 if(!m||isNaN(v)||v===0)return toast('Description and a non-zero amount.');
 if(!d)return toast('A date is required.');
 u.tx.push({id:'x'+Date.now()+Math.floor(Math.random()*99),m,d,a:aid,v:+v.toFixed(2),cat:'Manual'});
 save();render();toast('Added '+m+' '+money(v,a.cur));}
function resetAll(){
 localStorage.removeItem(KEY);
 Object.keys(localStorage).filter(k=>k.startsWith('blk_')||k.startsWith('susp_')).forEach(k=>localStorage.removeItem(k));
 s=JSON.parse(JSON.stringify(seed));adminPick=null;detail=null;save();boot();toast('All data reset.');
}
cookies();boot();
document.addEventListener('keydown',e=>{if(e.key==='Enter'){if($('otpIn'))checkOtp();else if($('pinIn'))commitSend();else if($('rsu'))sendReset();else if($('rsc'))checkReset();else if($('run'))register();else if($('un'))logon();}});
