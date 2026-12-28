/* Sin servicios externos: los valores se procesan únicamente en este navegador. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const money = value => 'US$ ' + new Intl.NumberFormat('es-VE', {minimumFractionDigits:2,maximumFractionDigits:2}).format(value);
  const number = value => new Intl.NumberFormat('es-VE', {maximumFractionDigits:1}).format(value);
  const percent = value => number(value) + ' %';
  const form = $('simulator-form');
  const panel = $('simulator-panel');
  const fields = [...form.querySelectorAll('input[type=number]')];
  const ranges = [...form.querySelectorAll('input[type=range]')];
  let liveTimer;
  let animationTimer;

  function update(source) {
    const values = Object.fromEntries(fields.map(input => [input.name,input.value]));
    fields.forEach(input => {
      const valid = input.validity.valid;
      if (valid) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid','true');
    });
    clearTimeout(liveTimer);
    try {
      if (fields.some(input => !input.validity.valid)) {
        const first = fields.find(input => !input.validity.valid);
        const label = form.querySelector(`label[for="${first.id}"]`).textContent;
        throw new Error(`Revisa «${label}»: completa un número dentro del rango indicado.`);
      }
      const r = window.GavetaSimulator.calculate(values);
      document.querySelectorAll('[data-sales-mix]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.salesMix)===Number(values.wholesaleShare))));
      panel.classList.remove('invalid');
      panel.classList.toggle('has-loss',r.profit<0);
      $('simulation-error').hidden = true;
      $('results-data').hidden = false;
      ['profit','revenue','recovered','partnerGain','edgarGain'].forEach(key => $(key).textContent = money(r[key]));
      $('mobile-profit').textContent=money(r.profit);
      $('mobile-summary-label').textContent=r.profit<0?'Pérdida estimada':'Utilidad neta estimada';
      $('split-yours').setAttribute('width',String(r.distributable>0?Number(values.partnerShare)*4.8:0));
      $('split-mine').setAttribute('x',String(Number(values.partnerShare)*4.8));
      $('split-mine').setAttribute('width',String(r.distributable>0?(100-Number(values.partnerShare))*4.8:0));
      $('split-chart').setAttribute('aria-label',`Distribución ilustrativa: tú ${money(r.partnerGain)}, yo ${money(r.edgarGain)}.`);
      $('quantity').textContent = number(r.quantity);
      $('roi').textContent = percent(r.roi);
      $('retail-share').textContent = `El ${percent(100-Number(values.wholesaleShare))} restante se vendería al detal.`;
      $('edgar-share').textContent = `Mi parte sería el ${percent(100-Number(values.partnerShare))}. Solo un ejemplo, por acordar.`;
      $('your-percentage').textContent = `(${percent(Number(values.partnerShare))})`;
      $('my-percentage').textContent = `(${percent(100-Number(values.partnerShare))})`;
      $('unit-breakdown').textContent = `${number(r.wholesaleUnits)} productos al mayor y ${number(r.retailUnits)} al detal. Mercancía: ${money(r.merchandise)}.`;
      $('reserve-note').textContent = `Saldo sin usar: ${money(r.reserve)}. Se suma a las ventas cobradas para calcular el capital recuperado; no es ganancia.`;
      $('loss-note').hidden = r.profit >= 0 && r.quantity > 0;
      $('loss-note').textContent = r.quantity===0
        ? 'Con estos valores no alcanza para importar una unidad. Ajusta el capital, el costo o los gastos. Si hay gastos, se contabilizan aunque no haya ventas.'
        : `Faltarían ${money(r.shortfall)} para recuperar el capital inicial. No habría ganancias para repartir.`;
      $('profit-context').textContent = r.profit<0 ? 'Pérdida estimada. No habría utilidades para repartir.' : 'Después del costo de la mercancía y los gastos.';

      const total = Math.max(r.revenue,r.merchandise+r.expenses,0.01);
      let position = 0;
      for (const [id,value] of [['chart-cost',r.merchandise],['chart-expenses',r.expenses],['chart-profit',r.distributable]]) {
        const width = value/total*480;
        $(id).setAttribute('x',String(position));
        $(id).setAttribute('width',String(width));
        position += width;
      }
      $('chart-loss').setAttribute('x1',String(Math.min(480,r.revenue/total*480)));
      $('chart-loss').setAttribute('x2',String(r.profit<0?480:Math.min(480,r.revenue/total*480)));
      $('chart-description').textContent = r.profit<0
        ? `Costos y gastos: ${money(r.merchandise+r.expenses)}. Ingresos: ${money(r.revenue)}. El tramo inferior indica la pérdida de ${money(-r.profit)}.`
        : `De ${money(r.revenue)} en ingresos: ${money(r.merchandise)} de mercancía, ${money(r.expenses)} de gastos y ${money(r.profit)} de utilidad.`;
      $('revenue-chart').setAttribute('aria-label',$('chart-description').textContent);
      const printLabels = {capital:'Capital inicial',cost:'Costo por producto',wholesale:'Venta al mayor',retail:'Venta al detal',wholesaleShare:'Porcentaje al mayor',expenses:'Gastos operativos',partnerShare:'Tu parte ilustrativa'};
      $('print-assumptions').replaceChildren(...fields.map(input => {
        const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
        dt.textContent=printLabels[input.name];
        dd.textContent=input.name.endsWith('Share')?percent(Number(input.value)):money(Number(input.value));
        row.append(dt,dd);return row;
      }));
      if (source) {
        panel.classList.remove('results-updated');
        void panel.offsetWidth;
        panel.classList.add('results-updated');
        clearTimeout(animationTimer);
        animationTimer=setTimeout(()=>panel.classList.remove('results-updated'),300);
        liveTimer=setTimeout(()=>{$('live-summary').textContent=`${number(r.quantity)} productos. Utilidad neta estimada: ${money(r.profit)}. Tu parte: ${money(r.partnerGain)}. Mi parte: ${money(r.edgarGain)}.`;},350);
      }
    } catch(error) {
      panel.classList.add('invalid');
      $('results-data').hidden=true;
      $('simulation-error').textContent=error.message;
      $('simulation-error').hidden=false;
      $('print-assumptions').replaceChildren();
      $('mobile-profit').textContent='Revisa los valores';
      $('mobile-summary-label').textContent='Sin calcular';
      if (Number(values.expenses)>Number(values.capital)) $('expenses').setAttribute('aria-invalid','true');
    }
  }

  ranges.forEach(range => range.addEventListener('input',()=>{
    $(range.dataset.for).value=range.value;
    update(range);
  }));
  document.querySelectorAll('[data-sales-mix]').forEach(button=>button.addEventListener('click',()=>{
    $('wholesaleShare').value=button.dataset.salesMix;
    ranges.find(range=>range.dataset.for==='wholesaleShare').value=button.dataset.salesMix;
    update(button);
  }));
  fields.forEach(input=>input.addEventListener('input',()=>{
    const range = ranges.find(item=>item.dataset.for===input.id);
    if (input.value!=='' && input.validity.valid) {
      if (!input.name.endsWith('Share') && Number(input.value)>Number(range.max)) range.max=input.value;
      range.value=input.value;
    }
    update(input);
  }));
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('reset',()=>requestAnimationFrame(()=>{
    ranges.forEach(range=>{range.max=range.dataset.originalMax;range.value=$(range.dataset.for).value;});
    update(form);
  }));
  ranges.forEach(range=>range.dataset.originalMax=range.max);
  panel.hidden=false;
  $('mobile-summary').hidden=false;
  update();

  document.querySelectorAll('[data-role-card]').forEach(card=>{
    const front=card.querySelector('.role-front'),back=card.querySelector('.role-back'),close=card.querySelector('.role-close');
    front.hidden=false;close.hidden=false;card.classList.add('flips-ready');back.inert=true;back.setAttribute('aria-hidden','true');
    function flip(open){
      card.classList.toggle('is-flipped',open);front.setAttribute('aria-expanded',String(open));
      front.inert=open;back.inert=!open;
      front.setAttribute('aria-hidden',String(open));back.setAttribute('aria-hidden',String(!open));
      (open?close:front).focus({preventScroll:true});
    }
    front.addEventListener('click',()=>flip(true));close.addEventListener('click',()=>flip(false));
    card.addEventListener('keydown',event=>{if(event.key==='Escape'&&card.classList.contains('is-flipped')){event.stopPropagation();flip(false);}});
  });

  const header=document.querySelector('.site-header');
  const menu=document.querySelector('.menu-toggle');
  function closeMenu(){header.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.querySelector('.menu-label').textContent='Menú';menu.querySelector('.icon').dataset.icon='menu-2';}
  menu.addEventListener('click',()=>{
    const open=header.classList.toggle('menu-open');
    menu.setAttribute('aria-expanded',String(open));menu.querySelector('.menu-label').textContent=open?'Cerrar':'Menú';menu.querySelector('.icon').dataset.icon=open?'x':'menu-2';
  });
  document.querySelectorAll('#main-nav a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&header.classList.contains('menu-open')){closeMenu();menu.focus();}});
  document.addEventListener('click',event=>{if(!header.contains(event.target))closeMenu();});

  document.querySelectorAll('[data-print]').forEach(button=>button.addEventListener('click',()=>{
    closeMenu();
    if(panel.classList.contains('invalid')) {
      $('simulation-error').textContent+=' Corrige el ejemplo antes de imprimir.';
      fields.find(input=>input.getAttribute('aria-invalid')==='true')?.focus();
      return;
    }
    window.print();
  }));

  document.querySelectorAll('.flow li').forEach((item,index)=>item.style.setProperty('--i',index));
  const steps=[...document.querySelectorAll('.flow li')];
  const explanations=[
    'Definimos juntos el monto para cada lote antes de hacer la compra.',
    'Participamos en la selección de modelos. Yo busco proveedores y negocio los precios.',
    'Me encargo de las compras, la importación y la logística para traer los productos a Venezuela.',
    'Busco clientes y revendedores, creo contenido y gestiono las ventas al mayor y al detal.',
    'La prioridad es recuperar lo invertido y descontar los gastos correspondientes antes de repartir utilidades.',
    'Repartimos la utilidad neta según el porcentaje que acordemos. Después evaluamos cuánto reinvertir.'
  ];
  let selectedStep=0;
  function selectStep(index){
    selectedStep=index;
    steps.forEach((step,i)=>{step.classList.toggle('is-selected',i===index);step.querySelector('button').setAttribute('aria-pressed',String(i===index));});
    $('process-detail-title').textContent=steps[index].querySelector('h3').textContent;
    $('process-detail-text').textContent=explanations[index];
    $('process-previous').disabled=index===0;
    $('process-next').disabled=index===steps.length-1;
    const detail=$('process-detail-copy');
    if(detail&&typeof detail.animate==='function'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)detail.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
  }
  steps.forEach((step,index)=>step.querySelector('button').addEventListener('click',()=>selectStep(index)));
  $('process-previous').addEventListener('click',()=>selectStep(Math.max(0,selectedStep-1)));
  $('process-next').addEventListener('click',()=>selectStep(Math.min(steps.length-1,selectedStep+1)));
  $('process-detail').hidden=false;
  document.querySelector('.idea-body .lead').classList.add('reveal');
  if('IntersectionObserver' in window) {
    const reveals=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');reveals.unobserve(entry.target);}
    }),{threshold:0.12});
    document.querySelectorAll('.flow,.reveal').forEach(element=>reveals.observe(element));
    const navLinks=[...document.querySelectorAll('#main-nav a')];
    const sections=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){navLinks.forEach(link=>link.removeAttribute('aria-current'));navLinks.find(link=>link.hash==='#'+entry.target.id)?.setAttribute('aria-current','location');}
    }),{rootMargin:'-15% 0px -60% 0px',threshold:0});
    navLinks.forEach(link=>sections.observe(document.querySelector(link.hash)));
  }
})();
