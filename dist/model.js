// Fixed layered piles. Each pile is authored from top to bottom.
// Draw order is the reverse of a validated winning sequence, so its next piece is always on top.
const easyTypes=["mug","apple","book","phone","banana","keys","cookie","duck","bottle","glasses"];
const hardTypes=['headphones','glasses','donut','scissors','pencil','brush','car','bottle','sock','watch','controller','teddy'];
const easyPiles=[["banana","duck","glasses"],["phone","book"],["phone","glasses","banana","keys"],["banana"],["duck","book","bottle"],["glasses","duck","apple","cookie"],["phone","bottle"],["apple","banana","duck"],["cookie","mug","apple","keys"],["banana","mug"],["apple","glasses","mug"],["mug","bottle","bottle"],["phone","book"],["duck","mug","cookie"],["keys","keys","bottle"],["cookie","apple","phone","cookie"],["book","glasses"],["book","keys"]];
const hardPiles=[["scissors","headphones","headphones","pencil","brush","car"],["scissors","headphones","pencil","brush","glasses","car"],["scissors","headphones","pencil","car","donut","bottle"],["scissors","headphones","pencil","car","watch","bottle"],["pencil","glasses","glasses","bottle","sock","teddy"],["brush","glasses","controller","bottle","sock","watch"],["car","donut","donut","sock","watch","controller"],["bottle","donut","teddy","sock","watch","controller"],["scissors","brush","brush","watch","controller","teddy"],["sock","glasses","donut","controller","teddy","teddy"]];
const easyRoute=[7,10,11,16,17,0,1,1,4,4,12,12,2,6,2,15,15,15,2,3,7,9,2,9,14,14,17,8,8,8,8,15,5,5,5,0,5,7,13,4,6,11,11,13,13,0,10,10,14,16];
const hardRoute=[0,0,0,1,1,2,2,3,3,8,0,1,2,3,4,0,1,1,4,4,5,5,8,8,0,1,2,2,3,6,2,4,6,6,7,7,3,3,4,4,5,5,5,6,9,9,5,6,8,9,6,8,9,7,7,7,7,8,9,9];
const easyAnchors=[[150,145],[400,140],[698,152],[817,290],[143,395],[360,325],[628,368],[778,506],[110,620],[290,566],[475,596],[640,675],[815,788],[145,855],[355,849],[520,920],[726,1005],[300,1104]];
const hardAnchors=[[70,70],[191,72],[313,75],[111,182],[264,173],[61,286],[195,277],[321,300],[111,421],[261,427]];
const studioTypes=["mug","apple","cookie","book","phone","keys","banana","duck","bottle","car","pencil","glasses","donut","watch"];
const playroomTypes=["controller","teddy","headphones","phone","watch","glasses","sock","brush","scissors","pencil","book","duck","bottle","car","donut","apple"];
const studioPiles=[["book","mug","mug","apple","cookie","book","phone"],["phone","mug","mug","apple","apple","cookie","book"],["keys","mug","apple","apple","cookie","cookie","phone"],["banana","mug","apple","cookie","cookie","book","phone"],["book","car","pencil","book","phone","keys","banana"],["phone","keys","banana","duck","bottle","car","glasses"],["keys","keys","banana","banana","duck","bottle","glasses"],["duck","watch","duck","bottle","car","pencil","glasses"],["bottle","keys","banana","duck","bottle","pencil","donut"],["car","watch","donut","car","pencil","glasses","donut"],["pencil","duck","bottle","car","pencil","glasses","donut"],["glasses","donut","donut","watch","watch","watch","watch"]];
const playroomPiles=[["phone","controller","controller","teddy","headphones","headphones","phone","watch"],["watch","controller","controller","teddy","teddy","headphones","phone","watch"],["glasses","controller","controller","teddy","teddy","headphones","headphones","phone"],["sock","controller","teddy","teddy","headphones","headphones","phone","watch"],["phone","pencil","book","duck","phone","watch","glasses","sock"],["watch","glasses","sock","brush","scissors","pencil","bottle","car"],["glasses","glasses","sock","brush","scissors","book","bottle","car"],["brush","watch","glasses","sock","brush","book","bottle","donut"],["scissors","glasses","sock","brush","scissors","duck","bottle","donut"],["pencil","sock","brush","scissors","pencil","duck","bottle","donut"],["book","duck","brush","scissors","pencil","duck","bottle","donut"],["duck","donut","scissors","pencil","book","apple","car","apple"],["bottle","car","donut","pencil","book","apple","car","apple"],["car","book","apple","donut","duck","apple","car","apple"]];
const studioRoute=[0,1,2,3,0,1,2,3,0,1,1,2,3,0,1,2,2,3,0,1,2,3,4,4,4,4,0,3,1,5,4,0,2,3,6,8,8,5,4,6,6,8,5,4,6,7,10,7,10,7,5,8,6,10,7,5,8,6,9,9,9,9,10,7,5,9,10,7,8,11,9,10,5,6,7,11,8,9,10,11,11,11,11,11];
const playroomRoute=[0,1,2,3,0,1,2,3,0,1,2,1,2,3,0,1,2,3,2,3,0,1,2,3,0,4,4,4,4,4,0,1,3,2,5,7,7,4,0,1,3,6,8,5,8,7,4,6,9,9,8,5,6,7,4,10,10,9,10,8,5,6,7,11,11,11,9,10,6,8,5,12,12,12,11,12,9,10,5,13,13,11,12,6,7,13,13,13,8,9,10,11,12,13,5,6,7,8,9,10,11,12,13,5,6,7,8,9,10,13,11,12];
const studioAnchors=[[65,68],[194,75],[322,68],[87,188],[224,185],[329,190],[53,306],[184,300],[315,308],[75,428],[205,424],[321,437]];
const playroomAnchors=[[66,64],[194,62],[320,69],[49,177],[145,174],[244,180],[341,174],[73,296],[197,299],[319,291],[50,423],[145,432],[242,421],[337,430]];
function makeLevel(name,types,piles,route,anchors,hard,theme,baseSize=hard?106:111){
 const pieces=piles.flatMap((pile,pileIndex)=>pile.map((type,depth)=>{
  const [cx,cy]=anchors[pileIndex];
  // A compact, irregular stack: offset deeper layers enough for edges to peek out.
  const turn=(pileIndex*71+depth*107+29)*Math.PI/180;
  const radius=depth===0?0:Math.min(hard?24:26,8+depth*4);
  return {id:pileIndex*10+depth,type,pile:pileIndex,depth,
   x:Math.round(cx+Math.cos(turn)*radius),y:Math.round(cy+Math.sin(turn)*radius),
   angle:((pileIndex*41+depth*57+19)%95)-47,size:baseSize+(pileIndex*13+depth*11)%17};
 }));
 const totals=Object.fromEntries(types.map(t=>[t,pieces.filter(p=>p.type===t).length]));
 const cursor=piles.map(()=>0),witness=route.map(pile=>pile*10+cursor[pile]++);
 const rank=new Map(witness.map((id,i)=>[id,i]));
 pieces.sort((a,b)=>rank.get(b.id)-rank.get(a.id));
 return {name,theme,types,totals,pieces,witness,piles};
}
export const levels=[
 {...makeLevel('Sunny apartment',easyTypes,easyPiles,easyRoute,easyAnchors,false,'apartment',78),room:{width:900,height:1200}},
 makeLevel('Cozy study',hardTypes,hardPiles,hardRoute,hardAnchors,true,'study'),
 makeLevel('Marble island',studioTypes,studioPiles,studioRoute,studioAnchors,true,'marble',96),
 makeLevel('Playroom rug',playroomTypes,playroomPiles,playroomRoute,playroomAnchors,true,'rug',88)
];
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
