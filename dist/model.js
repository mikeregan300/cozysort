// Two fixed, reproducible level layouts, authored with a top-down winning witness.
// A piece later in the draw array is visually higher than earlier pieces.
const easyTypes=['mug','apple','book','phone','banana','keys','cookie','duck'];
const hardTypes=['headphones','glasses','donut','scissors','pencil','brush','car','bottle','sock','watch','controller','teddy'];
const easyPick='mug apple book mug apple phone book mug apple book phone banana keys phone banana cookie keys banana keys cookie duck cookie duck duck'.split(' ');
const hardPick='pencil headphones donut glasses headphones scissors glasses donut brush headphones donut glasses headphones scissors donut glasses pencil brush scissors car pencil scissors bottle pencil brush car brush sock bottle car teddy bottle car sock watch bottle controller sock watch teddy sock controller watch teddy controller watch teddy controller teddy controller'.split(' ');
const easyPositions=[[65,62],[177,73],[290,55],[112,142],[242,121],[332,149],[43,198],[159,213],[288,209],[81,280],[207,266],[340,278],[41,360],[144,347],[264,349],[335,407],[72,442],[183,442],[274,456],[100,103],[252,170],[139,305],[318,328],[209,404]];
const hardPositions=[[51,51],[124,65],[202,47],[278,64],[343,50],[80,112],[167,113],[247,109],[326,126],[48,163],[120,175],[208,160],[285,177],[345,192],[76,232],[165,232],[245,227],[322,254],[47,284],[127,295],[212,284],[288,311],[346,321],[81,349],[168,354],[250,359],[324,384],[49,410],[121,419],[202,411],[278,433],[345,457],[77,469],[167,468],[243,473],[100,82],[237,82],[300,113],[87,186],[182,192],[263,208],[58,255],[151,261],[231,309],[319,299],[90,380],[182,386],[270,396],[116,458],[295,470]];
function makeLevel(name,types,pick,positions,hard){
 const totals=Object.fromEntries(types.map(t=>[t,pick.filter(p=>p===t).length]));
 // Scatter the fixed pick sequence across the fixed scene, rather than collecting rows in order.
 const perm=hard?17:7;
 const pieces=pick.map((type,i)=>{const [x,y]=positions[(i*perm)%positions.length];return {id:i,type,x,y,angle:((i*53+17)%81)-40,size:hard?77+(i*13%20):80+(i*11%18)};}).reverse();
 return {name,types,totals,pieces,witness:pick.map((_,i)=>i)};
}
export const levels=[makeLevel('A little tidy-up',easyTypes,easyPick,easyPositions,false),makeLevel('The big messy table',hardTypes,hardPick,hardPositions,true)];
export function fresh(index){
 const level=levels[index];
 return {index,remaining:level.pieces.map(p=>p.id),active:level.types.slice(0,3).map(type=>({type,count:0,need:level.totals[type]})),next:3,tray:[],sorted:0,status:'playing'};
}
export function choose(state,id){
 if(state.status!=='playing'||!state.remaining.includes(id))return null;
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
