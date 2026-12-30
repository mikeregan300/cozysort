// Fixed layered piles. Each pile is authored from top to bottom.
// Draw order is the reverse of a validated winning sequence, so its next piece is always on top.
const easyTypes=['mug','apple','book','phone','banana','keys','cookie','duck'];
const hardTypes=['headphones','glasses','donut','scissors','pencil','brush','car','bottle','sock','watch','controller','teddy'];
const easyPiles=[["phone","mug","mug","book"],["banana","mug","apple","book"],["keys","apple","mug","phone"],["cookie","book","apple","banana"],["apple","phone","banana","keys"],["book","keys","cookie","duck"],["duck","phone","banana","keys"],["cookie","duck","duck","cookie"]];
const hardPiles=[["scissors","headphones","headphones","pencil","brush","car"],["scissors","headphones","pencil","brush","glasses","car"],["scissors","headphones","pencil","car","donut","bottle"],["scissors","headphones","pencil","car","watch","bottle"],["pencil","glasses","glasses","bottle","sock","teddy"],["brush","glasses","controller","bottle","sock","watch"],["car","donut","donut","sock","watch","controller"],["bottle","donut","teddy","sock","watch","controller"],["scissors","brush","brush","watch","controller","teddy"],["sock","glasses","donut","controller","teddy","teddy"]];
const easyRoute=[4,5,0,0,0,0,1,1,1,1,2,2,2,2,4,3,3,3,3,4,4,5,5,6,6,6,5,6,7,7,7,7];
const hardRoute=[0,0,0,1,1,2,2,3,3,8,0,1,2,3,4,0,1,1,4,4,5,5,8,8,0,1,2,2,3,6,2,4,6,6,7,7,3,3,4,4,5,5,5,6,9,9,5,6,8,9,6,8,9,7,7,7,7,8,9,9];
const easyAnchors=[[78,77],[217,79],[316,152],[114,211],[254,257],[70,350],[194,374],[310,434]];
const hardAnchors=[[70,70],[191,72],[313,75],[111,182],[264,173],[61,286],[195,277],[321,300],[111,421],[261,427]];
function makeLevel(name,types,piles,route,anchors,hard){
 const pieces=piles.flatMap((pile,pileIndex)=>pile.map((type,depth)=>{
  const [cx,cy]=anchors[pileIndex];
  // A compact, irregular stack: offset deeper layers enough for edges to peek out.
  const turn=(pileIndex*71+depth*107+29)*Math.PI/180;
  const radius=depth===0?0:Math.min(hard?24:26,8+depth*4);
  return {id:pileIndex*10+depth,type,pile:pileIndex,depth,
   x:Math.round(cx+Math.cos(turn)*radius),y:Math.round(cy+Math.sin(turn)*radius),
   angle:((pileIndex*41+depth*57+19)%95)-47,size:(hard?106:111)+(pileIndex*13+depth*11)%17};
 }));
 const totals=Object.fromEntries(types.map(t=>[t,pieces.filter(p=>p.type===t).length]));
 const cursor=piles.map(()=>0),witness=route.map(pile=>pile*10+cursor[pile]++);
 const rank=new Map(witness.map((id,i)=>[id,i]));
 pieces.sort((a,b)=>rank.get(b.id)-rank.get(a.id));
 return {name,types,totals,pieces,witness,piles};
}
export const levels=[makeLevel('Hidden beneath',easyTypes,easyPiles,easyRoute,easyAnchors,false),makeLevel('Deep clutter',hardTypes,hardPiles,hardRoute,hardAnchors,true)];
export function isAvailable(state,id){
 if(state.status!=='playing'||!state.remaining.includes(id))return false;
 const pieces=levels[state.index].pieces,piece=pieces.find(p=>p.id===id);
 return !!piece&&!pieces.some(p=>p.pile===piece.pile&&p.depth<piece.depth&&state.remaining.includes(p.id));
}
export function fresh(index){
 const level=levels[index];
 return {index,remaining:level.pieces.map(p=>p.id),active:level.types.slice(0,3).map(type=>({type,count:0,need:level.totals[type]})),next:3,tray:[],sorted:0,status:'playing'};
}
export function choose(state,id){
 if(!isAvailable(state,id))return null;
 const level=levels[state.index],piece=level.pieces.find(p=>p.id===id);
 const next={...state,remaining:state.remaining.filter(x=>x!==id),active:state.active.map(t=>t&&({...t})),tray:[...state.tray]};
 const slot=next.active.findIndex(t=>t?.type===piece.type);
 const destination=slot<0?{kind:'tray',index:next.tray.length}:{kind:'target',index:slot};
 const completed=[],transfers=[];
 if(slot<0)next.tray.push(piece);else{next.active[slot].count++;next.sorted++;}
 // Resolve all target completions and any chain of automatic transfers before checking failure.
 for(let i=0;i<3;i++){
  while(next.active[i]&&next.active[i].count===next.active[i].need){
   completed.push(i);
   const type=level.types[next.next++];
   if(!type){next.active[i]=null;break;}
   const moved=next.tray.filter(p=>p.type===type);
   next.tray=next.tray.filter(p=>p.type!==type);
   next.active[i]={type,count:moved.length,need:level.totals[type]};
   next.sorted+=moved.length;transfers.push(...moved.map(p=>({piece:p,index:i})));
  }
 }
 if(next.sorted===level.pieces.length)next.status='won';
 else if(next.tray.length>=5)next.status='lost';
 return {state:next,destination,completed,transfers};
}
