// Imports Google reviews from the CSV into data/reviews.json (and a small recent subset).
// Usage: node scripts/import-reviews.mjs [path-to-csv]   (default: data/source/glamorgan_reviews.csv)
// The CSV is the source of truth. Text, names and ratings are copied exactly; nothing is trimmed,
// rewritten or filtered. Rows are kept in file order.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const csvPath=process.argv[2]||join(root,'data','source','glamorgan_reviews.csv');
const raw=readFileSync(csvPath,'utf8').replace(/^﻿/,'');

// RFC 4180: quoted fields, doubled quotes, commas and line breaks inside quotes.
function parse(text){const rows=[];let row=[],field='',q=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){field+='"';i++}else q=false}else field+=c}
  else if(c==='"'&&field==='')q=true;
  else if(c===','){row.push(field);field=''}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field=''}
  else field+=c}
 if(field!==''||row.length){row.push(field);rows.push(row)}
 return rows}

const rows=parse(raw);
const head=rows.shift();
const want=['reviewer_name','review_text','star_rating'];
if(JSON.stringify(head)!==JSON.stringify(want))throw new Error('Unexpected header: '+JSON.stringify(head));
const reviews=rows.map((r,i)=>{
  if(r.length!==3)throw new Error(`Row ${i+2} has ${r.length} columns`);
  const rating=Number(r[2]);
  if(!Number.isInteger(rating)||rating<1||rating>5)throw new Error(`Row ${i+2} has an invalid rating: ${r[2]}`);
  return {name:r[0],text:r[1],rating};
});
const out=join(root,'data');mkdirSync(out,{recursive:true});
writeFileSync(join(out,'reviews.json'),JSON.stringify({source:'glamorgan_reviews.csv',count:reviews.length,reviews}));
// Home page: the first entries (in CSV order) that have written text.
const recent=reviews.filter(r=>r.text!=='').slice(0,3);
writeFileSync(join(out,'reviews-recent.json'),JSON.stringify({source:'glamorgan_reviews.csv',reviews:recent}));
console.log(`imported ${reviews.length} reviews (${reviews.filter(r=>r.text==='').length} rating-only); recent: ${recent.map(r=>r.name).join(', ')}`);
