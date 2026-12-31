import {art,picture} from './art.js';
import {levels,fresh,choose,isAvailable} from './model.js?v=4';
import {viewport,clampCamera,centerOn,dragCamera} from './camera.js?v=4';
import {roomArt} from './room.js?v=4';
const $=id=>document.getElementById(id);
const board=$('board'),modal=$('modal'),content=$('modalContent');
let state=fresh(0),busy=false,epoch=0;
const completedLevels=new Set();
let camera={x:0,y:0},view={width:390,height:510},gesture=null,hints=2;
function room(){return levels[state.index].room;}
function updateCamera(){
 const area=room();
 if(!area){board.setAttribute('viewBox','0 0 390 510');$('roomControls').hidden=true;return;}
 $('roomControls').hidden=false;
 const rect=board.getBoundingClientRect();view=viewport(area,rect.width,rect.height);
 camera=clampCamera(area,view,camera.x,camera.y);
 board.setAttribute('viewBox',[camera.x,camera.y,view.width,view.height].join(' '));
 const map=$('mapWindow');map.setAttribute('x',camera.x);map.setAttribute('y',camera.y);
 map.setAttribute('width',view.width);map.setAttribute('height',view.height);
}
function setCamera(x,y){if(!room())return;camera=clampCamera(room(),view,x,y);updateCamera();}
function focusRoomPiece(piece){if(!room())return;camera=centerOn(room(),view,piece.x,piece.y);updateCamera();}
function updateHint(){const button=$('hint');button.textContent='Find · '+hints;button.disabled=hints===0;}
function showHint(){
 if(!room()||busy||modal.open||state.status!=='playing'||hints<=0)return;
 const remaining=levels[state.index].pieces.filter(p=>state.remaining.includes(p.id));
 const wanted=new Set(state.active.filter(Boolean).map(t=>t.type));
 const targets=remaining.filter(p=>wanted.has(p.type));
 if(!targets.length)return;
 const distance=p=>Math.hypot(p.x-camera.x-view.width/2,p.y-camera.y-view.height/2);
 let target=targets.filter(p=>isAvailable(state,p.id)).sort((a,b)=>distance(a)-distance(b))[0],blocker=false;
 if(!target){
  const buried=targets.sort((a,b)=>distance(a)-distance(b))[0];
  target=remaining.filter(p=>p.pile===buried.pile&&isAvailable(state,p.id))[0];blocker=true;
 }
 if(!target)return;
 hints--;updateHint();focusRoomPiece(target);
 board.querySelectorAll('.hinted').forEach(el=>el.classList.remove('hinted'));
 const element=board.querySelector('[data-id="'+target.id+'"]');element?.classList.add('hinted');
 $('tip').textContent=blocker?'Try moving the highlighted object to uncover a target.':'Found a matching '+art[target.type][0].toLowerCase()+'!';
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function render(){
 const level=levels[state.index],total=level.pieces.length;
 board.closest('.board-wrap').dataset.theme=level.theme;
 document.querySelector('.game').dataset.theme=level.theme;
 $('levelName').textContent='Level '+(state.index+1)+' · '+level.name;
 $('progressText').textContent=state.sorted+' of '+total+' sorted';
 $('progress').style.width=(state.sorted/total*100)+'%';
 for(let i=0;i<levels.length;i++){
  const button=$('dot'+(i+1));
  button.className=i===state.index?'current':completedLevels.has(i)?'done':'';
  if(i===state.index)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
 }
 $('targets').innerHTML=state.active.map((target,i)=>target?'<div class="target" id="target'+i+'"><strong>'+art[target.type][0]+'</strong>'+picture(target.type)+'<span class="count">'+target.count+'/'+target.need+'</span><div class="meter"><i style="width:'+target.count/target.need*100+'%"></i></div></div>':'<div class="target idle" id="target'+i+'"><span style="font-size:30px">✓</span><span>All packed</span></div>').join('');
 $('tray').innerHTML=Array.from({length:5},(_,i)=>'<div class="slot '+(state.tray[i]?'filled':'')+'" id="slot'+i+'" aria-label="'+(state.tray[i]?art[state.tray[i].type][0]:'Empty slot')+'">'+(state.tray[i]?picture(state.tray[i].type):'')+'</div>').join('');
 const free=5-state.tray.length;
 $('trayCount').textContent=free===1?'1 free slot':free+' free slots';
 $('trayPanel').className='tray-panel'+(free<=1?' danger':free===2?' warn':'');
 board.innerHTML='<defs><filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="1.8" dy="4" stdDeviation="2.5" flood-color="#57321c" flood-opacity=".34"/></filter></defs>'+(level.room?roomArt:'')+level.pieces.filter(p=>state.remaining.includes(p.id)).map(p=>{const ready=isAvailable(state,p.id);return '<g class="piece '+(ready?'ready':'buried')+'" data-id="'+p.id+'" aria-label="'+art[p.type][0]+(ready?'':' — buried beneath another item')+'" role="button" tabindex="'+(ready?'0':'-1')+'" aria-disabled="'+(!ready)+'" transform="translate('+p.x+' '+p.y+') rotate('+p.angle+') scale('+(p.size/100)+') translate(-50 -50)" filter="url(#shadow)">'+art[p.type][1]+'</g>';}).join('');
 $('empty').hidden=state.remaining.length!==0;
 $('tip').textContent=free<=1?'Careful! Find a matching item before the tray fills.':(level.room?'Drag to explore the room. Tap objects to collect.':'Remove top objects to uncover the buried items.');
 updateCamera();updateHint();
}
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();}
function start(index){epoch++;busy=false;gesture=null;camera={x:0,y:0};hints=2;state=fresh(index);if(modal.open)modal.close();render();}
function finish(){
 if(state.status==='won'){
  completedLevels.add(state.index);
  const last=state.index===levels.length-1;
  show('<div class="big">✦</div><h2>'+ (last?'Beautifully sorted!':'Nicely done!')+'</h2><p>'+ (last?'You finished the final Cozy Sort level. Great work!':'Your space is spotless. Ready for the next room?')+'</p><button id="next">'+(last?'Play again':'Play level '+(state.index+2))+'</button><button class="secondary" id="retry">Replay this level</button>');
  $('dot'+(state.index+1)).classList.add('done');
  $('next').onclick=()=>start(last?0:state.index+1);$('retry').onclick=()=>start(state.index);
 }else if(state.status==='lost'){
  show('<div class="big" style="color:#db916b">!</div><h2>Tray is full</h2><p>All five holding slots are occupied. Try collecting matching items first to keep some space free.</p><button id="retry">Try again</button>'+(state.index?'<button class="secondary" id="back">Back to level 1</button>':''));
  $('retry').onclick=()=>start(state.index);if($('back'))$('back').onclick=()=>start(0);
 }
}
function fly(type,from,to){
 if(!from||!to||reduced)return Promise.resolve();
 const rect=from.getBoundingClientRect(),dest=to.getBoundingClientRect();
 const node=document.createElement('div');node.className='fly';node.innerHTML=picture(type);const size=Math.max(30,Math.min(100,Math.max(rect.width,rect.height)));
 Object.assign(node.style,{left:(rect.left+rect.width/2-size/2)+'px',top:(rect.top+rect.height/2-size/2)+'px',width:size+'px',height:size+'px'});document.body.append(node);
 const dx=dest.left+dest.width/2-(rect.left+rect.width/2),dy=dest.top+dest.height/2-(rect.top+rect.height/2);
 return new Promise(resolve=>{requestAnimationFrame(()=>requestAnimationFrame(()=>{node.style.transform='translate('+dx+'px,'+dy+'px) scale(.38)';node.style.opacity='.35';}));setTimeout(()=>{node.remove();resolve()},210)});
}
async function pick(pieceEl){
 if(busy||modal.open||!pieceEl)return;
 const id=Number(pieceEl.dataset.id);
 if(!isAvailable(state,id)){
  $('tip').textContent='Buried! Remove the items on top of this pile first.';
  pieceEl.classList.remove('blocked-feedback');void pieceEl.getBoundingClientRect();pieceEl.classList.add('blocked-feedback');
  return;
 }
 const result=choose(state,id);if(!result)return;
 const mark=epoch;busy=true;const piece=levels[state.index].pieces.find(p=>p.id===id);
 const dest=$(result.destination.kind==='target'?'target'+result.destination.index:'slot'+result.destination.index);
 const animation=fly(piece.type,pieceEl,dest);pieceEl.style.visibility='hidden';
 await animation;if(mark!==epoch)return;
 // Animate existing tray objects as they automatically move into the newly activated target.
 const transfers=result.transfers.map(t=>({type:t.piece.type,source:state.tray.findIndex(p=>p.id===t.piece.id),target:t.index})).filter(t=>t.source>=0);
 state=result.state;
 const flights=transfers.map(t=>fly(t.type,$('slot'+t.source),$('target'+t.target)));
 render();result.completed.forEach(i=>$('target'+i)?.classList.add('complete'));
 await Promise.all(flights);if(mark!==epoch)return;
 busy=false;finish();
}
// Tap collects; a drag exceeding 8 CSS pixels pans instead, including when started on an object.
board.addEventListener('pointerdown',e=>{
 if(!room()||busy||modal.open||!e.isPrimary||e.button!==0)return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,start:{...camera},moved:false,piece:e.target.closest('.piece'),epoch};
 try{board.setPointerCapture(e.pointerId);}catch{}
});
board.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId||!room()||gesture.epoch!==epoch)return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
 if(!gesture.moved&&Math.hypot(dx,dy)<8)return;
 gesture.moved=true;const rect=board.getBoundingClientRect();
 camera=dragCamera(room(),view,gesture.start,dx,dy,rect.width,rect.height);updateCamera();
});
board.addEventListener('pointerup',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const ended=gesture;gesture=null;
 if(ended.epoch===epoch&&!ended.moved&&Math.hypot(e.clientX-ended.x,e.clientY-ended.y)<8)pick(ended.piece);
});
board.addEventListener('pointercancel',()=>{gesture=null;});
board.addEventListener('lostpointercapture',()=>{gesture=null;});
board.addEventListener('click',e=>{if(!room())pick(e.target.closest('.piece'));});
board.addEventListener('wheel',e=>{
 if(!room())return;e.preventDefault();const rect=board.getBoundingClientRect();
 let dx=e.deltaX,dy=e.deltaY;if(e.shiftKey&&!dx){dx=dy;dy=0;}const unit=e.deltaMode===1?16:e.deltaMode===2?rect.height:1;
 setCamera(camera.x+dx*unit*view.width/Math.max(1,rect.width),camera.y+dy*unit*view.height/Math.max(1,rect.height));
},{passive:false});
$('roomMap').addEventListener('click',e=>{
 if(!room()||busy)return;const rect=$('mapSvg').getBoundingClientRect();
 if(e.detail===0){camera={x:0,y:0};updateCamera();return;}
 const x=(e.clientX-rect.left)/rect.width*room().width,y=(e.clientY-rect.top)/rect.height*room().height;
 camera=centerOn(room(),view,x,y);updateCamera();
});
$('hint').onclick=showHint;
if(typeof ResizeObserver==='function')new ResizeObserver(updateCamera).observe(board);
else window.addEventListener('resize',updateCamera);

board.addEventListener('keydown',e=>{
 if(room()&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();setCamera(camera.x+(e.key==='ArrowRight'?90:e.key==='ArrowLeft'?-90:0),camera.y+(e.key==='ArrowDown'?90:e.key==='ArrowUp'?-90:0));return;
 }
 if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e.target.closest('.piece'));}
});
$('restart').onclick=()=>start(state.index);
for(let i=0;i<levels.length;i++)$('dot'+(i+1)).onclick=()=>{if(!busy&&state.index!==i)start(i);};
$('help').onclick=()=>{if(busy)return;show('<div class="big">✿</div><h2>Let’s tidy up</h2><p>Collect the items shown in the three target boxes. Items buried in a pile cannot be picked up until the items above them are removed. Other items occupy the five-slot holding tray.</p><p>Finish a box to reveal a new target. Matching items in your tray are moved automatically. Keep a free slot until the table is clear! Tap any level number to test a different room. In Level 1, drag the room in any direction, tap the map to jump around, or use one of two free Find hints.</p><button id="resume">Let’s play</button>');$('resume').onclick=()=>modal.close();};
modal.addEventListener('cancel',e=>{e.preventDefault();if(state.status==='playing')modal.close()});
render();
