// All cues use the actual export bounds. A tied rank is a single cue.
// Partition a phase evenly, leaving tied ranks on the same page when possible.
function revealPages(parts,tier,finish){
 const grouped=new Map()
 for(const p of parts){
  if(!grouped.has(p.i))grouped.set(p.i,[])
  grouped.get(p.i).push(p)
 }
 const order=[...grouped.keys()].sort((a,b)=>b-a)
 const pages=[]
 let at=2
 function phase(rows,end,limit){
  if(!rows.length)return
  const list=[]
  for(const row of rows){
   const count=Math.ceil(row.length/limit)
   for(let j=0;j<count;j++){
    const items=row.slice(Math.floor(j*row.length/count),Math.floor((j+1)*row.length/count))
    list.push({items,page:j+1,count,i:items[0].i})
   }
  }
  const start=at
  list.forEach((p,j)=>{
   const next=start+(end-start)*(j+1)/list.length
   pages.push({...p,start:at,length:next-at})
   at=next
  })
 }
 if(tier){
  const rows=order.map(i=>grouped.get(i))
  // Split crowded tiers, reserving six seconds each for A and S on a full board.
  const size=parts.length<=12?3:parts.length<=36?6:parts.length<=90?10:20
  const n=rows.length
  if(n>=3&&n<=6&&Math.max(...rows.map(r=>r.length))<=size*5){
   phase(rows.slice(0,-2),15,size)
   phase(rows.slice(-2,-1),21,size)
   phase(rows.slice(-1),27,size)
  }else phase(rows,27,size)
 }else{
  const low=order.filter(i=>i>=10),mid=order.filter(i=>i>=3&&i<10),high=order.filter(i=>i<3)
  function batches(ranks,seconds,limit){
   if(!ranks.length)return
   const n=ranks.reduce((a,i)=>a+grouped.get(i).length,0)
   const target=Math.min(limit,Math.ceil(n/seconds))
   const sets=[]
   let batch=[]
   for(const i of ranks){
    const row=grouped.get(i)
    if(batch.length&&batch.length+row.length>target){sets.push(batch);batch=[]}
    batch.push(...row)
   }
   if(batch.length)sets.push(batch)
   return sets
  }
  const size=parts.length>120?20:10
  const weights=high.map(i=>[2.6,1.95,1.75][i]*Math.ceil(grouped.get(i).length/6))
  const total=weights.reduce((a,b)=>a+b,0)
  // Reserve more time for unusually large tied podium groups.
  const stop=high.length?finish:27
  const other=low.length+mid.length
  const split=other?stop-Math.min(stop-2-Math.min(12,other*.5),total):2
  if(low.length)phase(batches(low,13,size),mid.length?2+(split-2)*.68:split,20)
  if(mid.length)phase(batches(mid,3,6),split,12)
  const start=at
  let sum=0
  high.forEach((i,j)=>{
   sum+=weights[j]
   phase([grouped.get(i)],j===high.length-1?stop:start+(stop-start)*sum/total,6)
  })
 }
 return pages
}
function pageScene(v,board,parts,format,pages){
 const tier=!!v.labels
 const width=board.width+board.width%2,height=board.height+board.height%2,duration=30
 const W=width,H=height,u=Math.min(W,H*.85),cx=W/2
 const top=format==='story'?172:Math.max(38,(H-W*1.78)/2)
 const bottom=format==='story'?225:top
 const area=H-top-bottom,mid=top+area/2
 const name=v.name.trim()||'Oshi Sorter',pink='#ff9aab'
 const plate=document.createElement('canvas')
 const g=plate.getContext('2d',{alpha:false})
 let last
 function label(t,x,y,size,ink,max=W*.89,weight=800){
  g.font=weight+' '+size+'px Geist,"Segoe UI",system-ui,sans-serif'
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.fillText(t,x,y,max)
 }
 function rect(x,y,w,h,r,ink){
  g.fillStyle=ink;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 function paint(p){
  const wash=g.createRadialGradient(cx,mid,0,cx,mid,W*.86)
  wash.addColorStop(0,'#45313e');wash.addColorStop(1,'#201d24')
  g.fillStyle=wash;g.fillRect(0,0,W,H)
  if(!p){
   label('JKT48   /   OSHI SORTER',cx,mid-u*.16,u*.036,pink)
   const lines=titleLines(g,name,W*.88,u*.08)
   lines.forEach((s,i)=>label(s,cx,mid+(i-(lines.length-1)/2)*u*.087,u*.08,'white'))
   label((tier?'TIER LIST':'RANKING')+'   ·   '+parts.length+' MEMBER',cx,mid+u*.16,u*.031,pink)
   return
  }
  const items=p.items,n=items.length,first=items[0].i,last=items[n-1].i
  const podium=!tier&&first<3
  const color=tier?v.labels[first][1]:medals[first]||pink
  const title=tier?'Tier '+v.labels[first][0]:'#'+(first+1)+(first===last?'':' – #'+(last+1))
  label(name,cx,top+u*.032,u*.034,'#f5dfea',W*.85,650)
  label(title,cx,top+u*.122,u*(podium?.095:.066),tier?pink:color)
  const y0=top+u*.208,space=area-u*.30,gap=u*.015
  let best=0,cols=1
  for(let k=1;k<=Math.min(n,7);k++){
   const rows=Math.ceil(n/k)
   const cw=Math.min(W*.68,(W*.91-(k-1)*gap)/k,(space-(rows-1)*gap)/rows/(1.2+Math.min(.32,.20+k*.012)))
   if(cw>best){cols=k;best=cw}
  }
  const cw=Math.floor(best),ph=cw*1.2,bar=cw*Math.min(.32,.20+cols*.012),ch=ph+bar,rows=Math.ceil(n/cols)
  const start=y0+(space-rows*ch-(rows-1)*gap)/2
  items.forEach(({id,i},j)=>{
   const col=j%cols,row=Math.floor(j/cols),count=Math.min(cols,n-row*cols)
   const x=cx+(col-(count-1)/2)*(cw+gap)-cw/2,y=start+row*(ch+gap)
   const img=parts.images.get(id)
   g.save()
   rect(x,y,cw,ch,cw*.055,'#45313e');g.clip()
   const sw=Math.min(img.naturalWidth,img.naturalHeight/1.2),sh=sw*1.2
   g.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,x,y,cw,ph)
   g.restore()
   label(nickname(id),x+cw/2,y+ph+bar*.49,Math.min(58,bar*.70),'#fff',cw*.93)
   if(!tier&&first!==last){
    const size=Math.min(38,cw*.153),tw=size*(1.4+String(i+1).length*.61)
    rect(x+5,y+5,tw,size*1.46,size*.32,'#29131d')
    label('#'+(i+1),x+5+tw/2,y+5+size*.72,size,'white',tw-4)
   }
   if(podium||tier){
    g.lineWidth=podium?6:3;g.strokeStyle=color
    g.beginPath();g.roundRect(x,y,cw,ch,cw*.055);g.stroke()
   }
  })
  label(tier&&p.count>1?'Bagian '+p.page+' / '+p.count:'JKT48   /   OSHI SORTER',cx,H-bottom-u*.042,u*.027,pink)
 }
 function draw(c,t){
  c.setTransform(1,0,0,1,0,0)
  if(t>=27){
   // Drop the reveal backing store before the video decoder needs its buffers.
   if(plate.width===W){plate.width=plate.height=1;last=undefined}
   c.fillStyle='#201d24';c.fillRect(0,0,W,H);c.drawImage(board,0,0);return
  }
  if(plate.width!==W||plate.height!==H){plate.width=W;plate.height=H}
  const p=t<2?null:pages.find(q=>t<q.start+q.length)||pages.at(-1)
  if(last!==p||t===0){paint(p);last=p}
  c.drawImage(plate,0,0)
  const f=p?(t-p.start)/p.length:t/2
  const color=p?(tier?v.labels[p.i][1]:medals[p.i]||pink):pink
  c.save()
  const y=p?top+u*.18:mid+u*.25
  c.lineCap='round';c.lineWidth=6
  for(const [amount,ink] of [[1,'#694352'],[Math.max(0,Math.min(f,1)),color]]){
   c.strokeStyle=ink;c.beginPath();c.moveTo(W*.23,y);c.lineTo(W*(.23+.54*amount),y);c.stroke()
  }
  c.restore()
 }
 return {width,height,duration,draw,format,pages,release(){
  if(plate.width===W){plate.width=plate.height=1;last=undefined}
 }}
}

