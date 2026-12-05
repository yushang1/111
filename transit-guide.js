import {showTripPane} from './trip-panes.mjs';
import {getJourneyStays} from './journey.js?v=departure-20261205';

const root=document.querySelector('#transitView');
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const source=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const sources={icoca:'https://www.westjr.co.jp/global/sc/howto/icoca/',haruka:'https://www.westjr.co.jp/global/sc/ticket/westqr/haruka/',qr:'https://www.westjr.co.jp/global/sc/ticket/westqr/userguide/',ride:'https://www.westjr.co.jp/travel-information/sc/train-usage-guide/howto/'};
const panels={
  tickets:`<h3>这班车怎么买票？</h3><table class="trip-compare"><thead><tr><th scope="col">车种</th><th scope="col">怎么付</th></tr></thead><tbody>
<tr><th scope="row">普通／快速／新快速</th><td>支持 IC 的区间刷同一张 ICOCA；收费座席另付。</td></tr>
<tr><th scope="row">HARUKA／Rapi:t／近铁特急</th><td>确认已含乘车票＋特急票；仅刷 IC 仍需补特急票。</td></tr>
<tr><th scope="row">通票</th><td>先对运营公司和区间，再决定是否买。</td></tr></tbody></table>
<details><summary>坐 HARUKA：两种买法</summary><ol><li><strong>现场买：</strong>找 JR 售票机或窗口，买去目的地的乘车票＋HARUKA 特急票。</li><li><strong>买 WEST QR 产品：</strong>从旅行平台购买后，按凭证绑定账户。乘车当天启用，用联网手机的实时二维码过闸，无需换纸票。</li></ol><p>WEST QR 不接受截图；其他平台的兑换产品可能需领纸票，按你实际买的商品说明操作。</p>${source(sources.qr,'WEST QR 中文图解')} · ${source(sources.haruka,'票种与当前价格')}</details><details class="trip-extra"><summary>官方购票说明</summary><p>${source(sources.icoca,'ICOCA 中文说明')} · ${source(sources.ride,'JR 购票指南')}</p></details>`,
  board:`<h3>拿导航对照站台屏</h3><p>先在 Google 地图展开那一段车程，记下线路、上车站和下车站。到站台后，不用读懂整块屏。</p><figure class="official-example"><a href="https://www.kintetsu.co.jp/foreign/assets/about/howto/howto/images/chinese-kan/cnt2-2.jpg" target="_blank" rel="noopener noreferrer" aria-label="放大近铁站台屏示例"><img id="officialBoardImage" src="https://www.kintetsu.co.jp/foreign/assets/about/howto/howto/images/chinese-kan/cnt2-2.jpg" width="522" height="235" alt="近铁站台屏实拍，图上用中文标出发车时间、车种、方向、停靠站和站台号"></a><figcaption>近铁官方实拍 · 点图放大 · 示例不是实时班次。<br><a href="https://www.kintetsu.co.jp/foreign/chinese-kan/about/howto/howto.html" target="_blank" rel="noopener noreferrer">近铁简体中文乘车说明 ↗</a></figcaption></figure><ol class="board-checklist"><li><strong>先找大号数字：</strong>图左的 <b>1</b> 是 1 号站台。</li><li><strong>找到自己那一行：</strong>示例第二行是 <b>10:13</b>、<span lang="ja">快速急行</span>（车种）、<span lang="ja">奈良</span>（终点方向）。不要看到「奈良」就直接上。</li><li><strong>对下车站：</strong>看同一行右侧的「停車駅」，对照导航的站名或站号；看不清就把这一段路线给站员，请他指给你看。</li></ol><p class="guide-note">现场屏幕长得不一样也没关系：先对站台，再对时间和车种，最后确认停靠站。临时调整以现场信息为准。</p>`,
  ask:`<h3>听不懂日语，就请他指出来</h3><p>先在导航里打开要坐的那段路线，或把车票拿在手上。把下面的大字卡给站员看，不用照着念。</p><div id="phraseDestination" class="phrase-destination" hidden></div><article class="phrase-card"><h4>我在哪个站台上车？</h4><p>请在屏幕上指出该坐的车和站台，或写下站台号。</p><button type="button" data-phrase="この駅へ行きたいです。乗る電車とホームの番号を、画面で指さすか、書いていただけますか？">出示：请指给我看</button></article><article class="phrase-card"><h4>这班车到我这一站吗？</h4><p>把班次和目的地一起给站员看，请他指「停」或「不停」。</p><button type="button" data-phrase="この電車はこの駅に停まりますか？下の答えを指さしてください。" data-answer="stop">出示：停 / 不停</button></article><article class="phrase-card"><h4>我还要另买票吗？</h4><p>拿出你的 IC 卡或车票，请站员指出需不需要另买票。</p><button type="button" data-phrase="このICカードや切符のほかに、別の切符が必要ですか？下の答えを指さしてください。" data-answer="ticket">出示：要买 / 不用</button></article>`
};
const queries={'关西机场站（JR／南海）':'Kansai-airport Station, Japan','京都站（JR）':'Kyoto Station, Japan','京都河原町站（阪急）':'Kyoto-Kawaramachi Station, Japan','大阪站（JR）':'Osaka Station, Japan','大阪梅田站（阪急）':'Osaka-Umeda Station, Japan','南海难波站':'Nankai Namba Station, Osaka, Japan','大阪难波站（近铁／阪神）':'Osaka-Namba Station, Japan','JR难波站':'JR Namba Station, Osaka, Japan','近铁奈良站':'Kintetsu-Nara Station, Japan','JR奈良站':'JR Nara Station, Japan','神户三宫站':'Sannomiya Station, Kobe, Japan'};
const from=root.querySelector('#routeOrigin'),to=root.querySelector('#routeDestination'),link=root.querySelector('#mapsLink'),swap=root.querySelector('#routeSwap');
const stops=root.querySelector('#railStops');
const picker=document.querySelector('#routePicker'),pickerSearch=picker.querySelector('#routePickerSearch'),pickerResults=picker.querySelector('#routePickerResults');
const useDevice=picker.querySelector('#routeUseDevice');
let pickTarget;
function mapQuery(value){return Object.hasOwn(queries,value)?queries[value]:Array.from(stops.options).find(option=>option.value===value&&option.dataset.query)?.dataset.query||value}
function renderPicker(){
  const query=pickerSearch.value.trim().toLowerCase();
  const seen=new Set();
  const matches=Array.from(stops.options).filter(option=>{
    if(seen.has(option.value))return false;
    seen.add(option.value);
    return query?(option.value+' '+(option.dataset.query||queries[option.value]||'')).toLowerCase().includes(query):Object.hasOwn(queries,option.value);
  });
  picker.querySelector('#routePickerCount').textContent=query?(matches.length?(matches.length>24?'显示前 24 个，继续输入可缩小范围。':'找到 '+matches.length+' 个地点'):'没有匹配，可关闭后直接手动输入。'):'常用车站 · 输入关键词可查收藏地点';
  pickerResults.replaceChildren(...matches.slice(0,24).map(option=>{
    const result=document.createElement('button');
    result.type='button';result.textContent=option.value;
    result.onclick=()=>selectPlace(option.value);
    return result;
  }));
}
function selectPlace(value){
  pickTarget.value=value;
  updateRoute();picker.close();
}
root.querySelectorAll('[data-route-pick]').forEach(button=>button.onclick=()=>{
  pickTarget=document.getElementById(button.dataset.routePick);
  picker.querySelector('#routePickerTitle').textContent=pickTarget===from?'选择起点':'选择终点';
  useDevice.hidden=pickTarget!==from;pickerSearch.value='';renderPicker();picker.showModal();
});
pickerSearch.addEventListener('input',renderPicker);
useDevice.onclick=()=>selectPlace('');
picker.querySelector('#closeRoutePicker').onclick=()=>picker.close();
function updateDestination(){const target=document.querySelector('#phraseDestination');if(target){target.hidden=!to.value.trim();target.innerHTML='<span>我要去这里 · 同时出示地图目的地</span><strong>'+esc(to.value.trim())+'</strong>'}}
function routeURL(origin,destination,mode='transit'){
  const params=new URLSearchParams({api:'1',destination:mapQuery(destination),travelmode:mode});
  if(origin)params.set('origin',mapQuery(origin));
  return 'https://www.google.com/maps/dir/?'+params;
}
function updateRoute(){
  const origin=from.value.trim(),destination=to.value.trim(),explicit=origin&&origin!=='当前位置',same=explicit&&mapQuery(origin)===mapQuery(destination);
  swap.disabled=!explicit||!destination||destination==='当前位置'||same;
  const message=!destination?'先选一个终点':destination==='当前位置'?'终点请填写车站或地点':same?'请选择不同的起点和终点':'';
  if(message){link.removeAttribute('href');link.setAttribute('aria-disabled','true');link.textContent=message}
  else{link.href=routeURL(explicit?origin:'',destination);link.removeAttribute('aria-disabled');link.textContent=explicit?'在 Google 地图查路线 ↗':'用 Google 地图从当前位置出发 ↗'}
  root.querySelector('#routeContext').textContent=/奈良/.test(destination)?'近铁奈良和 JR 奈良是不同车站，选地点时留意。':/大阪|梅田|难波/.test(destination)?'大阪、梅田、新大阪和各公司的难波站，名称接近但位置不同。':'可以输入车站、酒店，或直接选择收藏里的地点。';
  updateDestination();
}
function selectTab(tab,focus=false){
  const active=root.querySelector(`[data-guide="${tab}"]`);if(!active)return;
  root.querySelectorAll('[data-guide]').forEach(button=>{const selected=button===active;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1});
  const panel=root.querySelector('#stationNotes');panel.innerHTML=panels[tab];panel.setAttribute('aria-labelledby',active.id);
  updateDestination();if(focus)active.focus();
  const image=document.querySelector('#officialBoardImage');if(image){
    const fallback=()=>{image.closest('a').hidden=true;image.closest('figure').querySelector('figcaption').prepend('照片暂未加载，可打开下方官方说明。 ')};
    image.addEventListener('error',fallback,{once:true});if(image.complete&&!image.naturalWidth)fallback();
  }
}
root.querySelectorAll('[data-guide]').forEach(button=>button.addEventListener('click',()=>selectTab(button.dataset.guide)));
root.querySelector('.guide-tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tabs=[...root.querySelectorAll('[data-guide]')];let index=tabs.findIndex(x=>x.getAttribute('aria-selected')==='true');index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectTab(tabs[index].dataset.guide,true)});
from.addEventListener('input',updateRoute);to.addEventListener('input',updateRoute);
swap.onclick=()=>{[from.value,to.value]=[to.value,from.value];updateRoute()};
const hotelButton=root.querySelector('#routeHotel');
let hotelAddress='';
let stays=getJourneyStays();
let selectedDate='';
hotelButton.onclick=()=>{from.value='';to.value=hotelAddress;updateRoute()};
const routeDays={
  '2026-12-10':{title:'关西机场 → 京都梅小路',legs:[
    ['关西机场 → 京都站','关西机场站（JR／南海）','京都站（JR）'],
    ['京都站 → 梅小路京都西','京都站（JR）','梅小路京都西駅 京都']]},
  '2026-12-11':{title:'京都东山往返',legs:[
    ['梅小路京都西 → 五条坂','梅小路京都西駅 京都','五条坂 バス停 京都市東山区'],
    ['祇园 → 梅小路京都西','祇園 バス停 京都市東山区','梅小路京都西駅 京都']]},
  '2026-12-12':{title:'伏见稻荷 → 三得利 → 东寺',legs:[
    ['梅小路京都西 → 稻荷','梅小路京都西駅 京都','稲荷駅 JR 京都'],
    ['稻荷 → 长冈京接驳站','稲荷駅 JR 京都','JR長岡京駅 西口 京都府'],
    ['长冈京 → 东寺','JR長岡京駅 京都府','東寺 京都市南区']]},
  '2026-12-13':{title:'京都 → 奈良 → 大阪',legs:[
    ['近铁京都 → 近铁奈良','近鉄京都駅 京都','近铁奈良站'],
    ['近铁奈良 → 近铁日本桥','近铁奈良站','近鉄日本橋駅 大阪']]},
  '2026-12-14':{title:'难波取行李 → 临空城入住',legs:[
    ['南海难波 → 临空城','南海难波站','りんくうタウン駅 大阪府']]},
  '2026-12-15':{title:'临空城 → 关西机场',legs:[
    ['临空城 → 关西机场','りんくうタウン駅 大阪府','关西机场站（JR／南海）']]}
};
const dayCard=root.querySelector('#transitDay');
const dayDetails=root.querySelector('#transitDayDetails');
function routeLink([label,origin,destination,mode]){
  const action=document.createElement('a');
  action.className='wallet-action';
  action.textContent=label+' ↗';
  action.href=routeURL(origin,destination,mode);
  action.target='_blank';
  action.rel='noopener noreferrer';
  return action;
}
function renderTransitDay(panel){
  selectedDate=panel.querySelector('time').dateTime;
  const day=routeDays[selectedDate];
  const leaving=stays.find(stay=>stay.checkout===selectedDate);
  const staying=stays.find(stay=>stay.checkin&&stay.checkin<=selectedDate&&(!stay.checkout||selectedDate<stay.checkout));
  const hotel=staying||leaving;
  hotelAddress=hotel?.address||hotel?.routeName||hotel?.name||'';
  const changeHotel=selectedDate==='2026-12-14';
  hotelButton.hidden=!hotelAddress||changeHotel;
  hotelButton.textContent=hotel===leaving?'回酒店取行李':'去当天酒店';
  dayCard.hidden=!day;
  if(!day)return;
  const legs=[...day.legs];
  if(changeHotel){
    const hotelLegs=[];
    if(leaving){
      const pickup=['取行李 · '+leaving.name,'',leaving.address||leaving.routeName||leaving.name];
      legs.unshift(pickup);
      hotelLegs.push(pickup);
    }
    if(staying){
      const arrival=['临空城站步行入住 · '+staying.name,'りんくうタウン駅 大阪府',staying.address||staying.routeName||staying.name,'walking'];
      legs.push(arrival);
      hotelLegs.push(arrival);
    }
    document.getElementById('tripHotelChange').replaceChildren(...hotelLegs.map(routeLink));
  }
  root.querySelector('#transitDayTitle').textContent=day.title;
  root.querySelector('#transitDayRoutes').replaceChildren(...legs.map(routeLink));
  dayCard.querySelector('[data-open-suntory]').hidden=selectedDate!=='2026-12-12';
  dayDetails.href='#'+panel.querySelector('[data-day-route]').id;
}
const replyPairs={stop:[['停まります','停这一站'],['停まりません','不停这一站']],ticket:[['必要です','还要另买'],['不要です','不用另买']]};
document.addEventListener('click',event=>{
  const button=event.target.closest('#transitView [data-phrase], #suntoryDialog [data-phrase], #p2Phrases [data-phrase], #harukaAirportGuide [data-phrase]');if(!button)return;
  const answers=replyPairs[button.dataset.answer];
  const reply=answers?'<div class="station-replies">'+answers.map(([japanese,chinese])=>'<div><strong lang="ja">'+japanese+'</strong><span>'+chinese+'</span></div>').join('')+'</div>':'';
  const dialog=document.querySelector('#stationPhraseDialog');
  dialog.classList.remove('phrase-expanded');
  const place=button.dataset.phrasePlace??to.value.trim();
  dialog.querySelector('#stationPhraseContent').innerHTML=`<p class="travel-eyebrow" lang="ja">すみません。日本語がよく分かりません。</p><p class="phrase-jp" lang="ja">${esc(button.dataset.phrase)}</p>${place?`<p class="wallet-muted">目的地</p><p class="phrase-place" lang="${button.hasAttribute('data-phrase-place')?'ja':'zh-CN'}">${esc(place)}</p>`:''}${reply}<div class="station-phrase-actions">
    <button type="button" data-phrase-copy>复制日文</button>
    <button type="button" data-phrase-expand aria-pressed="false">全屏</button>
    <button type="button" id="closeStationPhrase">收起</button>
  </div><p role="status" class="status-line"></p><textarea hidden readonly aria-label="手动复制日文"></textarea>`;
  dialog.showModal();
  dialog.querySelector('#closeStationPhrase').onclick=()=>dialog.close();
  dialog.querySelector('[data-phrase-expand]').onclick=event=>{
    const expanded=dialog.classList.toggle('phrase-expanded');
    event.currentTarget.setAttribute('aria-pressed',String(expanded));
    event.currentTarget.textContent=expanded?'退出全屏':'全屏';
  };
  dialog.querySelector('[data-phrase-copy]').onclick=async ()=>{
    const status=dialog.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(button.dataset.phrase);
      status.textContent='已复制日文';
    } catch {
      const field=dialog.querySelector('textarea');
      field.value=button.dataset.phrase;
      field.hidden=false;
      field.focus();
      field.select();
      status.textContent='已选中日文，可手动复制';
    }
  };
});
document.querySelector('#stationPhraseDialog').addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.close()});
const dateNav=document.getElementById('itineraryDateNav');
const dayPanels=[...document.querySelectorAll('#itinerarySection .itinerary-day')];
const japanCalendar=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'});
const departureCalendar=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'});
const firstDate=dayPanels[0].querySelector('time').dateTime;
const departurePrep=document.getElementById('departurePrep');
let today=japanCalendar.format(new Date());
const dayButtons=new Map();
const transitNav=document.getElementById('transitDateNav');
function selectDay(panel){
  for(const [day,buttons] of dayButtons){
    day.hidden=day!==panel;
    for(const button of buttons)button.setAttribute('aria-pressed',String(day===panel));
  }
  panel.open=true;
  renderTransitDay(panel);
  window.dispatchEvent(new CustomEvent('trip-date-changed',{detail:panel.querySelector('time').dateTime}));
}
for(const panel of dayPanels){
  const date=panel.querySelector('summary time').dateTime;
  panel.id='trip-day-'+date;
  const buttons=[dateNav,transitNav].map(nav=>{
    const button=document.createElement('button');
    button.type='button';
    button.dataset.date=date;
    button.textContent=date.slice(5).replace('-','/');
    button.setAttribute('aria-label',panel.querySelector('summary').textContent);
    button.setAttribute('aria-controls',nav===dateNav?panel.id:dayCard.id);
    button.addEventListener('click',()=>{
      const top=nav.getBoundingClientRect().top;
      selectDay(panel);
      if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
      if(top<=1)nav.parentElement.scrollIntoView({block:'start'});
    });
    nav.append(button);
    return button;
  });
  dayButtons.set(panel,buttons);
}
function selectCalendarDay(followToday=true){
  for(const buttons of dayButtons.values()){
    for(const button of buttons){
      if(button.dataset.date===today)button.setAttribute('aria-current','date');
      else button.removeAttribute('aria-current');
    }
  }
  if(followToday){
    const panel=dayPanels.find(day=>day.querySelector('time').dateTime>=today)||dayPanels.at(-1);
    selectDay(panel);
  }
}
selectCalendarDay();
dateNav.hidden=transitNav.hidden=false;
window.addEventListener('journey-updated',event=>{
  stays=getJourneyStays(event.detail);
  const panel=dayPanels.find(day=>day.querySelector('time').dateTime===selectedDate);
  if(panel)renderTransitDay(panel);
});
dayDetails.addEventListener('click',()=>{
  document.querySelector('.bottom-nav [data-view="tripView"]').click();
  openTripAnchor(dayDetails.hash)?.scrollIntoView({block:'start'});
});
function refreshTripClock(){
  if(document.hidden)return;
  const now=new Date();
  const days=(Date.parse(firstDate)-Date.parse(departureCalendar.format(now)))/86400000;
  departurePrep.hidden=days<=0;
  if(days>0){
    document.getElementById('departureCountdown').textContent='距出发还有 '+days+' 天';
    document.getElementById('departureWeather').textContent=days<=2
      ?'今天看京都、奈良和大阪的预报，再决定是否加厚打底、带伞。'
      :'12 月 8–9 日看最新预报，再决定是否带伞。';
  }
  const date=japanCalendar.format(now);
  if(date!==today){
    const followToday=!location.hash&&(selectedDate===today||(today<firstDate&&selectedDate===firstDate));
    today=date;
    selectCalendarDay(followToday);
  }
}
refreshTripClock();
setInterval(refreshTripClock,60000);
document.addEventListener('visibilitychange',refreshTripClock);
window.addEventListener('pageshow',refreshTripClock);
const tripAnchors=[...dayPanels.map(panel=>'#'+panel.id),'#storeTax','#celebrityEventsTitle','#p2Tax','#naraTraffic','#toyoGuide','#harukaAirportGuide',
  '#departurePrep','#offlineKit','#clothingChecklist','#p2Phrases',
  ...dayPanels.map(panel=>'#'+panel.querySelector('[data-day-route]').id)];
