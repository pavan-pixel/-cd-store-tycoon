const SAVE_KEY='pixel-disc-save-v1';
const CATALOG=[
 {id:'music-cd',name:'Music CDs',cost:120,price:220,stock:0,capacity:30,colour:0xb77b42},
 {id:'movie-disc',name:'Movie discs',cost:90,price:180,stock:0,capacity:30,colour:0x567c9b},
 {id:'retro-game',name:'Retro games',cost:260,price:450,stock:0,capacity:20,colour:0x7c8057}
];
const clone=o=>JSON.parse(JSON.stringify(o));
export class StoreBusiness{
 constructor(){
  const saved=this.load();
  this.state=saved||{cash:5000,day:1,opened:false,reputation:10,inventory:clone(CATALOG),sales:[],expenses:[],totalRevenue:0,totalProfit:0,customersServed:0,chapter:1,restocked:false};
 }
 load(){try{const raw=localStorage.getItem(SAVE_KEY);return raw?JSON.parse(raw):null}catch{return null}}
 save(){localStorage.setItem(SAVE_KEY,JSON.stringify(this.state))}
 get cash(){return this.state.cash}
 get ready(){return this.state.inventory.some(p=>p.stock>0)}
 restock(id,qty){
  const p=this.state.inventory.find(x=>x.id===id);qty=Math.max(0,Math.floor(qty));
  if(!p||!qty)return {ok:false,message:'Choose a valid stock quantity.'};
  const amount=p.cost*qty;if(p.stock+qty>p.capacity)return {ok:false,message:'Not enough shelf space.'};
  if(amount>this.state.cash)return {ok:false,message:'Not enough cash. Reduce the order quantity.'};
  this.state.cash-=amount;p.stock+=qty;this.state.restocked=true;this.state.expenses.push({day:this.state.day,type:'stock',amount,label:'Stock purchase: '+p.name});this.save();
  return {ok:true,message:'Purchased '+qty+' '+p.name+'.'};
 }
 open(){if(!this.ready)return {ok:false,message:'Buy some stock before opening.'};this.state.opened=true;this.save();return {ok:true,message:'The shop is open. Customers can now visit.'}}
 sell(customer={budget:650}){
  if(!this.state.opened)return null;
  const stocked=this.state.inventory.filter(p=>p.stock>0);if(!stocked.length){this.state.opened=false;this.save();return {outOfStock:true}}
  const available=stocked.filter(p=>p.price<=Number(customer.budget??650));if(!available.length)return {declined:true,reason:'budget'};
  const p=available[Math.floor(Math.random()*available.length)],profit=p.price-p.cost;p.stock--;this.state.cash+=p.price;this.state.totalRevenue+=p.price;this.state.totalProfit+=profit;this.state.customersServed++;this.state.reputation=Math.min(100,this.state.reputation+.35);
  const sale={day:this.state.day,item:p.name,amount:p.price,profit,time:new Date().toISOString()};this.state.sales.push(sale);if(this.state.sales.length>100)this.state.sales.shift();this.save();return sale;
 }
 setPrice(id,price){const p=this.state.inventory.find(x=>x.id===id);if(!p)return false;const v=Math.floor(Number(price));if(!Number.isFinite(v)||v<p.cost||v>p.cost*5)return false;p.price=v;this.save();return true}
 suspend(){this.state.opened=false;this.save()}
 close(){this.state.opened=false;this.save();return this.closeDay()}
 closeDay(){const day=this.state.day,revenue=this.state.sales.filter(s=>s.day===day).reduce((n,s)=>n+s.amount,0),grossProfit=this.state.sales.filter(s=>s.day===day).reduce((n,s)=>n+s.profit,0),customers=this.state.sales.filter(s=>s.day===day).length;const rent=250,utilities=60,operatingCost=rent+utilities;this.state.cash-=operatingCost;this.state.expenses.push({day,type:'operating',amount:operatingCost,label:'Daily rent and electricity'});const report={day,revenue,grossProfit,operatingCost,netProfit:grossProfit-operatingCost,customers,cash:this.state.cash};this.state.lastDayReport=report;this.state.day++;this.save();return report}
 summary(){return {cash:this.state.cash,day:this.state.day,revenue:this.state.totalRevenue,profit:this.state.totalProfit,customers:this.state.customersServed,reputation:Math.round(this.state.reputation),stock:this.state.inventory.reduce((n,p)=>n+p.stock,0)}}
}
export function createBusinessPanel(root,business,callbacks){
 root.querySelector('#businessPanel')?.remove();
 const panel=document.createElement('section');panel.id='businessPanel';panel.className='business-panel hidden';
 panel.innerHTML='<div class="business-card"><div class="business-head"><div><small>THE RECORD ROOM · MANAGEMENT</small><h2 id="businessTitle">Prepare your shop</h2></div><button id="businessClose" aria-label="Close">×</button></div><p id="businessMessage">Use your starting ₹5,000 carefully. Buy stock before opening.</p><div id="businessStats" class="business-stats"></div><div id="businessProducts" class="business-products"></div><div class="business-actions"><button id="buyStock">BUY STOCK</button><button id="openShop">OPEN THE SHOP</button><button id="closeShop" class="secondary">CLOSE DAY</button><button id="saveGame" class="secondary">SAVE GAME</button></div><div id="dayReport" class="day-report"></div><div id="salesLog" class="sales-log"></div></div>';
 root.append(panel);
 const $=s=>panel.querySelector(s);
 const render=()=>{
  const s=business.state,stats=business.summary();
  $('#businessStats').innerHTML='<span>Cash <b>₹'+stats.cash.toLocaleString('en-IN')+'</b></span><span>Stock <b>'+stats.stock+'</b></span><span>Customers <b>'+stats.customers+'</b></span><span>Profit <b>₹'+stats.profit.toLocaleString('en-IN')+'</b></span>';
  $('#businessProducts').innerHTML=s.inventory.map(p=>'<article class="product-row"><div class="product-swatch" style="background:#'+p.colour.toString(16).padStart(6,'0')+'"></div><div class="product-info"><b>'+p.name+'</b><small>Buy ₹'+p.cost+' · Stock '+p.stock+'/'+p.capacity+'</small><label class="price-edit">Selling price ₹<input type="number" min="'+p.cost+'" max="'+(p.cost*5)+'" value="'+p.price+'" data-price="'+p.id+'" '+(s.opened?'disabled':'')+'></label></div><label>Qty<input type="number" min="0" max="'+(p.capacity-p.stock)+'" value="0" data-stock="'+p.id+'" '+(s.opened?'disabled':'')+'></label></article>').join('');
  $('#openShop').disabled=!business.ready||s.opened;
  $('#openShop').textContent=s.opened?'SHOP IS OPEN':'OPEN THE SHOP';
  $('#buyStock').disabled=s.opened;$('#closeShop').disabled=!s.opened;$('#dayReport').innerHTML=s.lastDayReport?'<b>Last day · Day '+s.lastDayReport.day+'</b><p>Revenue ₹'+s.lastDayReport.revenue+' · Net profit ₹'+s.lastDayReport.netProfit+' · Costs ₹'+s.lastDayReport.operatingCost+' · Customers '+s.lastDayReport.customers+'</p>':'';
  $('#businessTitle').textContent=s.opened?'Your shop is open':'Prepare your shop';
  $('#salesLog').innerHTML='<b>Recent sales</b>'+(s.sales.slice(-5).reverse().map(x=>'<p>'+x.item+' <strong>₹'+x.amount+'</strong></p>').join('')||'<p>No sales yet.</p>');
 };
 $('#businessClose').onclick=()=>panel.classList.add('hidden');
 $('#businessProducts').addEventListener('change',e=>{const id=e.target.dataset.price;if(!id)return;const ok=business.setPrice(id,e.target.value);$('#businessMessage').textContent=ok?'Selling price updated.':'Price must be between cost and five times cost.';render();callbacks.onUpdate?.()});
 $('#closeShop').onclick=()=>{const report=business.close();$('#businessMessage').textContent='Day '+report.day+' closed · '+report.customers+' customers · ₹'+report.netProfit+' net profit after ₹'+report.operatingCost+' expenses.';callbacks.onCloseDay?.(report);render();callbacks.onUpdate?.()};
 $('#buyStock').onclick=()=>{let count=0;panel.querySelectorAll('[data-stock]').forEach(input=>{const q=Number(input.value);if(q>0){const r=business.restock(input.dataset.stock,q);if(r.ok)count+=q;else $('#businessMessage').textContent=r.message}});if(count){$('#businessMessage').textContent='Purchased '+count+' items. Your shelves are stocked.';callbacks.onRestock?.()}render();callbacks.onUpdate?.()};
 $('#openShop').onclick=()=>{const r=business.open();$('#businessMessage').textContent=r.message;if(r.ok)callbacks.onOpen?.();render();callbacks.onUpdate?.()};
 $('#saveGame').onclick=()=>{business.save();callbacks.onSave?.();$('#businessMessage').textContent='Progress saved on this device.'};
 render();
 return {show(){render();panel.classList.remove('hidden')},hide(){panel.classList.add('hidden')},render,message(v){$('#businessMessage').textContent=v}};
}
