import assert from 'node:assert/strict';import {makeBattle,stepBattle,getCounts,snapshot,ARMIES} from '../src/sim.js';
let b=makeBattle({count:1000,left:ARMIES[0],right:ARMIES[1],seed:42,rules:{morale:true}});assert.equal(b.soldiers.length,1000);assert.deepEqual(getCounts(b),[500,500]);let start=performance.now();for(let i=0;i<300;i++)stepBattle(b,1/30);let ms=performance.now()-start;assert.equal(b.tick,300);assert.ok(b.soldiers.every(s=>Number.isFinite(s.x)&&Number.isFinite(s.y)));assert.ok(b.kills[0]+b.kills[1]>0);assert.equal(snapshot(b).soldiers.length,1000);console.log(JSON.stringify({soldiers:1000,steps:300,simulatedSeconds:10,wallMs:Math.round(ms),kills:b.kills,alive:getCounts(b)}));console.log('Simulation tests passed.');

const {applyHit}=await import('../src/sim.js');
for (const zone of ['head','torso','arm','leg']) {
 let target={hp:100,wounds:0};let fatal=applyHit(target,zone,20);
 assert.equal(fatal,zone==='head');assert.ok(target.wounds);
 if(zone!=='head')assert.ok(target.hp<100&&target.hp>0);
}
assert.throws(()=>applyHit({hp:100},'foot',10));
let injured=makeBattle({count:2,seed:12,rules:{morale:false}});injured.soldiers[0].wounds=8;injured.soldiers[1].wounds=4;injured.soldiers[1].hp=0;injured.soldiers[1].alive=false;
let frame=snapshot(injured);assert.equal(frame.soldiers[0][4],8);assert.equal(frame.soldiers[1][4],4);assert.equal(frame.soldiers[1][2],0);assert.equal(frame.soldiers.length,2);
console.log('Injury zones, fatal head hits, and persistent body frame state passed.');
let healthy=makeBattle({count:2,seed:17,rules:{morale:false}}),limping=makeBattle({count:2,seed:17,rules:{morale:false}});limping.soldiers[0].wounds=8;
let x=healthy.soldiers[0].x;stepBattle(healthy,.1,{id:0,right:true});stepBattle(limping,.1,{id:0,right:true});assert.ok(limping.soldiers[0].x-x<(healthy.soldiers[0].x-x)*.5);console.log('Leg wounds reduce controlled movement speed.');
