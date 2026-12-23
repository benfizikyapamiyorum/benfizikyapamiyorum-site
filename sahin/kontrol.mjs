export const clampSteer=v=>Math.max(-1,Math.min(1,v));
export function steeringFromDrag(start,dx,width,sensitivity=1){return clampSteer(start+dx/Math.max(44,width*.62)*sensitivity);}
export function installWheel(element,{canDrive,sensitivity=()=>1,pad=element}){
 const state={value:0,raw:0,active:false,pointer:null,startX:0,startValue:0};
 const render=()=>{element.style.setProperty('--turn',`${state.value*110}deg`);element.setAttribute('aria-valuenow',String(Math.round(state.value*100)));element.classList.toggle('turning',state.active);};
 const reset=()=>{state.value=state.raw=0;state.active=false;state.pointer=null;render();};
 pad.addEventListener('pointerdown',e=>{if(!canDrive()||state.pointer!==null)return;e.preventDefault();state.pointer=e.pointerId;state.startX=e.clientX;state.startValue=state.raw;state.active=true;pad.setPointerCapture(e.pointerId);render();});
 pad.addEventListener('pointermove',e=>{if(e.pointerId!==state.pointer)return;state.raw=steeringFromDrag(state.startValue,e.clientX-state.startX,element.getBoundingClientRect().width,sensitivity());
  // Finer control near the centre, full lock still within thumb reach.
  state.value=Math.sign(state.raw)*Math.pow(Math.abs(state.raw),1.3);render();});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(name,e=>{if(e.pointerId===state.pointer)reset();});
 element.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home'].includes(e.key)||!canDrive())return;e.preventDefault();e.stopPropagation();state.active=true;state.value=state.raw=e.key==='Home'?0:clampSteer(state.raw+(e.key==='ArrowRight'?.16:-.16));render();});
 element.addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.stopPropagation();reset();}});element.addEventListener('blur',reset);
 render();return{get value(){return state.value;},get active(){return state.active;},reset};
}
