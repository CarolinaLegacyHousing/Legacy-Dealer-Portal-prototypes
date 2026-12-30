// Turns the web images into files a dealer can use (JPG photos, PNG plans), zips them, and saves them.
const Files=(()=>{
  const convert=async(src,type)=>{const r=await fetch(src);if(!r.ok)throw new Error(src+' '+r.status);const bm=await createImageBitmap(await r.blob());
    const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0);
    return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('convert')),type,.92));};
  const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0;});
  const crc=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=T[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0;};
  const zip=async files=>{const out=[],dir=[],enc=new TextEncoder(),d=new Date();let off=0,dl=0;
    const tm=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dt=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
    for(const f of files){const u=new Uint8Array(await f.blob.arrayBuffer()),n=enc.encode(f.name),c=crc(u);
      const h=new DataView(new ArrayBuffer(30));[[0,0x04034b50,4],[4,20,2],[6,0x800,2],[8,0,2],[10,tm,2],[12,dt,2],[14,c,4],[18,u.length,4],[22,u.length,4],[26,n.length,2],[28,0,2]].forEach(([p,v,s])=>s===4?h.setUint32(p,v,true):h.setUint16(p,v,true));
      const e=new DataView(new ArrayBuffer(46));[[0,0x02014b50,4],[4,20,2],[6,20,2],[8,0x800,2],[10,0,2],[12,tm,2],[14,dt,2],[16,c,4],[20,u.length,4],[24,u.length,4],[28,n.length,2],[42,off,4]].forEach(([p,v,s])=>s===4?e.setUint32(p,v,true):e.setUint16(p,v,true));
      out.push(h.buffer,n,u);dir.push(e.buffer,n);off+=30+n.length+u.length;dl+=46+n.length;}
    const z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,dl,true);z.setUint32(16,off,true);
    return new Blob([...out,...dir,z.buffer],{type:'application/zip'});};
  let seq=0;
  const viaHub=(filename,blob)=>new Promise(ok=>{const id=++seq,on=e=>{if(e.source!==parent||!e.data||e.data.lhSaved!==id)return;removeEventListener('message',on);ok(e.data.result);};addEventListener('message',on);parent.postMessage({lhSave:id,filename,blob},'*');});
  // claude.use('downloads') saves from a claude.ai page; the plain link is what the live site would use.
  const own=globalThis.claude?.use?globalThis.claude.use('downloads').catch(()=>null):null;
  const save=async(filename,blob)=>{
    if(window.name==='lh-hub'&&parent!==window)return viaHub(filename,blob);
    if(own){const d=await own;if(!d)return 'unavailable';try{await d.save({filename,data:blob});return 'saved';}catch(e){return e.code==='declined'?'declined':'unavailable';}}
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return 'saved';};
  return{convert,zip,save,local:location.protocol==='file:'};
})();
