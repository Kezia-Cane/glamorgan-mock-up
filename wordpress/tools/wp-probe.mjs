// Runs a JS expression on a draft preview and prints the result. Usage: node wp-probe.mjs <page-id> "<js expression>" [width]
import {launch} from './cdp.mjs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const wp=resolve(here,'..');
const [,,id,expr,width]=process.argv;
const page=await launch({profile:join(wp,'dist','edge-wp-profile'),port:9400,keep:true});
await page.reducedMotion(true);
await page.viewport(+(width||1440),900);
await page.goto(`https://www.glamorgan-hvac.com/?page_id=${id}&preview=true`,{settle:3500});
console.log(await page.eval(expr));
await page.close();process.exit(0);
