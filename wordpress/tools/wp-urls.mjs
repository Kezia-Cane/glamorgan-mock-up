import {launch} from './cdp.mjs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const wp=resolve(here,'..');
const page=await launch({profile:join(wp,'dist','edge-wp-profile'),port:9400,keep:true});
await page.viewport(1440,900);
const urls=process.argv.slice(2);
for(const u of urls){
  await page.goto('https://www.glamorgan-hvac.com'+u,{settle:3000});
  console.log(u.padEnd(60),'->',await page.eval(`JSON.stringify({path:location.pathname+location.search,body404:document.body.classList.contains('error404'),gh:document.querySelectorAll('.gh-page').length,econ:document.querySelectorAll('.e-con').length,title:document.title.slice(0,50)})`));
}
await page.close();process.exit(0);
