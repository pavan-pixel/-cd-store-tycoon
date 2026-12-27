import test from 'node:test';
import assert from 'node:assert/strict';
import { StoreBusiness } from '../src/business.js';
function setup(){
 const data=new Map();
 globalThis.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
 return new StoreBusiness();
}
test('starts with ₹5,000 and empty inventory',()=>{const b=setup();assert.equal(b.cash,5000);assert.equal(b.ready,false)});
test('restock deducts cost and adds stock',()=>{const b=setup();const r=b.restock('music-cd',5);assert.equal(r.ok,true);assert.equal(b.cash,4400);assert.equal(b.state.inventory[0].stock,5)});
test('rejects stock purchase that exceeds available cash',()=>{const b=setup();const r=b.restock('retro-game',20);assert.equal(r.ok,false);assert.equal(b.cash,5000)});
test('cannot open shop without stock',()=>{const b=setup();assert.equal(b.open().ok,false)});
test('open shop sells an item and records gross profit',()=>{const b=setup();b.restock('music-cd',2);assert.equal(b.open().ok,true);const sale=b.sell();assert.ok(sale);assert.equal(b.state.inventory[0].stock,1);assert.equal(b.state.cash,5000-240+220);assert.equal(b.state.totalProfit,100);assert.equal(b.state.customersServed,1)});
test('inventory and sales persist across instances',()=>{const b=setup();b.restock('movie-disc',3);const next=new StoreBusiness();assert.equal(next.state.inventory[1].stock,3);assert.equal(next.cash,4730)});

test('selling price cannot fall below cost or exceed five times cost',()=>{const b=setup();assert.equal(b.setPrice('music-cd',100),false);assert.equal(b.setPrice('music-cd',1100),false);assert.equal(b.setPrice('music-cd',280),true);assert.equal(b.state.inventory[0].price,280)});
test('closing a day reports performance and advances the day',()=>{const b=setup();b.restock('music-cd',2);b.open();b.sell();const report=b.close();assert.equal(report.day,1);assert.equal(report.customers,1);assert.equal(report.revenue,220);assert.equal(report.grossProfit,100);assert.equal(report.operatingCost,310);assert.equal(report.netProfit,-210);assert.equal(report.cash,b.cash);assert.equal(b.state.day,2);assert.equal(b.state.opened,false)});

test('suspending an empty shop does not advance the business day',()=>{const b=setup();b.restock('music-cd',1);b.open();b.sell();b.suspend();assert.equal(b.state.opened,false);assert.equal(b.state.day,1);assert.equal(b.state.lastDayReport,undefined)});

test('daily close charges rent and electricity once',()=>{const b=setup();const before=b.cash;const report=b.close();assert.equal(b.cash,before-310);assert.equal(report.operatingCost,310);assert.equal(b.state.expenses.at(-1).type,'operating')});

test('customers with insufficient budgets do not buy overpriced stock',()=>{const b=setup();b.restock('music-cd',2);b.open();const sale=b.sell({budget:150});assert.equal(sale.declined,true);assert.equal(b.state.inventory[0].stock,2);assert.equal(b.state.cash,4760);assert.equal(b.state.customersServed,0)});
test('customers can buy items within their budget',()=>{const b=setup();b.restock('movie-disc',2);b.open();const sale=b.sell({budget:200});assert.equal(sale.item,'Movie discs');assert.equal(b.state.inventory[1].stock,1)});