function revealScene(v,board,parts,format){
 const tier=!!v.labels,order=[...new Set(parts.map(p=>p.i))].reverse()
 const duration=movieDuration,opening=2,time=duration-4.3
 const podium=cue=>!tier&&cue.i<3
 const paged=parts.length>100,grouped=parts.length>48&&!paged
 const pages=paged?revealPages(parts,tier,time):[]
 const deck=paged?pageScene(v,board,parts,format,pages):null
 const cues=pages.filter(podium)
 if(deck&&!cues.length)return deck
 if(!paged){
  const limit=grouped?Math.ceil(parts.length/18):1
  for(const i of order){
   const items=parts.filter(p=>p.i===i)
   const prev=cues.at(-1)
   if(grouped&&!tier&&i>=3&&prev&&prev.items.length+items.length<=limit){
    prev.items.push(...items)
    continue
   }
   // Split only oversized ties and tiers. A podium never shares another rank's cue.
   const count=Math.ceil(items.length/6)
   for(let j=0;j<count;j++){
    const group=items.slice(Math.floor(j*items.length/count),Math.floor((j+1)*items.length/count))
    const weight=tier?1+group.length*.12:([2.6,1.95,1.75][i]||1)
    cues.push({i,weight,items:group})
   }
  }
  const budget=time-opening,totalWeight=cues.reduce((n,q)=>n+q.weight,0)
  const bonus=cues.reduce((n,q)=>n+(podium(q)?q.weight:0),0)
  const base=bonus&&budget/totalWeight<.86?Math.min(.5,budget*.35/bonus):0
  const unit=(budget-base*bonus)/totalWeight
  let cursor=opening
  for(const cue of cues){
   cue.start=cursor
   cue.length=cue.weight*(unit+(podium(cue)?base:0))
   cursor+=cue.length
  }
 }
 const width=board.width+(board.width%2),height=board.height+(board.height%2)
 const w=board.width/parts.scale,h=board.height/parts.scale,u=Math.min(w,h*1.22)
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-clamp(x),3)
 const name=v.name.trim()||'Oshi Sorter'
 const colors=['#f57587',...medals,'#ffedf6']
 // All podium artwork is drawn in the export canvas, behind the portraits.
 function drawMedal(c,i,top,color,age,hold,opacity){
  const beat=clamp(age/hold),intro=ease(age/Math.min(.62,hold*.52))
  const tau=2*Math.PI,cy=top-u*.122
  c.save();c.translate(w/2,cy);c.scale(u,u)
  const center=(h/2-cy)/u
  const glow=c.createRadialGradient(0,center,0,0,center,.83)
  glow.addColorStop(0,color);glow.addColorStop(1,color+'00')
  c.globalAlpha=opacity*.32;c.fillStyle=glow;c.fillRect(-.84,center-.84,1.68,1.68)
  c.fillStyle=color
  if(i===0){
   // Slow fan of gold rays. Keep the portrait and name clear.
   c.save();c.translate(0,center);c.rotate(age*.115)
   for(let j=0;j<28;j++){
    c.rotate(tau/28);c.globalAlpha=opacity*(j%2?.1:.055)*intro
    c.beginPath();c.moveTo(0,0);c.lineTo(-.035,.91);c.lineTo(.035,.91);c.fill()
   }
   c.restore()
  }else if(i===1){
   for(const dir of [-1,1]){
    c.save();c.translate(dir*.46,-.35)
    c.rotate(dir*(.23+.48*Math.sin(Math.PI*beat)))
    const beam=c.createLinearGradient(0,0,0,1.64)
    beam.addColorStop(0,'#f4faff');beam.addColorStop(1,'#c8e0ff00')
    c.fillStyle=beam;c.globalAlpha=opacity*.27
    c.beginPath();c.moveTo(-.025,0);c.lineTo(.025,0);c.lineTo(.29,1.64);c.lineTo(-.29,1.64);c.fill()
    c.restore()
   }
  }
  // Four-point glints follow the sides of the stage.
  for(let j=0;j<[28,16,10][i];j++){
   const f=(j*.618+age*.42)%1,dir=j%2?1:-1
   const x=dir*(.32+.16*Math.sin(j*2.4)**2),y=(j*.37%1)*(.9+center*.4)-.07-f*.12
   const r=(.005+.011*(j%4)/3)*Math.sin(Math.PI*f)
   c.globalAlpha=opacity*intro*Math.sin(Math.PI*f)
   c.fillStyle=j%3?color:'#fff'
   c.beginPath();c.moveTo(x,y-r*1.55);c.quadraticCurveTo(x,y,x+r,y)
   c.quadraticCurveTo(x,y,x,y+r*1.55);c.quadraticCurveTo(x,y,x-r,y)
   c.quadraticCurveTo(x,y,x,y-r*1.55);c.fill()
  }
  c.globalAlpha=opacity
  c.save();c.translate(0,(1-intro)*.038)
  const metal=c.createLinearGradient(-.08,-.075,.08,.075)
  metal.addColorStop(0,color);metal.addColorStop(.37,'#fff8eb');metal.addColorStop(.62,color);metal.addColorStop(1,['#cb861f','#8696b2','#ac5735'][i])
  c.fillStyle='#29131d';c.beginPath();c.arc(0,0,.085,0,tau);c.fill()
  c.strokeStyle=metal;c.lineWidth=.007;c.lineCap='round'
  for(const dir of [-1,1]){
   c.beginPath();c.arc(0,0,.084,-tau/4,-tau/4+dir*Math.PI*intro,dir<0);c.stroke()
   c.save();c.scale(dir,1)
   // Unfurl the laurel leaves in mirrored pairs from the base.
   c.lineWidth=.0028
   c.beginPath();c.moveTo(.068,.07)
   for(let j=0;j<=24*intro;j++){
    const f=j/24;c.lineTo(.068+.132*f,.07-.121*f*f)
   }
   c.stroke()
   for(let j=0;j<7;j++){
    const f=(j+1)/8,k=ease((intro-f*.84)/.22)
    c.save();c.translate(.068+.132*f,.07-.121*f*f);c.rotate(-Math.atan(1.83*f))
    c.scale(k,k);c.fillStyle=metal
    for(const sign of [-1,1]){
     c.save();c.rotate(sign*.72);c.beginPath();c.moveTo(0,0)
     c.quadraticCurveTo(.012,-.011,.029,0);c.quadraticCurveTo(.012,.011,0,0);c.fill();c.restore()
    }
    c.restore()
   }
   c.restore()
  }
  c.fillStyle=metal
  c.textAlign='center';c.textBaseline='middle'
  c.save();c.scale(.001,.001);c.font='900 76px Geist,"Segoe UI",system-ui,sans-serif';c.fillText('#'+(i+1),0,-2,134);c.restore()
  if(i===0){
   const k=ease((age/Math.min(.8,hold*.68)-.18)/.82)
   c.globalAlpha=opacity*k
   c.translate(0,-.099-(1-k)*.064+.006*Math.sin(k*Math.PI*2))
   c.fillStyle=metal;c.beginPath();c.moveTo(-.051,0)
   c.lineTo(-.066,-.054);c.lineTo(-.027,-.03);c.lineTo(0,-.073)
   c.lineTo(.027,-.03);c.lineTo(.066,-.054);c.lineTo(.051,0);c.closePath();c.fill()
   for(const x of [-.066,0,.066]){c.beginPath();c.arc(x,x?-.054:-.073,.006,0,tau);c.fill()}
   c.fillStyle='#9a4522';c.beginPath();c.moveTo(0,-.043);c.lineTo(.009,-.029);c.lineTo(0,-.015);c.lineTo(-.009,-.029);c.fill()
  }
  c.restore();c.restore()
 }
 function draw(c,t){
  c.setTransform(1,0,0,1,0,0)
  c.fillStyle='#201d24';c.fillRect(0,0,width,height)
  if(deck&&t<cues[0].start)return deck.draw(c,t)
  deck?.release()
  if(t>=time+1.3){c.drawImage(board,0,0);return}
  c.save();c.scale(parts.scale,parts.scale)
  function label(text,x,y,size,color,max=w*.87){
   c.fillStyle=color;c.font='800 '+size+'px Geist,"Segoe UI",system-ui,sans-serif'
   c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y,max)
  }
  function boardRegion({x,y,w,h}){
   const s=parts.scale
   c.drawImage(board,x*s,y*s,w*s,h*s,x,y,w,h)
  }
  if(t>=opening-.35){
   c.save();c.globalAlpha=ease((t-opening+.35)/.4)
   if(deck)c.drawImage(board,0,0,w,h)
   else c.drawImage(board,0,0,board.width,parts.top*parts.scale,0,0,w,parts.top)
   // Keep the tier labels visible while each member travels to their own slot.
   for(const row of parts.rows||[]){
    c.fillStyle='#2b2630'
    c.beginPath();c.roundRect(row.x,row.y,row.w,row.h,14);c.fill()
    boardRegion({...row,w:row.tagW})
   }
   c.fillStyle=tier?'#352b37':'#352b37'
   for(const p of parts){
    if(deck&&p.i>=3)continue
    c.beginPath();c.roundRect(p.x,p.y,p.w,p.h,14);c.fill()
   }
   c.restore()
   for(const cue of cues){
    const {start,length,items,i}=cue,age=t-start
    if(age<0)break
    // Complete each page of a tier or shared rank before starting the next.
    const travel=Math.min(.62,length*.42),rest=Math.min(.12,length*.065)
    const phase=clamp((age-length+rest+travel)/travel)
    const move=phase*phase*(3-2*phase)
    if(move===1){
     for(const p of items)boardRegion(p)
     continue
    }
    // The spotlight uses the whole frame independently of the filled rows.
    const mixed=items[0].i!==items.at(-1).i,cols=Math.min(3,items.length),rows=Math.ceil(items.length/cols)
    const gap=u*.023,rowGap=u*.11
    const medal=podium(cue),hold=length-rest-travel
    const side=Math.min(w*.65,(w*.9-gap*(cols-1))/cols,(h*.85-u*(medal?.46:.28)-rowGap*(rows-1))/(1.2*rows))
    const top=(h-rows*side*1.2-(rows-1)*rowGap)/2+u*.035
    const color=tier?v.labels[i][1]:medals[i]||'#ff9aab'
    const a=ease(age/Math.min(.26,length*.18))
    c.save();c.globalAlpha=.92*a*(1-move);c.fillStyle='#201d24';c.fillRect(0,0,w,h)
    c.globalAlpha=a*(1-ease(move));c.translate(0,(1-a)*u*.035)
    if(medal)drawMedal(c,i,top,color,age,hold,a*(1-ease(move)))
    else label(tier?'Tier '+v.labels[i][0]:'#'+(i+1)+(mixed?' – #'+(items.at(-1).i+1):''),w/2,top-u*.1,u*.099,tier?'#ff9aab':color)
    items.forEach(({id},j)=>{
     const row=Math.floor(j/cols),count=Math.min(cols,items.length-row*cols)
     const startX=w/2+(j%cols-(count-1)/2)*(side+gap)-side/2
     const startY=top+row*(side*1.2+rowGap)
     const dest=items[j],mix=(from,to)=>from+(to-from)*move
     const x=mix(startX,dest.x),y=mix(startY,dest.y)
     const fw=mix(side,dest.w),fh=mix(side*1.2,dest.photoH)
     if(medal){
      const rise=1-ease(age/Math.min(.55,hold*.56))
      c.save();c.translate(x+fw/2,y+fh/2+rise*u*.052)
      c.scale(1-.09*rise,1-.09*rise);c.translate(-x-fw/2,-y-fh/2)
     }
     c.globalAlpha=a
     c.save();c.beginPath();c.roundRect(x,y,fw,fh,mix(side*.055,14));c.clip()
     const img=parts.images.get(id)
     const sw=Math.min(img.naturalWidth,img.naturalHeight*fw/fh),sh=sw*fh/fw
     c.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,x,y,fw,fh);c.restore()
     c.globalAlpha=a*(1-move);c.strokeStyle=color;c.lineWidth=medal?6:4;c.stroke()
     if(medal){
      const sweep=clamp((age/hold-.17)/.75)
      const edge=x+fw*(sweep*1.6-.3)
      const shine=c.createLinearGradient(edge-fw*.18,y,edge+fw*.18,y)
      shine.addColorStop(0,color+'00');shine.addColorStop(.5,'#fff');shine.addColorStop(1,color+'00')
      c.strokeStyle=shine;c.stroke()
     }
     c.globalAlpha=a*(1-ease(move))
     label((mixed?'#'+(dest.i+1)+'  ':'')+nickname(id),x+fw/2,y+fh+u*.05,Math.min(u*.06,fw*.17),'#fff',fw)
     // Bring in the badge and name on the moving photo, at the exact board scale on landing.
     if(move>.68){
      c.globalAlpha=ease((move-.68)/.32)
      const s=parts.scale
      c.drawImage(board,dest.x*s,dest.y*s,dest.w*s,dest.h*s,x,y,fw,fh*dest.h/dest.photoH)
     }
     if(medal)c.restore()
    })
    c.restore()
   }
  }
  if(t<opening){
   const k=.65+.35*ease(t/.6),fade=clamp((opening-t)/.36)
   c.save();c.globalAlpha=fade
   c.fillStyle='#201d24';c.fillRect(0,0,w,h)
   const glow=c.createRadialGradient(w/2,h/2,0,w/2,h/2,u*.78)
   glow.addColorStop(0,'#694352');glow.addColorStop(1,'#201d24')
   c.fillStyle=glow;c.fillRect(0,0,w,h)
   c.translate(0,(1-k)*u*.08);c.globalAlpha=fade*k
   const lines=titleLines(c,name,w*.87,u*.085)
   label('JKT48   /   OSHI SORTER',w/2,h/2-u*.15,u*.032,'#ff9aab')
   lines.forEach((line,i)=>label(line,w/2,h/2+(i-(lines.length-1)/2)*u*.074,u*(lines.length===1?.085:.064),'#fff'))
   label(tier?'TIER REVEAL':'RANKING REVEAL',w/2,h/2+u*.15,u*.049,'#ffda65')
   c.restore()
  }
  if(t>time-.25&&t<time+1.3){
   const f=(t-time+.25)/1.55
   c.save();c.globalAlpha=Math.sin(Math.PI*f)*.9
   for(let j=0;j<64;j++){
    c.save();c.translate(w*((j*.61803)%1)+Math.sin(j+f*6)*32,h*(f*1.48-(j%11)*.041))
    c.rotate(j+f*(j%2?8:-7));c.fillStyle=colors[j%colors.length]
    c.fillRect(-6,-10,12*Math.cos(j+f*9),21);c.restore()
   }
   c.restore()
  }
  c.restore()
 }
 return {width,height,duration,draw,format,pages:paged?pages:null,cues,mode:paged?'pages':grouped?'groups':parts.length>30?'fast':'classic'}
}

