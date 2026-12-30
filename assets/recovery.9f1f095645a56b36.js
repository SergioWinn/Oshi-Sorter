// Loaded only for an incompatible deployment or to resume its pending action.
const slot='oshi-recovery-v1'
export function restart(id,file,signal){
 if(signal.aborted||!id||editorReady)return false
 try{
  if(sessionStorage.getItem(slot))return false
  const state={at:Date.now(),url:location.href,id,file,drafts:[...drafts],tierMode,scope,mode,gens:[...chosen],name:$('name').value,paste:$('paste').value,archive:$('archive').value,photoStyle}
  sessionStorage.setItem(slot,JSON.stringify(state))
  location.reload()
  return true
 }catch{return false}
}
export function resume(){
 const state=JSON.parse(sessionStorage.getItem(slot))
 sessionStorage.removeItem(slot)
 if(!state||state.url!==location.href||Date.now()-state.at>120000)return false
 for(const [type,v] of state.drafts){
  if(!drafts.has(type)&&readable(v)&&draftType(isTierDraft(v))===type)drafts.set(type,v)
 }
 const select=$('scope')
 select.value=state.scope
 if(!select.value)select.value='active'
 scope=select.value
 mode=state.mode
 chosen=new Set(state.gens.filter(g=>gens.includes(g)))
 $('name').value=state.name
 $('paste').value=state.paste
 if(['kabesha','carnival'].includes(state.photoStyle))setPhotoStyle(state.photoStyle)
 $(state.tierMode?'tiers':'numbers').click()
 $('archive').value=state.archive
 if(['restore','loadLink','file'].includes(state.id))$('imports').open=true
 if(state.id==='route')navigate()
 else if(state.id==='file'&&readable(state.file))importDraft(state.file)
 else if(['go','resume','resumeTier','restore','loadLink'].includes(state.id))$(state.id).click()
 return true
}