function openTripAnchor(hash){
  if(!tripAnchors.includes(hash))return;
  const target=hash==='#departurePrep'&&departurePrep.hidden?dateNav:document.getElementById(hash.slice(1));
  if(!document.getElementById('tripView').classList.contains('active'))document.querySelector('.bottom-nav [data-view="tripView"]').click();
  showTripPane(target);
  const day=target?.closest('.itinerary-day');
  if(dayButtons.has(day))selectDay(day);
  for(let details=target?.closest('details');details;details=details.parentElement?.closest('details'))details.open=true;
  return target;
}
const returnBar=document.querySelector('#dayReturnBar');
const returnLink=document.querySelector('#dayReturnLink');
function guideOrigin(){
  if(history.state?.originDay===departurePrep.id&&!departurePrep.hidden)return departurePrep;
  return dayPanels.find(day=>day.id===history.state?.originDay);
}
function updateReturnLink(){
  const day=guideOrigin();
  returnBar.hidden=!day;
  if(!day)return;
  returnLink.href='#'+day.id;
  returnLink.textContent=day===departurePrep?'返回行前准备':'← 返回 '+day.querySelector('time').dateTime.slice(5).replace('-','/')+' 行程';
}
const kyotoGuideAnchors=['#kyotoBusGuide','#kyotoBikeGuide'];
function showTripAnchor(){
  if(kyotoGuideAnchors.includes(location.hash)){
    const target=document.getElementById(location.hash.slice(1));
    if(!root.classList.contains('active'))document.querySelector('.bottom-nav [data-view="transitView"]').click();
    target.open=true;
    target.scrollIntoView({block:'start'});
    return;
  }
  updateReturnLink();
  openTripAnchor(location.hash)?.scrollIntoView({block:'start'});
}
document.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('a[href^="#"]');
  if(!link)return;
  const hash=link.hash;
  if(link===returnLink){
    event.preventDefault();
    history.replaceState(null,'',hash);
    showTripAnchor();
    document.querySelector(hash+' > summary, '+hash+' > h3')?.focus({preventScroll:true});
    return;
  }
  if(!tripAnchors.includes(hash)&&!hash.startsWith('#shop-'))return;
  const origin=guideOrigin()||link.closest('#itinerarySection .itinerary-day, #departurePrep');
  if(!origin)return;
  event.preventDefault();
  if(!guideOrigin())history.replaceState(null,'','#'+origin.id);
  if(location.hash!==hash)history.pushState({originDay:origin.id},'',hash);
  // Shopping cards and trip guides share the same fragment navigation.
  window.dispatchEvent(new Event('hashchange'));
},true);
document.addEventListener('click',event=>{
  const switcher=event.target.closest('.trip-switch button,#itineraryDateNav button,#transitDateNav button');
  if(!switcher)return;
  const origin=switcher.getAttribute('aria-controls')==='tripResources'
    ? guideOrigin()||dayPanels.find(day=>!day.hidden) : null;
  history.replaceState(origin?{originDay:origin.id}:null,'',location.pathname+location.search);
  updateReturnLink();
});
const suntoryDialog=document.querySelector('#suntoryDialog');
document.addEventListener('click',event=>{
  if(!event.target.closest('[data-open-suntory]'))return;
  const fromDay=event.target.closest('#itinerarySection .itinerary-day');
  suntoryDialog.querySelector('form button').textContent=fromDay
    ? '返回 '+fromDay.querySelector('time').dateTime.slice(5).replace('-','/')+' 行程':'关闭';
},true);
suntoryDialog.addEventListener('close',()=>{suntoryDialog.querySelector('form button').textContent='关闭'});
window.addEventListener('hashchange',showTripAnchor);
updateReturnLink();
if(tripAnchors.includes(location.hash)||kyotoGuideAnchors.includes(location.hash))requestAnimationFrame(showTripAnchor);
for(const hash of kyotoGuideAnchors){
  root.querySelector(`a[href="${hash}"]`).addEventListener('click',()=>{
    document.getElementById(hash.slice(1)).open=true;
  });
}
selectTab('tickets');updateRoute();
