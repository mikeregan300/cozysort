import assert from 'node:assert/strict';
import {levels,fresh,choose} from './dist/model.js';
import {art} from './dist/art.js';
for (let i=0;i<levels.length;i++){
 const l=levels[i];assert.equal(new Set(l.pieces.map(p=>p.id)).size,l.pieces.length);assert.ok(l.pieces.every(p=>art[p.type]));
 let s=fresh(i),peak=0,auto=0,completions=0;
 for(const id of l.witness){assert.equal(s.remaining.at(-1),id,'Witness must select top remaining piece');const r=choose(s,id);assert.ok(r);s=r.state;peak=Math.max(peak,s.tray.length);auto+=r.transfers.length;completions+=r.completed.length;assert.notEqual(s.status,'lost');assert.equal(s.sorted+s.tray.length+s.remaining.length,l.pieces.length);}
 assert.equal(s.status,'won');assert.equal(s.sorted,l.pieces.length);assert.equal(s.remaining.length,0);assert.equal(s.tray.length,0);assert.equal(completions,l.types.length);assert.ok(auto>0);
 console.log('Level '+(i+1)+': '+l.pieces.length+' objects, winning witness passed; peak tray '+peak+', '+auto+' auto-transfers.');
 let fail=fresh(i);for(const id of l.pieces.filter(p=>!fail.active.some(t=>t.type===p.type)).slice(0,5).map(p=>p.id))fail=choose(fail,id).state;
 assert.equal(fail.status,'lost');assert.equal(choose(fail,fail.remaining[0]),null);assert.equal(fresh(i).sorted,0);
}
assert.equal(Object.keys(art).length,20);
console.log('Failure, restart, inventory conservation and object artwork checks passed.');
