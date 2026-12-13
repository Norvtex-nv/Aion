const JSONH={'content-type':'application/json'};
const FROM='Aionbank <contact@aionbank.finance>';
const SUBJ={
 login:'Your Aionbank log on code',
 reset:'Your Aionbank password reset code',
 welcome:'Your Aionbank account is open'
};
function shell(inner){
 return `<!doctype html><html><body style="margin:0;background:#f4f5f2;font:15px/1.6 Helvetica,Arial,sans-serif;color:#0c0d0b">
 <div style="max-width:520px;margin:0 auto;padding:32px 24px">
 <div style="font-weight:700;font-size:18px;margin-bottom:20px">Aionbank</div>
 <div style="background:#fff;border:1px solid #e2e4de;border-radius:12px;padding:24px">${inner}</div>
 <p style="color:#7b8074;font-size:12px;margin-top:20px">Aionbank · Brussels</p>
 </div></body></html>`;
}
function build(kind,d){
 if(kind==='login')return{
  subject:SUBJ.login,
  html:shell(`<p style="margin:0 0 12px">Use this code to finish signing in:</p>
  <p style="font:700 30px/1 ui-monospace,Menlo,monospace;letter-spacing:.22em;margin:0 0 12px">${d.code}</p>
  <p style="margin:0;color:#5b6058;font-size:13px">It expires in 5 minutes. If this was not you, ignore this email.</p>`)
 };
 if(kind==='reset')return{
  subject:SUBJ.reset,
  html:shell(`<p style="margin:0 0 12px">Use this code to choose a new password:</p>
  <p style="font:700 30px/1 ui-monospace,Menlo,monospace;letter-spacing:.22em;margin:0 0 12px">${d.code}</p>
  <p style="margin:0;color:#5b6058;font-size:13px">It expires in 5 minutes.</p>`)
 };
 return{
  subject:SUBJ.welcome,
  html:shell(`<p style="margin:0 0 12px">Hello ${d.name||''},</p>
  <p style="margin:0 0 12px">Your account is open. Customer number <b>${d.cust||''}</b>.</p>
  <p style="margin:0;color:#5b6058;font-size:13px">Sign in at aionbank.finance with the email and password you chose.</p>`)
 };
}
export default{
 async fetch(req,env){
  const url=new URL(req.url);
  if(url.pathname==='/api/users'){
   if(req.method==='GET'){
    const v=await env.USERS.get('users');
    return new Response(JSON.stringify({users:v?JSON.parse(v):null}),{headers:JSONH});
   }
   if(req.method==='PUT'||req.method==='POST'){
    let d;try{d=await req.json();}catch(e){return new Response('{"ok":false}',{status:400,headers:JSONH});}
    if(!Array.isArray(d.users))return new Response('{"ok":false}',{status:400,headers:JSONH});
    await env.USERS.put('users',JSON.stringify(d.users));
    return new Response('{"ok":true}',{headers:JSONH});
   }
  }
  if(url.pathname==='/api/email'&&req.method==='POST'){
   let d;try{d=await req.json();}catch(e){return new Response('{"ok":false}',{status:400,headers:JSONH});}
   if(!d.to)return new Response('{"ok":false}',{status:400,headers:JSONH});
   const m=build(d.kind||'welcome',d);
   const r=await fetch('https://api.resend.com/emails',{
    method:'POST',
    headers:{authorization:'Bearer '+env.RESEND_KEY,'content-type':'application/json'},
    body:JSON.stringify({from:FROM,to:[d.to],subject:m.subject,html:m.html})
   });
   return new Response(JSON.stringify({ok:r.ok}),{status:r.ok?200:502,headers:JSONH});
  }
  if(env.ASSETS)return env.ASSETS.fetch(req);
  return new Response('Not found',{status:404});
 }
};
