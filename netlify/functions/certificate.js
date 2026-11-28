const reply=(statusCode,data)=>({statusCode,headers:{"Content-Type":"application/json","Cache-Control":"no-store"},body:JSON.stringify(data)});
exports.handler=async event=>{
if(event.httpMethod!=="POST")return reply(405,{error:"Method not allowed."});
let input;try{input=JSON.parse(event.body||"{}")}catch{return reply(400,{error:"Invalid request."})}
const name=typeof input.name==="string"?input.name.trim().replace(/\s+/g," "):"";
if(!name||name.length>150||!["S1","S3","S5","S7"].includes(input.semester))return reply(400,{error:"Enter your name and semester."});
const base=process.env.SUPABASE_URL?.replace(/\/+$/,""),key=process.env.SUPABASE_SERVICE_ROLE_KEY;
if(!base||!key)return reply(503,{error:"Portal configuration incomplete. Contact organizers."});
const headers={apikey:key,...(key.startsWith("sb_secret_")?{}:{Authorization:"Bearer "+key})};
try{
const q=new URLSearchParams({select:"name,certificate_path",name:"ilike."+name.replace(/[\\%_*]/g,c=>"\\"+c),semester:"eq."+input.semester,limit:"2"});
const r=await fetch(base+"/rest/v1/students?"+q,{headers});
if(!r.ok)throw Error("database");
const rows=await r.json();
const matches=rows.filter(s=>s.name.trim().toLowerCase()===name.toLowerCase());
if(!matches.length)return reply(404,{error:"No exact match. Check your registered spelling and semester."});
if(matches.length!==1)return reply(409,{error:"Multiple records found. Contact organizers."});
const s=matches[0],path=s.certificate_path;
if(typeof path!=="string"||!path.endsWith(".pdf")||path.split("/").some(p=>!p||p===".."||p==="."))throw Error("path");
const sign=await fetch(base+"/storage/v1/object/sign/certificate/"+path.split("/").map(encodeURIComponent).join("/"),{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({expiresIn:300})});
if(!sign.ok)throw Error("storage");
const data=await sign.json();if(typeof data.signedURL!=="string"||!data.signedURL.startsWith("/object/sign/"))throw Error("sign");
const preview=base+"/storage/v1"+data.signedURL;
return reply(200,{name:s.name,preview,download:preview+"&download="+encodeURIComponent(s.name+".pdf")});
}catch(e){console.error("Certificate lookup failed:",e.message);return reply(502,{error:"Certificate temporarily unavailable. Contact organizers if this persists."});}
};