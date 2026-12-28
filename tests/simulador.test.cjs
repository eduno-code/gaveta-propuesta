const assert = require('node:assert/strict');
const {calculate} = require('../simulador.js');
const base = {capital:1500,cost:12,wholesale:22,retail:30,wholesaleShare:70,expenses:150,partnerShare:50};
const result = calculate(base);
assert.equal(result.quantity,112);
assert.equal(result.wholesaleUnits,78);
assert.equal(result.retailUnits,34);
assert.equal(result.merchandise,1344);
assert.equal(result.reserve,6);
assert.equal(result.revenue,2736);
assert.equal(result.recovered,1500);
assert.equal(result.profit,1242);
assert.equal(result.partnerGain,621);
assert.equal(result.edgarGain,621);
assert.equal(result.roi,82.8);
for (const share of [0,100]) {
 const r=calculate({...base,wholesaleShare:share,partnerShare:share});
 assert.equal(r.wholesaleUnits + r.retailUnits,r.quantity);
 assert.equal(r.partnerGain + r.edgarGain,r.profit);
 assert.equal(r.revenue,r.quantity*(share===100?22:30));
}
const loss=calculate({...base,wholesale:5,retail:5});
assert.equal(loss.profit,-934);
assert.equal(loss.recovered,566);
assert.equal(loss.shortfall,934);
assert.equal(loss.partnerGain,0);
assert.equal(loss.edgarGain,0);
const zero=calculate({...base,capital:0,expenses:0});
assert.equal(zero.quantity,0);
assert.equal(zero.roi,0);
assert.equal(zero.profit,0);
const noUnits=calculate({...base,capital:5,expenses:0});
assert.equal(noUnits.quantity,0);
assert.equal(noUnits.reserve,5);
assert.equal(noUnits.recovered,5);
const decimal=calculate({...base,capital:100.01,cost:3.33,expenses:0,wholesale:5.15,retail:7.29,partnerShare:33});
assert.equal(decimal.quantity,30);
assert.equal(decimal.reserve,0.11);
assert.equal(Math.round((decimal.partnerGain+decimal.edgarGain)*100),Math.round(decimal.distributable*100));
for (const patch of [{cost:0},{cost:0.001},{capital:-1},{capital:''},{expenses:1501},{cost:NaN},{partnerShare:101},{wholesaleShare:-1},{capital:1000001}]) {
 assert.throws(()=>calculate({...base,...patch}));
}
assert.throws(()=>calculate({...base,capital:1000000,cost:0.01,wholesale:1000000,retail:1000000,expenses:0}),/límite de cálculo/);
// Identidades contables con combinaciones deterministas, incluyendo pérdidas.
for(let i=0;i<150;i++) {
 const capital=100+i*13.37,expenses=i%100,cost=2.01+(i%17),share=i%101;
 const r=calculate({...base,capital,expenses,cost,wholesale:i%23,retail:i%37,wholesaleShare:share,partnerShare:share});
 assert.equal(r.wholesaleUnits+r.retailUnits,r.quantity);
 assert.equal(Math.round((r.merchandise+r.reserve+r.expenses)*100),Math.round(capital*100));
 assert.equal(Math.round((r.partnerGain+r.edgarGain)*100),Math.round(r.distributable*100));
 assert.equal(Math.round((r.recovered+r.shortfall)*100),Math.round(capital*100));
}
console.log('Simulador: escenario base, extremos, pérdidas, saldo sin usar, decimales, validación y 150 combinaciones contables correctos.');