// Fetch only for a sound-enabled preview. Download overlaps frame encoding.
const tracks={"Bintang": {"src": "assets/bintang.7e31d65cfa79e2c2.m4a", "bytes": 479802, "fromData": 44, "endData": 473388, "start": 473504, "end": 479705, "idAt": 28, "offsetAt": 6143}, "Pijar": {"src": "assets/pijar.51f3577e45eff9bf.m4a", "bytes": 491492, "fromData": 44, "endData": 485078, "start": 485194, "end": 491395, "idAt": 28, "offsetAt": 6143}, "Senja": {"src": "assets/senja.e79f66498c43447d.m4a", "bytes": 488501, "fromData": 44, "endData": 482087, "start": 482203, "end": 488404, "idAt": 28, "offsetAt": 6143}}
async function loadMusic(signal){
 const meta=tracks[$("song").value]
 const response=await fetch(meta.src,{signal})
 if(!response.ok)throw Error('Audio')
 const data=new Uint8Array(await response.arrayBuffer())
 if(data.length!==meta.bytes)throw Error('Audio')
 return {data,meta}
}
async function movieMusic(task,signal){
 const bytes=await task
 checkJob(signal)
 if(!bytes)throw Error('Audio')
 return bytes
}
function movieAudioTrack({data,meta},offset){
 // Each AAC file has one chunk and a movie timescale of 24.
 const track=data.slice(meta.start,meta.end),view=new DataView(track.buffer)
 view.setUint32(meta.idAt,2)
 view.setUint32(meta.offsetAt,offset)
 return track
}
function packMovie(samples,description,w,h,fps,music){
 const bytes=(...a)=>new Uint8Array(a)
 const u16=n=>bytes(n>>8,n),u32=n=>bytes(n>>>24,n>>>16,n>>>8,n)
 const zeros=n=>new Uint8Array(n),ascii=s=>new TextEncoder().encode(s)
 const join=(...parts)=>{
  const out=zeros(parts.reduce((n,p)=>n+p.length,0))
  let pos=0
  for(const p of parts){out.set(p,pos);pos+=p.length}
  return out
 }
 const box=(name,...data)=>join(u32(8+data.reduce((n,p)=>n+p.length,0)),ascii(name),...data)
 const full=(name,...data)=>box(name,u32(0),...data)
 const n=samples.length,keys=samples.flatMap((s,i)=>s.key?[u32(i+1)]:[])
 const matrix=join(u32(65536),zeros(12),u32(65536),zeros(12),u32(0x40000000))
 const ftyp=box('ftyp',ascii('isom'),u32(512),ascii('isomiso2avc1mp41'))
 const mvhd=full('mvhd',zeros(8),u32(fps),u32(n),u32(65536),u16(256),zeros(10),matrix,zeros(24),u32(music?3:2))
 const tkhd=box('tkhd',u32(7),zeros(8),u32(1),zeros(4),u32(n),zeros(16),matrix,u32(w*65536),u32(h*65536))
 const mdhd=full('mdhd',zeros(8),u32(fps),u32(n),u16(0x55c4),u16(0))
 const hdlr=full('hdlr',zeros(4),ascii('vide'),zeros(12),ascii('Video'),bytes(0))
 const dinf=box('dinf',full('dref',u32(1),box('url ',u32(1))))
 const avc=box('avc1',zeros(6),u16(1),zeros(16),u16(w),u16(h),u32(72*65536),u32(72*65536),zeros(4),u16(1),zeros(32),u16(24),u16(65535),box('avcC',description))
 const tables=box('stbl',full('stsd',u32(1),avc),full('stts',u32(1),u32(n),u32(1)),
  full('stss',u32(keys.length),...keys),full('stsc',u32(1),u32(1),u32(n),u32(1)),
  full('stsz',u32(0),u32(n),...samples.map(s=>u32(s.data.length))),full('stco',u32(1),u32(ftyp.length+8)))
 const minf=box('minf',box('vmhd',u32(1),zeros(8)),dinf,tables)
 const data=samples.map(s=>s.data)
 const sound=music?movieAudioTrack(music,ftyp.length+8+data.reduce((n,d)=>n+d.length,0)):zeros(0)
 if(music)data.push(music.data.subarray(music.meta.fromData,music.meta.endData))
 const moov=box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)),sound)
 return new Blob([ftyp,u32(8+data.reduce((a,d)=>a+d.length,0)),ascii('mdat'),...data,moov],{type:'video/mp4'})
}
const nextTick=()=>new Promise(r=>setTimeout(r,0))
function checkJob(signal){if(signal.aborted)throw new DOMException('Batal','AbortError')}
async function encodeMovie(scene,c,signal,progress,music){
 const {width,height,duration}=scene,fps=24,count=fps*duration
 const config={codec:'avc1.420033',width,height,bitrate:6000000,framerate:fps,latencyMode:'realtime',avc:{format:'avc'}}
 if(!window.VideoEncoder||!(await VideoEncoder.isConfigSupported(config)).supported)throw Error('AVC')
 checkJob(signal)
 const samples=[]
 let description,failure
 const encoder=new VideoEncoder({
  output(chunk,meta){
   if(meta.decoderConfig?.description)description=new Uint8Array(meta.decoderConfig.description)
   const data=new Uint8Array(chunk.byteLength)
   chunk.copyTo(data);samples.push({key:chunk.type==='key',data,time:chunk.timestamp})
  },error(err){failure=err}
 })
 try{
  encoder.configure(config)
  for(let i=0;i<count;i++){
   checkJob(signal)
   if(failure)throw failure
   scene.draw(c,i/fps)
   const frame=new VideoFrame(c.canvas,{timestamp:Math.round(i*1e6/fps)})
   try{encoder.encode(frame,{keyFrame:i%(2*fps)===0})}finally{frame.close()}
   if(i%4===0){progress(i/count);await nextTick()}
   while(encoder.encodeQueueSize>4&&!failure){checkJob(signal);await new Promise(r=>setTimeout(r,8))}
  }
  await encoder.flush()
  checkJob(signal)
  if(!description||samples.length!==count||samples.some((s,i)=>i&&samples[i-1].time>=s.time))throw Error('AVC')
  return packMovie(samples,description,width,height,fps,music?await movieMusic(music,signal):null)
 }finally{if(encoder.state!=='closed')encoder.close()}
}
// Native recording for browsers without an offline AVC encoder.
async function recordMovie(scene,c,signal,progress,music){
 const codecs=music?['video/mp4;codecs=avc1.42E033,mp4a.40.2','video/webm;codecs=vp8,opus']:['video/mp4;codecs=avc1.42E033','video/webm;codecs=vp8']
 const type=[...codecs,'video/webm','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s))
 if(!type)throw Error('Recorder')
 const stream=c.canvas.captureStream(24)
 let ctx,source
 try{
  if(music){
   ctx=new AudioContext()
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
   source=ctx.createBufferSource()
   source.buffer=await ctx.decodeAudioData(music.data.buffer.slice(0))
   checkJob(signal)
   if(ctx.state!=='running')throw Error('Audio')
   const output=ctx.createMediaStreamDestination()
   source.connect(output)
   stream.addTrack(output.stream.getAudioTracks()[0])
  }
  const rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:6000000})
  return await new Promise((resolve,reject)=>{
   let raf,start
   const chunks=[]
   const stop=()=>{cancelAnimationFrame(raf);if(rec.state!=='inactive')rec.stop()}
   const hide=()=>{if(document.hidden){stop();reject(Error('hidden'))}}
   signal.addEventListener('abort',stop,{once:true})
   document.addEventListener('visibilitychange',hide)
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   rec.onerror=e=>{stop();reject(e.error)}
   rec.onstop=()=>{
    document.removeEventListener('visibilitychange',hide)
    signal.removeEventListener('abort',stop)
    resolve(new Blob(chunks,{type:type.split(';')[0]}))
   }
   function step(now){
    start??=now
    const t=(now-start)/1000
    scene.draw(c,t);progress(t/scene.duration)
    if(t>=scene.duration)stop()
    else raf=requestAnimationFrame(step)
   }
   scene.draw(c,0);rec.start();source?.start();raf=requestAnimationFrame(step)
  })
 }finally{ctx?.close().catch(()=>{});stream.getTracks().forEach(track=>track.stop())}
}

