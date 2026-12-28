/* Cifras ilustrativas. Importes internos en centavos y unidades enteras. */
(function (root) {
  'use strict';
  const cents = value => Math.round(Number(value) * 100);
  function calculate(values) {
    const keys = ['capital', 'cost', 'wholesale', 'retail', 'wholesaleShare', 'expenses', 'partnerShare'];
    for (const key of keys) {
      if (!Number.isFinite(Number(values[key])) || String(values[key]).trim() === '') {
        throw new Error('Completa todos los campos con números válidos.');
      }
    }
    const v = Object.fromEntries(keys.map(key => [key, Number(values[key])]));
    if (v.capital < 0 || v.cost <= 0 || v.wholesale < 0 || v.retail < 0 || v.expenses < 0) {
      throw new Error('Usa montos positivos o cero. El costo unitario debe ser mayor que cero.');
    }
    if (v.wholesaleShare < 0 || v.wholesaleShare > 100 || v.partnerShare < 0 || v.partnerShare > 100) {
      throw new Error('Los porcentajes deben estar entre 0 y 100.');
    }
    if (Math.max(v.capital, v.cost, v.wholesale, v.retail, v.expenses) > 1000000) {
      throw new Error('Usa montos de hasta US$ 1.000.000 para este ejemplo.');
    }
    const capital = cents(v.capital), cost = cents(v.cost), expenses = cents(v.expenses);
    if (cost === 0) throw new Error('El costo mínimo es US$ 0,01.');
    if (expenses > capital) throw new Error('Los gastos no pueden superar el capital inicial. Reduce los gastos o aumenta el capital.');
    const quantity = Math.floor((capital - expenses) / cost);
    const wholesaleUnits = Math.round(quantity * v.wholesaleShare / 100);
    const retailUnits = quantity - wholesaleUnits;
    const merchandise = quantity * cost;
    const reserve = capital - expenses - merchandise;
    const wholesaleRevenue = wholesaleUnits * cents(v.wholesale);
    const retailRevenue = retailUnits * cents(v.retail);
    const revenue = wholesaleRevenue + retailRevenue;
    const available = revenue + reserve;
    const recovered = Math.min(capital, available);
    const shortfall = capital - recovered;
    const profit = revenue - merchandise - expenses;
    const distributable = Math.max(0, profit);
    const partnerGain = Math.round(distributable * v.partnerShare / 100);
    const edgarGain = distributable - partnerGain;
    const roi = capital > 0 ? profit / capital * 100 : 0;
    const money = {capital, cost, expenses, merchandise, reserve, wholesaleRevenue, retailRevenue, revenue, available, recovered, shortfall, profit, distributable, partnerGain, edgarGain};
    if (!Object.values(money).every(Number.isSafeInteger)) throw new Error('Esta combinación supera el límite de cálculo. Reduce los montos para obtener un resultado exacto.');
    return {...Object.fromEntries(Object.entries(money).map(([k, value]) => [k, value / 100])), quantity, wholesaleUnits, retailUnits, roi};
  }
  root.GavetaSimulator = Object.freeze({calculate});
  if (typeof module !== 'undefined' && module.exports) module.exports = {calculate};
})(typeof window !== 'undefined' ? window : globalThis);
