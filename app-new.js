const $=id=>document.getElementById(id);
const names=['Договор и баланс','Авария или работы','Состояние линии','Ваши устройства','Соединение'];
const poses={ready:[107,135,176,180],coin:[106,135,178,180],tool:[103,135,184,180],debt:[110,106,170,180],cable:[105,135,180,180],'cable-cut':[112,106,166,180],router:[107,135,176,180],confused:[116,106,159,180],globe:[112,135,166,180],success:[111,135,168,180]};
const eyeRegions={
  ready:[[77,54,36,19],[112,61,25,20]],
  coin:[[84,53,35,19],[116,60,25,19]],
  tool:[[90,54,35,19],[122,60,24,20]],
  debt:[[80,60,36,19],[115,64,25,25]],
  cable:[[83,54,35,19],[114,61,28,20]],
  'cable-cut':[[69,57,35,18],[103,63,25,16]],
  router:[[81,53,35,20],[113,60,26,20]],
  confused:[[63,48,38,21],[98,58,27,19]],
  globe:[[68,54,35,19],[101,61,25,20]],
  success:[[74,59,35,17],[106,66,26,19]]
};
const s={
ready:{n:'Первый этап',r:'ready',t:'Проверю подключение за 15 секунд',d:'Проверим оплату, подключение, кабель и роутер.<br>Вам ничего делать не нужно',b:[['Начать проверку','start']]},
contract:{n:'Проверка договора',r:'coin',t:'Проверяю договор и баланс',d:'Шаг 1 из 5<br>Сверяю баланс и проверяю, есть ли задолженность.',a:0,b:[['Отмена','reset','secondary']]},
tech:{n:'Проверка тех. работ',r:'tool',t:'Проверяю наличие тех. работ',d:'Шаг 2 из 5<br>Проверяю, есть по вашему адресу и тех. работы',a:1,b:[['Отмена','reset','secondary']]},
line:{n:'Проверка линии',r:'cable',t:'Проверяю состояние линии',d:'Шаг 2 из 5<br>Проверяю, есть ли проблемы на линии',a:2,b:[['Отмена','reset','secondary']]},
router:{n:'Проверка устройства',r:'router',t:'Проверяю ваше устройство',d:'Шаг 4 из 5<br>Проверяю, есть ли проблемы с вашим устройством',a:3,b:[['Отмена','reset','secondary']]},
connection:{n:'Проверка соединения',r:'globe',t:'Проверяю ваше соединение',d:'Шаг 5 из 5<br>Проверяю качество вашего соединения',a:4,b:[['Отмена','reset','secondary']]},
debt:{n:'Ошибка · задолженность',r:'debt',result:1,h:873,t:'Доступ приостановлен',d:'У вас задолженность по оплате услуг.<br>Оплатите, и доступ восстановится автоматически',c:['error'],notes:['Долг 2 256 ₽'],b:[['Оплатить 2 256 ₽','next'],['Обещанный платеж','next','secondary']]},
promise:{n:'Обещанный платёж',r:'debt',result:1,h:873,t:'Доступ приостановлен',d:'У вас задолженность по оплате услуг.<br>Оплатите, и доступ восстановится автоматически',c:['error'],notes:['Долг 2 256 ₽'],b:[['Оплатить 2 256 ₽','next'],['Обещанный платеж','next','secondary']],modal:1},
paid:{n:'Платёж включён',r:'debt',result:1,h:873,t:'Доступ приостановлен',d:'У вас задолженность по оплате услуг.<br>Оплатите, и доступ восстановится автоматически',c:['error'],notes:['Долг 2 256 ₽'],b:[['Проверить снова','reset'],['Обещанный платеж включен до 10.10.2026','none','green']]},
outage:{n:'Авария',r:'cable-cut',result:1,h:896,t:'Авария на линии вашего дома',d:'Восстановим сегодня с 15:00 до 17:00<br>Заявку оставлять не нужно',c:['done','error'],notes:['','Авария'],extra:'notice',ct:486,b:[['На главную','reset']]},
cableBreak:{n:'Обрыв кабеля',r:'cable-cut',result:1,h:940,t:'Нашёл обрыв в подъезде',d:'Я уже создал заявку<br>Мастер позвонит вам до 18:00',c:['done','done','error'],notes:['','','Обрыв'],extra:'ticket',ct:530,b:[['Онлайн-чат','next']]},
notDetected:{n:'Роутер не обнаружен',r:'confused',result:1,h:856,t:'Не вижу ваш роутер',d:'Не переживайте, давайте вместе его перезагрузим',c:['done','done','done','error'],notes:['','','','Не найдено'],ct:389,b:[['Перезагрузил, проверить снова','next'],['Как перезагрузить роутер?','next','secondary']]},
rebootFailed:{n:'Перезагрузка не помогла',r:'cable-cut',result:1,h:874,t:'Перезагрузка не помогла',d:'Я по прежнему не могу обнаружить ваше<br>устройство',c:['done','done','error'],notes:['','','Нет данных'],ct:405,b:[['Проверить снова','next'],['Вызвать мастера','next','secondary']]},
callEmpty:{n:'Вызов мастера · без даты',form:1,h:856,t:'Хотите вызвать мастера?',d:'Специалист приедет к вам домой и проверит ваше<br>оборудование, когда вам будет удобно?',b:[['Вызвать мастера','selectDate','disabled'],['Написать в чат','next','secondary']]},
callSelected:{n:'Вызов мастера · дата выбрана',form:1,h:856,t:'Хотите вызвать мастера?',d:'Специалист приедет к вам домой и проверит ваше<br>оборудование, когда вам будет удобно?',b:[['Вызвать мастера','next'],['Написать в чат','next','secondary']]},
masterCalled:{n:'Мастер вызван',r:'success',result:0,t:'Ожидайте мастера!',d:'Заявка создана, ожидайте мастера<br>05.06.2026 с 10:00-12:00',c:['done','done','error'],notes:['','','Нет данных'],b:[['К списку заявок','reset']]},
success:{n:'Всё в порядке',r:'success',result:0,t:'Всё работает отлично!',d:'Если у вас наблюдаются проблемы,<br>подскажу, как ускорить',c:['done','done','done','done','done'],b:[['Как ускорить Wi-Fi?','reset']]}
};
const flows={healthy:['ready','contract','tech','line','router','connection','success'],debt:['ready','contract','debt','promise','paid'],outage:['ready','contract','tech','outage'],cable:['ready','contract','tech','line','cableBreak'],device:['ready','contract','tech','line','router','notDetected','rebootFailed','callEmpty','callSelected','masterCalled']};
let flow='healthy',idx=0,playing=false,elapsed=0,startTime=0,tickId=0,poseKey='';
const key=()=>flows[flow][idx];
function drawBlinkOverlay(img,canvas,pose){
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if(!ctx)return;
  const w=img.naturalWidth,h=img.naturalHeight;
  canvas.width=w;canvas.height=h;
  ctx.drawImage(img,0,0);
  const source=ctx.getImageData(0,0,w,h).data;
  const closed=ctx.createImageData(w,h);
  closed.data.set(source);
  for(const [x,y,bw,bh] of eyeRegions[pose]){
    const face=[[],[],[]];
    for(let py=y-4;py<y+bh+4;py++)for(let px=x-4;px<x+bw+4;px++){
      if(px<0||py<0||px>=w||py>=h||px>=x&&px<x+bw&&py>=y&&py<y+bh)continue;
      const i=(py*w+px)*4,r=source[i],g=source[i+1],b=source[i+2];
      if(source[i+3]>230&&r<95&&g<125&&b<165&&Math.min(g-r,b-r)<45){
        face[0].push(r);face[1].push(g);face[2].push(b);
      }
    }
    const base=face.map((values,index)=>values.length?values.sort((a,b)=>a-b)[values.length>>1]:[18,46,71][index]);
    for(let py=y;py<y+bh;py++)for(let px=x;px<x+bw;px++){
      const i=(py*w+px)*4;
      const r=source[i],g=source[i+1],b=source[i+2];
      const cyan=Math.min(g-r,b-r);
      const hue=Math.max(0,Math.min(1,(cyan-22)/45));
      const light=Math.max(0,Math.min(1,(Math.max(g,b)-65)/40));
      const strength=hue*light;
      if(strength<.02)continue;
      for(let channel=0;channel<3;channel++)closed.data[i+channel]=source[i+channel]*(1-strength)+base[channel]*strength;
    }
  }
  ctx.putImageData(closed,0,0);
  ctx.strokeStyle='#5ceaff';ctx.lineWidth=1.5;ctx.lineCap='round';
  ctx.shadowColor='#5ceaff';ctx.shadowBlur=3;
  for(const [x,y,bw,bh] of eyeRegions[pose]){
    const cy=y+bh*.58;
    ctx.beginPath();ctx.moveTo(x+bw*.3,cy);
    ctx.quadraticCurveTo(x+bw*.5,cy+1,x+bw*.7,cy);
    ctx.stroke();
  }
  canvas.classList.add('ready');
}
function traceWaveArm(ctx){
  const points=[[-2,43],[27,43],[39,51],[42,70],[49,80],[58,90],[61,100],[58,108],[50,112],[40,107],[27,96],[14,82],[0,65]];
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(const point of points.slice(1))ctx.lineTo(...point);
  ctx.closePath();
}
function prepareWaveArm(img,el,blink){
  const w=img.naturalWidth,h=img.naturalHeight;
  const body=el.querySelector('.body-art'),arm=el.querySelector('.wave-arm');
  for(const canvas of [body,arm]){canvas.width=w;canvas.height=h}
  const bodyCtx=body.getContext('2d'),armCtx=arm.getContext('2d');
  bodyCtx.drawImage(img,0,0);
  bodyCtx.globalCompositeOperation='destination-out';traceWaveArm(bodyCtx);bodyCtx.fill();
  armCtx.drawImage(img,0,0);
  armCtx.globalCompositeOperation='destination-in';traceWaveArm(armCtx);armCtx.fill();
  const blinkCtx=blink.getContext('2d');
  blinkCtx.shadowBlur=0;blinkCtx.globalCompositeOperation='destination-out';traceWaveArm(blinkCtx);blinkCtx.fill();
  el.classList.add('ready-art');
}
function prepareCoinGleam(img,el){
  const mask=document.createElement('canvas');
  mask.width=img.naturalWidth;mask.height=img.naturalHeight;
  const ctx=mask.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,0,0);
  const pixels=ctx.getImageData(0,0,mask.width,mask.height).data;
  const out=ctx.createImageData(mask.width,mask.height);
  for(let y=65;y<150;y++)for(let x=15;x<110;x++){
    const i=(y*mask.width+x)*4,r=pixels[i],g=pixels[i+1],b=pixels[i+2],a=pixels[i+3];
    if(a>80&&r>150&&g>75&&b<170&&r>g*1.08&&g>b*1.25){
      out.data[i]=255;out.data[i+1]=255;out.data[i+2]=255;out.data[i+3]=a;
    }
  }
  ctx.putImageData(out,0,0);
  const gleam=el.querySelector('.coin-glint');
  const url=`url("${mask.toDataURL('image/png')}")`;
  gleam.style.maskImage=url;gleam.style.webkitMaskImage=url;
  el.classList.add('gleaming');
}
function renderPose(r){let stage=$('robot-stage');if(!r){stage.innerHTML='';poseKey='';return}if(r===poseKey)return;poseKey=r;let old=stage.querySelector('.robot-pose.visible');if(old){old.classList.remove('visible');old.classList.add('leaving');setTimeout(()=>old.remove(),700)}let p=poses[r],el=document.createElement('span');el.className=r==='ready'?'robot-pose waving':'robot-pose';el.style.cssText=`left:${p[0]}px;top:${p[1]}px;width:${p[2]}px;height:${p[3]}px`;el.innerHTML=`<img src="./assets/robot-${r}.png" alt=""><canvas class="body-art" aria-hidden="true"></canvas><canvas class="eye-blink" aria-hidden="true"></canvas><canvas class="wave-arm" aria-hidden="true"></canvas>${r==='coin'?'<span class="coin-glint" aria-hidden="true"></span>':''}`;stage.append(el);let img=el.querySelector('img'),blink=el.querySelector('.eye-blink');const ready=()=>{drawBlinkOverlay(img,blink,r);if(r==='ready')prepareWaveArm(img,el,blink);if(r==='coin')prepareCoinGleam(img,el)};if(img.complete&&img.naturalWidth)ready();else img.onload=ready;requestAnimationFrame(()=>el.classList.add('visible'))}
function renderChecks(v){
  const checklist=$('checklist');
  checklist.style.top=(v.ct??(v.result?405:434))+'px';
  const icons=['contract','tech','line','router','connection'];
  checklist.innerHTML=names.map((n,i)=>{
    const st=v.c?.[i]??(v.a===undefined?'pending':i<v.a?'done':i===v.a?'loading':'pending');
    const icon=st==='loading'?'':st==='error'?'<svg viewBox="0 0 24 24"><path d="M12 7v6m0 3h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':st==='done'?'<svg viewBox="0 0 24 24"><path d="m7 12.5 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<img src="./assets/icon-'+icons[i]+'.svg" alt="">';
    const note=v.notes?.[i]||(st==='done'?'В порядке':'Нет данных');
    return '<div class="check-row"><span class="check-dot '+st+'">'+icon+'</span><span class="check-name">'+n+'</span><span class="check-note '+st+'">'+note+'</span></div>';
  }).join('');
}
function renderExtra(v){let h='';if(v.extra==='notice')h='<div class="notice-card"><div><b>Сообщить, когда починят</b><small>Пришлём push-уведомление</small></div><span class="switch"></span></div>';if(v.extra==='ticket')h='<div class="ticket-card"><strong>№132143</strong><small>В работе</small><p>г. Воронеж, ул. Тестовая, д. 12, кв. 123</p><div class="cols"><div><span>Услуга</span>Интернет</div><div><span>Неисправность</span>Проблема на линии</div></div></div>';if(v.form){let yes=key()==='callSelected';h=`<div class="question-mark"></div><div class="form-fields"><label>Дата визита*</label><div class="date-field ${yes?'':'empty'}" id="date-field">${yes?'05.06.2025':'Выберите дату'} <span>▦</span></div><div class="times">${['8:00-10:00','10:00-12:00','12:00-14:00','14:00-16:00','16:00-18:00','18:00-20:00'].map(t=>`<button class="time ${yes&&t==='10:00-12:00'?'selected':''}" type="button">${t}</button>`).join('')}</div></div>`}$('extra').innerHTML=h;if(v.form){$('date-field').onclick=()=>go('callSelected');$('extra').querySelectorAll('.time').forEach(b=>b.onclick=()=>go('callSelected'))}}
function renderModal(v){$('modal-layer').innerHTML=v.modal?'<div class="modal-sheet"><h2>Обещанный платеж</h2><button class="modal-close" aria-label="Закрыть">×</button><div class="question-mark"></div><div class="modal-copy"><h3>Включить обещанный платёж?</h3><p>Интернет заработает через пару минут. Оплатите 520₽ до 12 декабря, иначе доступ снова приостановится.</p></div><div class="modal-actions"><button class="action secondary" data-a="cancelModal">Отмена</button><button class="action" data-a="next">Включить</button></div></div>':'';if(v.modal){$('modal-layer').querySelector('.modal-close').onclick=()=>go('debt');$('modal-layer').querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>act(x.dataset.a))}}
function fitPhone(){const h=s[key()].h||844;const width=window.innerWidth;const stack=width<580;const compact=width<=850;const padding=width<=420?0:compact?32:48;const maxWidth=stack?width-padding:width-padding-(compact?16:46)-300;const maxHeight=window.innerHeight-(compact?32:48);const scale=Math.max(.2,Math.min(1,maxWidth/390,maxHeight/h));$('phone-frame').style.setProperty('--phone-height',`${h}px`);$('phone-frame').style.setProperty('--phone-scale',String(scale))}
function render(){let v=s[key()];$('phone').style.height=`${v.h||844}px`;$('phone').classList.toggle('form-screen',!!v.form);fitPhone();$('sheet').style.top=v.result||v.form?'42px':'71px';document.querySelector('.header').style.top=v.result||v.form?'65px':'94px';$('header-title').textContent=v.form?'Вызов мастера':'Диагностика';$('back').onclick=()=>{pause();step(-1)};$('close').onclick=reset;$('robot-stage').style.pointerEvents='none';$('robot-stage').onclick=()=>{if(idx<flows[flow].length-1)step(1)};renderPose(v.r);$('robot-shadow').style.display=v.r?'':'none';$('robot-shadow').style.top=v.result?'299px':'328px';$('message').style.top=v.form?'350px':v.result?'298px':'327px';$('message').innerHTML=`<h2>${v.t}</h2><p>${v.d}</p>`;renderExtra(v);$('checklist').style.display=v.form?'none':'';if(!v.form)renderChecks(v);$('actions').style.bottom=v.form?'32px':'87px';$('actions').innerHTML=v.b.map(([label,action,style=''])=>`<button class="action ${style}" data-a="${action}">${label}</button>`).join('');$('actions').querySelectorAll('button').forEach(b=>b.onclick=()=>act(b.dataset.a));renderModal(v);$('screen-select').value=key();$('stage-label').textContent=`${idx+1} / ${flows[flow].length} · ${v.n}`;$('play').textContent=playing?'Ⅱ Пауза':idx===0?'▶ Запустить':'▶ Продолжить';$('phone').classList.remove('changing');void $('phone').offsetWidth;$('phone').classList.add('changing');progress()}
function populate(){$('screen-select').innerHTML=flows[flow].map(k=>`<option value="${k}">${s[k].n}</option>`).join('')}
function progress(){$('progress').style.width=`${Math.max(0,Math.min((playing?performance.now()-startTime+elapsed:elapsed)/4000,1))*100}%`}
function tick(){if(!playing)return;progress();if(performance.now()-startTime+elapsed>=4000){if(idx<flows[flow].length-1){idx++;elapsed=0;startTime=performance.now();render()}else{pause();return}}tickId=requestAnimationFrame(tick)}
function play(){if(idx===flows[flow].length-1){idx=0;elapsed=0}if(idx===0){idx=1;elapsed=0}playing=true;startTime=performance.now();render();cancelAnimationFrame(tickId);tickId=requestAnimationFrame(tick)}
function pause(){if(playing){elapsed=Math.min(performance.now()-startTime+elapsed,4000);playing=false;cancelAnimationFrame(tickId);progress()}$('play').textContent=idx?'▶ Продолжить':'▶ Запустить'}
function step(d){idx=Math.max(0,Math.min(flows[flow].length-1,idx+d));elapsed=0;if(playing)startTime=performance.now();render()}
function reset(){pause();idx=0;elapsed=0;render()}
function go(k){pause();let n=flows[flow].indexOf(k);if(n>=0){idx=n;elapsed=0;render()}}
function act(a){if(a==='start')play();else if(a==='reset')reset();else if(a==='selectDate')go('callSelected');else if(a==='cancelModal')go('debt');else if(a==='next')step(1)}
$('flow-select').onchange=e=>{pause();flow=e.target.value;idx=0;elapsed=0;populate();render()};$('screen-select').onchange=e=>go(e.target.value);$('prev').onclick=()=>{pause();step(-1)};$('next').onclick=()=>{pause();step(1)};$('play').onclick=()=>playing?pause():play();populate();render();
window.addEventListener('resize',fitPhone);