let scene=null,movieJob=null,movieURL=null
const player=$('moviePlayer')
// Keep playback controls outside the video layer to avoid animated overlays.
const playhead=$('playhead'),togglePlayback=$('togglePlayback')
function syncTransport(){
 if($('transport').hidden)return
 const time=Math.floor(player.currentTime||0),position=Math.round(player.currentTime*10)/10
 if(playhead.valueAsNumber!==position)playhead.value=position
 if(playhead.getAttribute('aria-valuetext')===time+' detik')return
 $('playTime').textContent=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
 playhead.setAttribute('aria-valuetext',time+' detik')
}
const expandMovie=$('expandMovie')
expandMovie.hidden=!(document.fullscreenEnabled&&player.requestFullscreen||player.webkitEnterFullscreen)
expandMovie.onclick=async()=>{
 player.controls=true
 try{
  if(document.fullscreenEnabled&&player.requestFullscreen)await player.requestFullscreen()
  else player.webkitEnterFullscreen()
 }catch{
  $('nativeControls').checked=true
  setTransport()
 }
}
player.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement!==player)setTransport()})
player.addEventListener('webkitendfullscreen',setTransport)
function setTransport(){
 const native=$('nativeControls').checked||!Number.isFinite(player.duration)||player.duration<=0
 player.controls=native
 $('transport').hidden=native
 playhead.max=native?30:player.duration
 syncTransport()
}
$('nativeControls').onchange=setTransport
playhead.oninput=()=>{player.currentTime=+playhead.value}
player.ontimeupdate=syncTransport
player.addEventListener('play',()=>{togglePlayback.textContent='Jeda'})
player.onpause=()=>{togglePlayback.textContent='Putar'}
togglePlayback.onclick=()=>{
 if(!player.paused)return player.pause()
 player.play().catch(e=>{if(e.name!=='AbortError')$('movieStatus').textContent='Video belum bisa diputar. Coba kontrol bawaan browser.'})
}
player.onclick=()=>{if(!player.controls)togglePlayback.click()}
let previewTimer,firstFrame
function clearPreviewWait(){
 if(firstFrame!=null)player.cancelVideoFrameCallback(firstFrame)
 firstFrame=null
 player.inert=false
 clearTimeout(previewTimer)
 player.oncanplaythrough=player.onloadeddata=null
}
function resetPlayer(){
 clearPreviewWait()
 stopSample()
 player.onerror=null
 player.pause()
 if(player.hasAttribute('src')){player.removeAttribute('src');player.load()}
 player.controls=false;player.hidden=true;$('previewControls').hidden=true
 if(movieURL)URL.revokeObjectURL(movieURL)
 movieURL=null;$('downloadMovie').hidden=true
}
function lockMovieSettings(busy){
 for(const el of $('exportBox').querySelectorAll('#mediaMode button,#exportOptions button,#exportOptions input,#musicOn,#song,#listenSong'))el.disabled=busy
}
function clearMovie(){
 lockMovieSettings(false)
 const previous=movieJob
 movieJob=null;previous?.abort();scene=null;resetPlayer()
 $('proof').hidden=false
 $('makeMovie').hidden=false;$('makeMovie').disabled=true
 $('movieBar').hidden=$('stopMovie').hidden=true
 for(const id of ['movieInfo','movieTitle','movieStatus'])$(id).textContent=''
}
function setupMovie(v,canvas,parts){
 scene=revealScene(v,canvas,parts,imageFormat)
 const detail=scene.pages?scene.pages.length+' halaman':scene.mode==='groups'?'Berkelompok':scene.mode==='fast'?'Klasik cepat':'Klasik'
 $('movieInfo').textContent+=' · '+detail
 const ok=!!(window.VideoEncoder&&window.VideoFrame||window.MediaRecorder&&canvas.captureStream)
 $('makeMovie').disabled=!ok
 if(!ok)$('movieStatus').textContent='Browser ini belum mendukung ekspor video. Buka HTML di Chrome atau Edge.'
}
const audition=$('audition'),song=$('song'),listen=$('listenSong')
try{const k=localStorage.getItem('oshi-song');if(Object.hasOwn(tracks,k))song.value=k}catch{}
function stopSample(){
 audition.pause()
 if(audition.hasAttribute('src'))audition.currentTime=0
 listen.textContent='Dengar'
}
player.onplay=stopSample
audition.onended=stopSample
listen.onclick=async()=>{
 if(!audition.paused)return stopSample()
 player.pause()
 audition.src=tracks[song.value].src
 listen.textContent='Berhenti'
 try{await audition.play()}catch(e){
  if(e.name!=='AbortError'){stopSample();$('movieStatus').textContent='Musik gagal diputar. Coba lagi.'}
 }
}
function changeSound(){
 stopSample()
 if(!movieURL)return
 const completedScene=scene
 clearMovie()
 $('makeMovie').disabled=false
 scene=completedScene
}
song.onchange=()=>{
 try{localStorage.setItem('oshi-song',song.value)}catch{}
 changeSound()
}
$('musicOn').onchange=()=>{$('songTools').hidden=!$('musicOn').checked;changeSound()}
$('stopMovie').onclick=()=>movieJob?.abort()
$('makeMovie').onclick=async()=>{
 if(!scene||movieJob)return
 stopSample()
 const job=movieJob=new AbortController(),signal=job.signal,clip=scene
 const canvas=document.createElement('canvas')
 canvas.width=clip.width;canvas.height=clip.height
 const c=canvas.getContext('2d',{alpha:false})
 const status=$('movieStatus'),bar=$('movieBar'),make=$('makeMovie')
 const progress=f=>{if(job===movieJob)bar.value=Math.min(99,Math.floor(f*100))}
 bar.value=0;bar.hidden=$('stopMovie').hidden=false
 lockMovieSettings(true)
 make.hidden=true
 status.textContent='Menyiapkan video… Biarkan tab ini terbuka.'
 $('moviePanel').scrollIntoView({block:'nearest'})
 $('stopMovie').focus({preventScroll:true})
 function failed(text){
  if(movieJob!==job)return
  const retry=$('moviePanel').contains(document.activeElement)
  lockMovieSettings(false)
  resetPlayer();$('proof').hidden=false;status.textContent=text
  make.hidden=false;bar.hidden=$('stopMovie').hidden=true;movieJob=null
  if(retry&&$('exportBox').open)make.focus()
 }
 try{
  const music=$('musicOn').checked?loadMusic(signal).catch(()=>null):null
  let blob
  try{blob=await encodeMovie(clip,c,signal,progress,music)}
  catch(err){
   checkJob(signal)
   if(err.message==='Audio')throw err
   const track=music?await movieMusic(music,signal):null
   checkJob(signal)
   status.textContent='Merekam video… Tetap di tab ini sampai selesai.'
   blob=await recordMovie(clip,c,signal,progress,track)
  }
  checkJob(signal)
  if(!blob.size)throw Error('Empty')
  const ext=blob.type.includes('mp4')?'mp4':'webm'
  const url=movieURL=URL.createObjectURL(blob)
  player.onerror=()=>failed('Video gagal diputar. Coba ukuran X atau Story IG.')
  let buffered=false,presented=false,shown=false
  function ready(){
   if(shown||job!==movieJob||signal.aborted||!buffered||!presented)return
   shown=true
   lockMovieSettings(false)
   const focusPlayer=document.activeElement===$('stopMovie')
   bar.hidden=$('stopMovie').hidden=true
   setTransport()
   togglePlayback.textContent='Putar'
   $('previewControls').hidden=false
   $('proof').hidden=true;player.hidden=false
   status.textContent='Video siap. Tekan putar untuk melihat hasilnya.'
   const download=$('downloadMovie')
   download.textContent='Unduh '+ext.toUpperCase()
   download.hidden=false
   download.onclick=()=>{if(movieURL===url)downloadMedia(url,ext)}
   clearPreviewWait()
   if(focusPlayer)(player.controls?player:togglePlayback).focus()
  }
  signal.addEventListener('abort',()=>failed('Pembuatan video dibatalkan.'),{once:true})
  // Present the paused first frame before enabling playback. Never autoplay or seek.
  player.inert=true
  player.oncanplaythrough=()=>{buffered=true;ready()}
  player.onloadeddata=()=>{
   if(job!==movieJob||signal.aborted||shown)return
   $('proof').hidden=true;player.hidden=false
   buffered=player.readyState>=4
   // Some browsers only deliver video callbacks after play.
   previewTimer=setTimeout(()=>{presented=buffered=true;ready()},600)
   ready()
  }
  if(player.requestVideoFrameCallback){
   firstFrame=player.requestVideoFrameCallback(()=>{presented=true;ready()})
  }else presented=true
  player.src=url;player.load()
 }catch(err){
  failed(signal.aborted?'Pembuatan video dibatalkan.':err.message==='Audio'?'Musik gagal dimuat. Coba lagi atau nonaktifkan musik latar.':$('musicOn').checked?'Video gagal dibuat. Coba lagi atau nonaktifkan musik latar.':'Video gagal dibuat. Coba lebih sedikit kartu atau gunakan ukuran X.')
 }finally{canvas.width=canvas.height=1}
}


export {clearMovie,setupMovie}
