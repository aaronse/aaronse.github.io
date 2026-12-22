'use strict';
const get=id=>document.getElementById(id);
const raw=get('price-data');
if(raw){
 const data=JSON.parse(raw.textContent),qty=get('quantity'),grade=get('grade'),method=get('method');
 const option=(value,text)=>{let el=document.createElement('option');el.value=value;el.textContent=text;return el};
 data.sizes.forEach(s=>qty.append(option(s.id,s.label+' · '+s.volume+' ft³')));
 data.grades.forEach(g=>grade.append(option(g.id,g.label)));
 data.delivery.forEach((d,i)=>method.append(option(String(i),d.label+' — '+(d.fee?'$'+d.fee:'free'))));
 qty.value='quarter';grade.value='dry';method.value='0';
 let request='';
 const update=()=>{
  const s=data.sizes.find(x=>x.id===qty.value),g=data.grades.find(x=>x.id===grade.value),d=data.delivery[Number(method.value)];
  const price=data.prices[s.id][g.id];
  get('total').textContent='$'+(price+d.fee);
  get('estimate-detail').textContent='$'+price+' wood'+(d.fee?' + $'+d.fee+' delivery per trip':' · self-load pickup')+'. Confirm availability.';
  request='Hi Bellevue Firewood Depot! I’m interested in '+s.label+' ('+s.volume+' ft³ stacked) of '+g.label.toLowerCase()+' softwood, '+d.label.toLowerCase()+', estimated $'+(price+d.fee)+'. Please confirm availability, wood moisture, safe access, pickup/delivery timing and payment. Thanks!';
  get('copy-status').textContent='';
 };
 [qty,grade,method].forEach(el=>el.addEventListener('change',update));update();
 get('copy-estimate').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(request);get('copy-status').textContent='Copied. Paste into your original listing conversation.'}
  catch{get('copy-status').textContent='Copy this request: '+request}
 });
}
const search=get('faq-search');
if(search){
 const groups=[...document.querySelectorAll('.faq-group')],items=[...document.querySelectorAll('.faq-group details')];
 const filter=()=>{const words=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let count=0;
  for(const item of items){const matches=words.every(w=>item.textContent.toLowerCase().includes(w));item.hidden=!matches;if(matches){count++;if(words.length)item.open=true}}
  groups.forEach(g=>g.hidden=!Array.from(g.querySelectorAll('details')).some(x=>!x.hidden));
  get('faq-count').textContent=count+(count===1?' answer':' answers')+(words.length?' found':'');
  get('no-results').hidden=count!==0;
 };
 search.addEventListener('input',filter);filter();
 const openHash=()=>{const el=document.getElementById(location.hash.slice(1));if(el&&el.tagName==='DETAILS')el.open=true};window.addEventListener('hashchange',openHash);openHash();
}
