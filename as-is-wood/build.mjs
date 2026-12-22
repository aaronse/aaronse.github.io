import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const p=JSON.parse(readFileSync('pricing.json','utf8'));
const sizes=[['eighth','⅛ cord','16','4 × 3'],['quarter','¼ cord','32','6 × 4'],['third','⅓ cord','42.7','8 × 4'],['half','½ cord','64','12 × 4'],['full','1 cord','128','24 × 4']];
const grades=[['dry','Seasoned'],['partial','Partially seasoned'],['green','Green / wet']];
const delivered={};
for(const [size,weights] of Object.entries(p.weights)){
 assert.ok(Math.abs(Object.values(weights).reduce((a,b)=>a+b,0)-1)<1e-8,'Weights must sum to 1');
 delivered[size]=Object.entries(weights).reduce((n,[source,weight])=>{assert.ok(Number.isFinite(p.sources[source][size]));return n+weight*p.sources[source][size]},0);
}
delivered.third=delivered.quarter+(delivered.half-delivered.quarter)/3;
const pickup={};for(const [s,d] of Object.entries(p.pickupDeductions))pickup[s]=delivered[s]-d;
pickup.eighth=pickup.quarter*p.eighthOfQuarter;
assert.ok(p.globalMultiplier>0&&p.roundTo>0);
const prices=Object.fromEntries(sizes.map(([s])=>[s,Object.fromEntries(grades.map(([g])=>[g,Math.round(pickup[s]*p.gradeMultipliers[g]*p.globalMultiplier/p.roundTo)*p.roundTo]))]));
for(const [s] of sizes){assert.ok(prices[s].dry>=prices[s].partial&&prices[s].partial>=prices[s].green)}
const rowHtml=sizes.map(([s,label,ft,dimensions])=>'<tr><th scope="row">'+label+'<small>'+ft+' ft³</small></th>'+grades.map(([g])=>'<td class="'+g+'">$'+prices[s][g]+'</td>').join('')+'</tr>').join('');
const data={sizes:sizes.map(([id,label,volume])=>({id,label,volume})),grades:grades.map(([id,label])=>({id,label})),prices,delivery:p.delivery};
mkdirSync('dist',{recursive:true});
const repl={'{{PRICE_ROWS}}':rowHtml,'{{QUARTER_PRICE}}':prices.quarter.dry,'{{EIGHTH_PRICE}}':prices.eighth.dry,'{{PRICE_DATA}}':JSON.stringify(data).replace(/</g,'\\u003c'),'{{UPDATED}}':p.updated};
for(const page of ['index.html','faq.html']){let html=readFileSync('src/'+page,'utf8');for(const [key,val] of Object.entries(repl))html=html.replaceAll(key,String(val));assert.ok(!html.includes('{{'));writeFileSync('dist/'+page,html)}
for(const asset of ['style.css','app.js','logo.svg','logo-still.svg'])copyFileSync('src/'+asset,'dist/'+asset);
console.log(JSON.stringify({delivered,pickup,prices},null,2));
