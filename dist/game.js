import {art,picture} from './art.js';
import {levels,fresh,choose,isAvailable} from './model.js?v=2';
const $=id=>document.getElementById(id);
const board=$('board'),modal=$('modal'),content=$('modalContent');
let state=fresh(0),busy=false,epoch=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function render(){
 const level=levels[state.index],total=level.pieces.length;
 $('levelName').textContent='Level '+(state.index+1)+' · '+level.name;
 $('progressText').textContent=state.sorted+' of '+total+' sorted';
 $('progress').style.width=(state.sorted/total*100)+'%';
 for(let i=0;i<2;i++)$('dot'+(i+1)).className=i===state.index?'current':i<state.index?'done':'';
 $('targets').innerHTML=state.active.map((target,i)=>target?'<div class="target" id="target'+i+'"><strong>'+art[target.type][0]+'</strong>'+picture(target.type)+'<span class="count">'+target.count+'/'+target.need+'</span><div class="meter"><i style="width:'+target.count/target.need*100+'%"></i></div></div>':'<div class="target idle" id="target'+i+'"><span style="font-size:30px">✓</span><span>All packed</span></div>').join('');
 $('tray').innerHTML=Array.from({length:5},(_,i)=>'<div class="slot '+(state.tray[i]?'filled':'')+'" id="slot'+i+'" aria-label="'+(state.tray[i]?art[state.tray[i].type][0]:'Empty slot')+'">'+(state.tray[i]?picture(state.tray[i].type):'')+'</div>').join('');
 const free=5-state.tray.length;
 $('trayCount').textContent=free===1?'1 free slot':free+' free slots';
 $('trayPanel').className='tray-panel'+(free<=1?' danger':free===2?' warn':'');
 board.innerHTML='<defs><filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="1.8" dy="4" stdDeviation="2.5" flood-color="#57321c" flood-opacity=".34"/></filter></defs>'+level.pieces.filter(p=>state.remaining.includes(p.id)).map(p=>{const ready=isAvailable(state,p.id);return '<g class="piece '+(ready?'ready':'buried')+'" data-id="'+p.id+'" aria-label="'+art[p.type][0]+(ready?'':' — buried beneath another item')+'" role="button" tabindex="'+(ready?'0':'-1')+'" aria-disabled="'+(!ready)+'" transform="translate('+p.x+' '+p.y+') rotate('+p.angle+') scale('+(p.size/100)+') translate(-50 -50)" filter="url(#shadow)">'+art[p.type][1]+'</g>';}).join('');
 $('empty').hidden=state.remaining.length!==0;
 $('tip').textContent=free<=1?'Careful! Find a matching item before the tray fills.':'Remove top objects to uncover the buried items.';
}
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();}
function start(index){epoch++;busy=false;state=fresh(index);if(modal.open)modal.close();render();}
function finish(){
 if(state.status==='won'){
  const last=state.index===1;
  show('<div class="big">✦</div><h2>'+ (last?'Beautifully sorted!':'Nicely done!')+'</h2><p>'+ (last?'You finished both Cozy Sort levels. Thanks for trying the prototype!':'Your table is spotless. Ready for a bigger mess?')+'</p><button id="next">'+(last?'Play again':'Play level 2')+'</button><button class="secondary" id="retry">Replay this level</button>');
  $('next').onclick=()=>start(last?0:1);$('retry').onclick=()=>start(state.index);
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
board.addEventListener('click',e=>pick(e.target.closest('.piece')));
board.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e.target.closest('.piece'));}});
$('restart').onclick=()=>start(state.index);
$('help').onclick=()=>{if(busy)return;show('<div class="big">✿</div><h2>Let’s tidy up</h2><p>Collect the items shown in the three target boxes. Items buried in a pile cannot be picked up until the items above them are removed. Other items occupy the five-slot holding tray.</p><p>Finish a box to reveal a new target. Matching items in your tray are moved automatically. Keep a free slot until the table is clear!</p><button id="resume">Let’s play</button>');$('resume').onclick=()=>modal.close();};
modal.addEventListener('cancel',e=>{e.preventDefault();if(state.status==='playing')modal.close()});
render();
