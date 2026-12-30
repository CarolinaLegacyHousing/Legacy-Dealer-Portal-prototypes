// The plain-words search from prototype 1, shared so every prototype gives the same answers.
const Search=(()=>{
const n1=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const ALLF=FOLDERS.flatMap(g=>g.items);
const porch=h=>!!h.porch||/(OFP|FLP|FLPA)$/.test(h.id)||h.id==='1240-11RB';
const STOP=new Set('a an the and or of for with in on to my me i need want show find get home homes house houses legacy model models file files that has have new newest all any wide sq ft sqft feet foot size please'.split(' '));
const TONES={blue:/blue/i,brown:/brown/i,black:/dark$|dark,|black/i,dark:/dark/i,green:/sage|retreat/i,sage:/sage/i,red:/brick/i,tan:/tan/i,winter:/winter/i,snow:/winter/i,beach:/coastal/i,coastal:/coastal/i};
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9.]/g,'');
const parse=raw=>{
  let s=' '+raw.toLowerCase().replace(/[×]/g,'x').replace(/(\d),(\d{3})/g,'$1$2').replace(/one bed/g,'1 bed').replace(/two bed/g,'2 bed').replace(/three bed/g,'3 bed').replace(/four bed/g,'4 bed').replace(/five bed/g,'5 bed')+' ';
  const r={said:[],tests:[],folders:[]}, eat=(re,f)=>{s=s.replace(re,(...m)=>{f(...m);return ' ';});}, t=(say,fn)=>{r.said.push(say);r.tests.push(fn);};
  eat(/(\d+)\s*-?\s*(?:bedrooms?|beds?|br|bdrms?)\b/,(_,n)=>t(n1(+n,'bedroom'),h=>h.b===+n));
  eat(/(\d(?:\.\d)?)\s*-?\s*(?:bathrooms?|baths?|ba)\b/,(_,n)=>t(n1(+n,'bath'),h=>h.ba===+n));
  eat(/(?:under|below|less than|up to)\s*(\d{3,4})(?:\s*(?:sq\.?\s*(?:ft|feet)|square feet|sqft))?/,(_,n)=>t(`under ${(+n).toLocaleString('en-US')} sq ft`,h=>h.sf&&h.sf<+n));
  eat(/(?:over|above|more than|at least)\s*(\d{3,4})(?:\s*(?:sq\.?\s*(?:ft|feet)|square feet|sqft))?/,(_,n)=>t(`over ${(+n).toLocaleString('en-US')} sq ft`,h=>h.sf&&h.sf>+n));
  eat(/\b(tiny|cabins?)\b/,()=>t('tiny homes',h=>h.t==='tiny'));
  eat(/\b(double[\s-]?wides?|doublewides?|dw|multi[\s-]?sections?|triple[\s-]?wides?)\b/,()=>t('double wides',h=>h.t==='multi'));
  eat(/\b(single[\s-]?wides?|singlewides?|sw|single[\s-]?sections?)\b/,()=>t('single wides',h=>h.t==='single'));
  eat(/\b(work\s?force|oil\s?field|man\s?camps?|crews?)\b/,()=>t('workforce housing',h=>h.t==='work'));
  eat(/\bporch(es)?\b/,()=>t('with a porch',porch));
  const words=s.split(/\s+/).filter(Boolean), left=[];
  for(const w of words){const c=w.replace(/[^a-z0-9.x-]/g,'');if(!c)continue;
    const f=ALLF.filter(f=>f.keys.split(' ').includes(c));
    if(TONES[c]&&!/\d/.test(c)){t(c,h=>h.ph.some(p=>TONES[c].test(p[1])));continue;}
    if(f.length){r.folders.push(...f);if(/^(photo|picture|pic|image)s?$/.test(c))t('with photos',h=>h.ph.length>0);continue;}
    if(!STOP.has(c))left.push(c);}
  if(left.length){const q=left.map(norm);t(`“${left.join(' ')}”`,h=>{const hay=norm(h.m)+' '+norm(h.m).replace('x','')+' '+norm(h.id)+' '+norm(h.name||'');return q.every(x=>hay.includes(x)||hay.includes(x.replace('x','')));});}
  r.folders=[...new Set(r.folders)];
  r.homes=r.tests.length?rank(HOMES.filter(h=>r.tests.every(f=>f(h)))):[];
  return r;};
const rank=l=>[...l].sort((a,b)=>(b.ph.length>0)-(a.ph.length>0)||(b.ph.length-a.ph.length)||a.w-b.w||a.l-b.l||a.m.localeCompare(b.m));
return{parse,rank,n1,ALLF};
})();
