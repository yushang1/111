const panel=document.getElementById('offlineKit');
const status=document.getElementById('offlineStatus');
const button=document.getElementById('offlineCheck');
const workers=navigator.serviceWorker;
let registration;
let generation=0;
let needsRepair=false;

function connect(){
  registration??=workers.register('sw.js',{updateViaCache:'none'}).catch(error=>{
    registration=null;
    throw error;
  });
  return registration;
}

function checkWorker(worker,repair){
  return new Promise((resolve,reject)=>{
    const channel=new MessageChannel();
    const timer=setTimeout(()=>{
      channel.port1.close();
      reject(new Error('Offline check timed out'));
    },repair?45000:5000);
    channel.port1.onmessage=event=>{
      clearTimeout(timer);
      channel.port1.close();
      if(typeof event.data?.textReady==='boolean'&&typeof event.data?.mapReady==='boolean')resolve(event.data);
      else reject(new Error('Cache unavailable'));
    };
    worker.postMessage({type:'trip-offline-kit',repair},[channel.port2]);
  });
}

async function refresh(repair=false){
  const id=++generation;
  button.disabled=true;
  status.textContent=repair?'正在补存这台设备缺少的资料…':'正在检查这台设备…';
  try{
    const subscription=await connect();
    if(!workers.controller){
      if(repair&&!subscription.installing)await subscription.update();
      if(id!==generation)return;
      needsRepair=true;
      status.textContent=navigator.onLine
        ?'首次保存需要联网。请保持页面打开，完成后这里会显示结果。'
        :'这台设备还没有可以打开的离线版本。请联网后重试。';
      button.textContent='重新检查';
      return;
    }
    const {textReady,mapReady}=await checkWorker(workers.controller,repair);
    if(id!==generation)return;
    needsRepair=!textReady||!mapReady;
    if(!textReady)status.textContent='文字资料还没存齐。联网后可补存。';
    else if(!mapReady)status.textContent='当天行程、换票、酒店地址和日语卡可离线打开。奈良市区图还没存齐。';
    else status.textContent='离线资料已就绪。断网也能打开行程、换票、酒店地址、日语卡和奈良市区图。';
    button.textContent=needsRepair?'补存缺少的资料':'重新检查';
  }catch{
    if(id!==generation)return;
    needsRepair=true;
    status.textContent='暂时无法确认离线资料。请联网后再检查。';
    button.textContent='重新检查';
  }finally{
    if(id===generation)button.disabled=false;
  }
}

if(workers&&globalThis.isSecureContext){
  // Register early so a first visit can prepare the guides before the panel is opened.
  connect().catch(()=>{});
  const checkIfOpen=()=>{if(panel.open)refresh()};
  panel.addEventListener('toggle',checkIfOpen);
  workers.addEventListener('controllerchange',checkIfOpen);
  window.addEventListener('pageshow',checkIfOpen);
  button.addEventListener('click',()=>refresh(needsRepair));
  if(panel.open)refresh();
}else{
  status.textContent='这个浏览器无法保存离线资料。可用手机的 Safari 或 Chrome 打开本页。';
  button.hidden=true;
}
