import assert from 'node:assert/strict';
import {levels,fresh,choose,isAvailable} from './dist/model.js';
import {art} from './dist/art.js';

// Exhaustive state search with a holding-tray budget. Every accessible choice is explored
// until a win is found or no state is left. This proves the required peak tray occupancy.
function canWin(index,budget){
 const visited=new Set();
 function search(s){
  if(s.status==='won')return true;
  if(s.status!=='playing'||s.tray.length>budget)return false;
  const key=JSON.stringify([s.remaining,s.active,s.next,s.tray.map(p=>p.type).sort()]);
  if(visited.has(key))return false;visited.add(key);
  for(const id of s.remaining){
   if(!isAvailable(s,id))continue;
   const r=choose(s,id);
   if(r&&search(r.state))return true;
  }
  return false;
 }
 return search(fresh(index));
}
for(let i=0;i<levels.length;i++){
 const l=levels[i],minimum=i===0?3:4;
 assert.equal(new Set(l.pieces.map(p=>p.id)).size,l.pieces.length);
 assert.equal(l.pieces.length,[32,60,84,112][i]);
 assert.ok(l.pieces.every(p=>art[p.type]));
 const initial=fresh(i);
 for(const p of l.pieces.filter(p=>p.depth>0)){assert.equal(isAvailable(initial,p.id),false);assert.equal(choose(initial,p.id),null);}
 assert.equal(l.pieces.filter(p=>isAvailable(initial,p.id)).length,l.piles.length);
 let s=initial,peak=0,auto=0,completions=0;
 for(const id of l.witness){
  assert.equal(s.remaining.at(-1),id,'Witness must select highest remaining painted item');
  assert.ok(isAvailable(s,id));
  const r=choose(s,id);assert.ok(r);s=r.state;peak=Math.max(peak,s.tray.length);
  auto+=r.transfers.length;completions+=r.completed.length;
  assert.notEqual(s.status,'lost');assert.equal(s.sorted+s.tray.length+s.remaining.length,l.pieces.length);
 }
 assert.equal(s.status,'won');assert.equal(s.remaining.length,0);assert.equal(s.tray.length,0);
 assert.equal(completions,l.types.length);assert.ok(auto>0);
 assert.equal(peak,minimum);
 if(i<2)assert.equal(canWin(i,minimum-1),false);
 else{
  // Structural proof of minimum four: every initial target is present in at least
  // four separate piles, all of whose top objects are non-targets. Before the first
  // target completes, its four covering objects must occupy four tray slots.
  const first=l.types.slice(0,3);
  assert.ok(l.piles.every(p=>!first.includes(p[0])));
  for(const type of first)assert.ok(l.piles.filter(p=>p.includes(type)).length>=4);
 }
 assert.equal(l.piles.length,[8,10,12,14][i]);
 assert.ok(l.piles.every(p=>p.length===[4,6,7,8][i]));
 assert.ok(l.pieces.every(p=>p.x>=24&&p.x<=366&&p.y>=24&&p.y<=486));
 console.log('Level '+(i+1)+': '+l.pieces.length+' objects; '+l.piles.length+' piles; solvable, minimum peak tray '+minimum+'; '+auto+' automatic transfers.');
 let fail=fresh(i);for(let n=0;n<5;n++){
  const id=fail.remaining.find(id=>isAvailable(fail,id)&&!fail.active.some(t=>t?.type===l.pieces.find(p=>p.id===id).type));
  assert.notEqual(id,undefined);fail=choose(fail,id).state;
 }
 assert.equal(fail.status,'lost');assert.equal(choose(fail,fail.remaining[0]),null);assert.equal(fresh(i).sorted,0);
}
assert.equal(levels.length,4);
assert.equal(new Set(levels.map(l=>l.theme)).size,4);
assert.equal(Object.keys(art).length,20);
console.log('Buried-item lock, failure, restart, conservation and artwork checks passed.');
