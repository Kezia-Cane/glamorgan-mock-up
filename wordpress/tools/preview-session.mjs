// Exchanges Novamira's one-time admin access token for a login URL (printed to stdout). Never prints the token itself.
import {readFileSync} from 'node:fs';
const f=process.argv[2];
const a=JSON.parse(readFileSync(f,'utf8'));
console.log('seconds left on exchange:',Math.round(a.expires_at-Date.now()/1000));
const res=await fetch(a.exchange_url,{method:'POST',headers:{[a.token_header]:a.access_token,[a.nonce_header]:a.access_nonce}});
const text=await res.text();
let j;try{j=JSON.parse(text)}catch{console.log(res.status,text.slice(0,300));process.exit(1)}
const url=j.login_url||j.url||j.data?.login_url||j.data?.url;
console.log('status',res.status,'keys',Object.keys(j).join(','));
if(url)console.log('LOGIN_URL='+url);else console.log(JSON.stringify(j).slice(0,400));
