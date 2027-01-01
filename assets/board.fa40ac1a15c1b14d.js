const photoQueue=[]
let photoSlots=5
async function boardPhotos(chosen,style,seq){
 const images=new Map()
 let next=0,failed=false
 const current=()=>!failed&&(seq===undefined||seq===expSeq)
 async function worker(){
  while(current()&&next<chosen.length){
   const {id}=chosen[next++]
   if(photoSlots)photoSlots--
   else await new Promise(resolve=>photoQueue.push(resolve))
   try{
    if(!current())return
    images.set(id,await portrait(id,style))
    if(seq!==undefined&&current()&&images.size%10===0&&images.size<chosen.length)
     photoStatus('Menyiapkan foto '+images.size+' dari '+chosen.length+'…')
   }catch(e){failed=true;throw e}
   finally{
    if(photoQueue.length)photoQueue.shift()()
    else photoSlots++
   }
  }
 }
 await Promise.all(Array.from({length:Math.min(5,chosen.length)},worker))
 return images
}
async function portrait(id,style=photoStyle){
 const key=(isAlum(id)?'kabesha':style)+id
 if(!portraits.has(key)){
  portraits.set(key,(async()=>{
   const src=photoURL(id,style)
   for(let attempt=0;attempt<3;attempt++){
    const im=new Image()
    const timer=setTimeout(()=>im.removeAttribute('src'),15000)
    try{
     im.src=src
     await im.decode()
     if(im.naturalWidth)return im
    }catch{}finally{clearTimeout(timer)}
    if(attempt<2)await new Promise(done=>setTimeout(done,350*3**attempt+Math.random()*180))
   }
   throw Error('Missing portrait')
  })().catch(error=>{portraits.delete(key);throw error}))
 }
 return portraits.get(key)
}
// Fit the complete board into a fixed frame without cropping the last row.
function socialLayout(format,entries,tier,total){
 const story=format==='story',w=story?1080:1200,h=story?1920:1600
 const pad=story?48:36,gap=10,tagW=story?144:162
 const available=w-2*pad-(tier?tagW+gap:0)
 const upper=story?175:0,lower=story?235:pad
 const height=h-upper-lower-186
 for(let cw=available;cw>=20;cw--){
  const cols=Math.floor((available+gap)/(cw+gap))
  const ch=Math.floor(cw*1.2),bar=Math.max(21,Math.min(74,Math.round(cw*.23)))
  const cardH=ch+bar
  const rowH=e=>e.people.length?Math.ceil(e.people.length/cols)*(cardH+gap)-gap:Math.min(cardH,80)
  const used=(tier?entries.reduce((s,e)=>s+rowH(e)+gap,0):Math.ceil(total/cols)*(cardH+gap))-gap
  if(used<=height){
   const offset=upper+Math.floor((height-used)/2)
   return {w,h,pad,gap,tagW,cols,cw,ch,bar,cardH,rowH,top:offset+186,offset,scale:1}
  }
 }
 throw Error('Layout')
}
function autoLayout(entries,tier,total){
 const w=1200,pad=36,gap=12,top=186,tagW=182
 const cols=total>80?Math.ceil(Math.sqrt(total/1.8)):tier?Math.min(7,Math.max(4,...entries.map(e=>e.people.length))):total<=3?total:total<=4?2:total<=9?3:total<=12?4:total<=20?5:6
 const cardW=Math.floor((w-2*pad-(tier?tagW+gap:0)-(cols-1)*gap)/cols)
 const cw=tier?cardW:Math.min(cardW,710),ch=Math.floor(cw*1.2),bar=tier?42:Math.max(46,Math.min(74,Math.round(cw*.20))),cardH=ch+bar
 const rowH=e=>Math.max(1,Math.ceil(e.people.length/cols))*(cardH+gap)-gap
 const content=tier?entries.reduce((s,e)=>s+rowH(e)+gap,0):Math.ceil(total/cols)*(cardH+gap)
 const h=top+content-gap+pad,scale=Math.min(1,7900/h)
 return {w,h,pad,gap,tagW,cols,cw,ch,bar,cardH,rowH,top,offset:0,scale}
}
async function buildCanvas(v,entries,seq,format='auto',parts=null){
 await loadGeist()
 const text=[v.name,...(v.labels||[]).map(row=>row[0])].join(' ')
 if(/[^ -~\u00a0\u00b7\u00d7\u2013\u2014\u2018\u2019\u201c\u201d\u2026\u2191\u2193\u2212]/u.test(text))await completeGeist()
 const style=photoStyle
 const tier=!!v.labels
 const chosen=entries.flatMap(({i,people})=>people.map(id=>({i,id})))
 const total=chosen.length
 const fixed=format!=='auto'
 const {w,h,pad,gap,tagW,cols,cw,ch,bar,cardH,rowH,top,offset,scale}=fixed?socialLayout(format,entries,tier,total):autoLayout(entries,tier,total)
 const canvas=document.createElement('canvas')
 canvas.width=Math.round(w*scale);canvas.height=Math.ceil(h*scale)
 if(seq!==undefined){
  // Reserve the exact final geometry before waiting for the original WebPs.
  canvas.setAttribute('role','img')
  canvas.setAttribute('aria-label',v.name+' · '+$('exportSummary').textContent+' · '+describeImage(v,entries))
  if(parts)movieDetails(v,canvas,chosen.some(p=>isAlum(p.id)))
  $('proof').replaceChildren(canvas);$('proof').scrollTop=0
  if(chosen.some(({id})=>!portraits.has(style+id)))photoStatus('Menunggu foto member yang dipilih…')
 }
 const images=await boardPhotos(chosen,style,seq)
 if(seq!==undefined&&seq!==expSeq)return
 // Keep static exports on the same raster path for cached and embedded WebPs.
 // Video boards retain acceleration for repeated draws.
 const c=canvas.getContext('2d',parts?undefined:{willReadFrequently:true,colorSpace:'srgb'});c.scale(scale,scale)
 function rect(x,y,width,height,r,color){
  c.beginPath();if(c.roundRect)c.roundRect(x,y,width,height,r);else c.rect(x,y,width,height)
  c.fillStyle=color;c.fill()
 }
 function txt(s,x,y,size,color,limit,align='left',weight=700){
  c.fillStyle=color;c.font=weight+' '+size+'px Geist,"Segoe UI",system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle'
  c.fillText(String(s),x,y,limit)
 }
 rect(0,0,w,h,0,'#201d24')
 c.save();c.translate(0,offset)
 txt('JKT48   /   OSHI SORTER',pad,44,24,'#ff9aab',600)
 txt(tier?'TIER LIST':'RANKING',w-pad,44,24,'#ff9aab',340,'right')
 const lines=titleLines(c,v.name,w-2*pad,58)
 lines.forEach((line,i)=>txt(line,pad,lines.length===1?113:89+i*43,lines.length===1?58:38,'#ffffff',w-2*pad))
 rect(pad,161,w-pad*2,2,0,'#51424d')
 c.restore()
 function card(id,x,y,i){
  if(parts)parts.push({i,id,x,y,w:cw,h:cardH,photoH:ch})
  const img=images.get(id)
  c.save();rect(x,y,cw,cardH,14,'#352b37');c.clip()
  const crop=Math.min(img.naturalHeight,img.naturalWidth*ch/cw),sw=Math.min(img.naturalWidth,img.naturalHeight*cw/ch)
  c.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-crop)/2,sw,crop,x,y,cw,ch)
  c.restore()
  txt(nickname(id),x+cw/2,y+ch+bar/2,Math.min(36,Math.round(bar*.57)),'#ffffff',cw-12,'center')
  if(!tier){
   const tag='#'+(i+1),size=Math.max(15,Math.min(32,Math.round(cw*.105)))
   const inset=Math.min(9,Math.round(cw*.04)),height=Math.round(size*1.45)
   c.font='800 '+size+'px Geist,"Segoe UI",system-ui,sans-serif'
   const width=Math.ceil(c.measureText(tag).width+size*.68)
   rect(x+inset,y+inset,width,height,Math.round(size*.32),medals[i]||'#b93652')
   txt(tag,x+inset+width/2,y+inset+height/2+1,size,medals[i]?medalInk:'white',width-4,'center',800)
  }
 }
 if(tier){
  let y=top
  for(const e of entries){
   let [name,col]=v.labels[e.i],rh=rowH(e)
   if(parts)(parts.rows??=[]).push({x:pad,y,w:w-2*pad,h:rh,tagW})
   rect(pad,y,w-2*pad,rh,14,'#2b2630');rect(pad,y,tagW,rh,14,col)
   let lines=name.length<=10?[name]:name.match(/.{1,10}/gu)||[name]
   const step=fixed?Math.min(36,(rh-8)/lines.length):36
   lines.forEach((s,j)=>txt(s,pad+tagW/2,y+rh/2+(j-(lines.length-1)/2)*step,lines.length>1?Math.min(30,step*.84):44,ink(col),tagW-18,'center',800))
   e.people.forEach((id,j)=>card(id,pad+tagW+gap+j%cols*(cw+gap),y+Math.floor(j/cols)*(cardH+gap),e.i))
   y+=rh+gap
  }
 }else{
  chosen.forEach(({id,i},j)=>{
   let count=Math.min(cols,total-Math.floor(j/cols)*cols)
   let left=(w-count*cw-(count-1)*gap)/2
   card(id,left+j%cols*(cw+gap),top+Math.floor(j/cols)*(cardH+gap),i)
  })
 }
 if(parts){parts.scale=scale;parts.top=top;parts.images=images}
 return canvas
}
function describeImage(v,entries){
  const tier=!!v.labels
  const lines=entries.map(({i,people})=>{
   const item=document.createElement('li'),title=document.createElement('strong')
   title.textContent=tier?v.labels[i][0]:'Peringkat '+(i+1)+(v.groups[i].length>1?' (seri)':'')
   item.append(title,' — '+(people.map(nickname).join(', ')||'Kosong'))
   return item
  })
  $('exportList').replaceChildren(...lines)
  $('exportNames').hidden=false
  return lines.map(line=>line.textContent).join('; ')
}

export {buildCanvas}
