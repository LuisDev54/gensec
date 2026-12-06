'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const root = document;
  document.querySelectorAll('.nav-menu a').forEach(a => a.addEventListener('click', () => { document.getElementById('menu-toggle').checked = false; }));
  // NASA EONET: consulta, filtros e cache local da última resposta.
  const $ = id => document.getElementById(id);
  const search=$('gs-search'), select=$('gs-category'), result=$('gs-result');
  const refresh=$('gs-refresh'), status=$('gs-status-api');
  const url='https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=50';
  const cacheKey='gensec-eonet-v1';
  const labels={wildfires:'Incêndios',severeStorms:'Tempestades',volcanoes:'Vulcões',earthquakes:'Terremotos',floods:'Inundações',drought:'Secas',landslides:'Deslizamentos',seaLakeIce:'Gelo marinho',snow:'Neve',dustHaze:'Poeira e névoa',tempExtremes:'Temperaturas extremas',waterColor:'Alterações na água',manmade:'Eventos de origem humana'};
  let events=[];
  const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const category=c=>labels[c.id]||c.title||c.id;
  const has=(e,id)=>(e.categories||[]).some(c=>c.id===id);
  function render(){
    result.replaceChildren();
    const q=normalize(search.value.trim());
    const filtered=events.filter(e=>(!select.value||has(e,select.value))&&normalize(e.title+' '+(e.categories||[]).map(category).join(' ')).includes(q));
    if(!filtered.length){result.textContent='Nenhum evento encontrado.';return;}
    for(const e of filtered){
      const card=document.createElement('article');card.className='gs-event';
      const add=(tag,text,cls)=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;card.append(el);};
      add('span',(e.categories||[]).map(category).join(' / ')||'Sem categoria','gs-category');
      add('h3',e.title||'Evento sem título');
      const geo=[...(e.geometry||[])].sort((a,b)=>new Date(b.date)-new Date(a.date))[0];
      const date=geo?.date?new Date(geo.date):null;
      add('p','Último registro: '+(date&&!isNaN(date)?date.toLocaleString('pt-BR'):'Não informado'));
      const coords=geo?.coordinates;
      add('p','Localização: '+(geo?.type==='Point'&&Array.isArray(coords)&&coords.length>=2&&coords.every(Number.isFinite)?`Latitude ${coords[1].toFixed(2)}°, longitude ${coords[0].toFixed(2)}°`:'Coordenadas pontuais não disponíveis'));
      result.append(card);
    }
  }
  function apply(data){
    events=data;const old=select.value;const cats=new Map();
    events.forEach(e=>(e.categories||[]).forEach(c=>cats.set(c.id,category(c))));
    select.replaceChildren(new Option('Todas as categorias',''));
    [...cats].sort((a,b)=>a[1].localeCompare(b[1],'pt-BR')).forEach(([id,label])=>select.add(new Option(label,id)));
    if(cats.has(old))select.value=old;
    $('gs-total').textContent=events.length;$('gs-fires').textContent=events.filter(e=>has(e,'wildfires')).length;$('gs-storms').textContent=events.filter(e=>has(e,'severeStorms')).length;
    search.disabled=select.disabled=false;render();
  }
  async function load(){
    refresh.disabled=true;status.textContent='Consultando NASA EONET...';
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(url,{signal:controller.signal});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const data=await response.json();if(!Array.isArray(data.events))throw new Error('Resposta inválida');
      apply(data.events);const time=new Date().toISOString();
      try{localStorage.setItem(cacheKey,JSON.stringify({events:data.events,time}));}catch(e){console.warn('Cache indisponível',e);}
      status.textContent='Consulta concluída em '+new Date(time).toLocaleString('pt-BR');
    }catch(error){
      console.error('NASA EONET:',error);
      let cached;try{cached=JSON.parse(localStorage.getItem(cacheKey));}catch(e){}
      if(Array.isArray(cached?.events)){apply(cached.events);status.textContent='API indisponível. Exibindo cache de '+new Date(cached.time).toLocaleString('pt-BR');}
      else{status.textContent='Não foi possível consultar a NASA. Tente atualizar novamente.';if(!events.length)result.textContent='Sem dados disponíveis. É necessária uma primeira consulta bem-sucedida.';}
    }finally{clearTimeout(timer);refresh.disabled=false;}
  }
  search.addEventListener('input',render);select.addEventListener('change',render);refresh.addEventListener('click',load);load();
  // Simulação de alerta: manipulação dinâmica de texto e CSS.
  const levels=[['VERDE — Situação estável','Condições normais de segurança.','#22c55e'],['AMARELO — Estado de atenção','Monitoramento preventivo intensificado.','#eab308'],['LARANJA — Alerta elevado','Cenário simulado de instabilidade.','#f97316'],['VERMELHO — Estado crítico','Cenário fictício de emergência.','#ef4444']];
  const buttons=root.querySelectorAll('[data-level]');
  buttons.forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.level),[title,description,color]=levels[i];$('gs-status').textContent=title;$('gs-description').textContent=description;root.querySelector('.gs-alert').style.setProperty('--alert',color);root.querySelector('.gs-progress').style.width=(i+1)*25+'%';buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));}));
  // Formulário local: nenhum envio de informações pessoais.
  const form=$('gs-form'), success=$('gs-success'), fields=[...form.querySelectorAll('input,select,textarea')];
  function validate(field){const v=field.value.trim();let error='';switch(field.name){case 'nome':if(v.split(/\s+/).length<2||v.length<3)error='Informe o nome completo.';break;case 'email':if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))error='Informe um e-mail válido.';break;case 'idade':if(!v||!Number.isInteger(Number(v))||Number(v)<18||Number(v)>120)error='Informe uma idade entre 18 e 120 anos.';break;case 'nacionalidade':if(v.length<3)error='Informe a nacionalidade.';break;case 'area':if(!v)error='Selecione uma área.';break;case 'motivacao':if(v.length<20||v.length>1000)error='Escreva entre 20 e 1000 caracteres.';break;}$(field.id+'-error').textContent=error;field.classList.toggle('gs-invalid',!!error);field.classList.toggle('gs-valid',!error);field.setAttribute('aria-invalid',String(!!error));return !error;}
  fields.forEach(field=>['input','change'].forEach(event=>field.addEventListener(event,()=>{success.hidden=true;validate(field);})));
  form.addEventListener('submit',event=>{event.preventDefault();const invalid=fields.filter(field=>!validate(field));if(invalid.length){success.hidden=true;invalid[0].focus();return;}success.textContent=`Parabéns, ${$('gs-nome').value.trim()}! Sua candidatura fictícia para a área de ${$('gs-area').value} foi concluída.`;success.hidden=false;form.reset();fields.forEach(field=>{field.classList.remove('gs-valid','gs-invalid');field.removeAttribute('aria-invalid');$(field.id+'-error').textContent='';});success.scrollIntoView({block:'nearest'});});
});
