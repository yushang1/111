const categories=['餐饮','交通','购物','门票体验','住宿','其他'];
const payments=['现金','ICOCA','银行卡','支付宝','支付宝（花呗）','微信','其他'];
const currencies={JPY:'日元',CNY:'元人民币'};
const format=new Intl.NumberFormat('zh-CN',{maximumFractionDigits:2});
const validDate=date=>typeof date==='string'&&/^2026-12-1[0-5]$/.test(date);

export function cleanExpenses(records){
  if(!Array.isArray(records))return [];
  const seen=new Set(),result=[];
  for(const item of records){
    if(!item||typeof item.id!=='string'||!item.id||seen.has(item.id)||!validDate(item.date))continue;
    if(!Object.hasOwn(currencies,item.currency)||!Number.isSafeInteger(item.units)||item.units<=0||item.units>999999999)continue;
    seen.add(item.id);
    result.push({id:item.id,date:item.date,currency:item.currency,units:item.units,
      category:categories.includes(item.category)?item.category:'其他',
      payment:payments.includes(item.payment)?item.payment:'',
      note:typeof item.note==='string'?item.note.slice(0,100):''});
  }
  return result;
}
// Store yen and fen as integers so repeated additions stay exact.
export function parseUnits(value,currency){
  const raw=value.trim();
  if(!(currency==='JPY'?/^\d+$/:/^\d+(?:\.\d{1,2})?$/).test(raw))return 0;
  const [whole,fraction='']=raw.split('.');
  const units=currency==='JPY'?Number(whole):Number(whole)*100+Number(fraction.padEnd(2,'0'));
  return Number.isSafeInteger(units)&&units>0&&units<=999999999?units:0;
}
function money(units,currency){
  return format.format(currency==='JPY'?units:units/100)+' '+currencies[currency];
}
export function totalText(records){
  const sums={JPY:0,CNY:0};
  for(const item of records)sums[item.currency]+=item.units;
  return Object.keys(sums).filter(c=>sums[c]).map(c=>money(sums[c],c)).join(' ＋ ')||'0 日元';
}
const validYen=value=>Number.isSafeInteger(value)&&value>=0&&value<=999999999;
export function cleanCashWallet(value){
  if(!validYen(value?.opening))return null;
  return {opening:value.opening};
}
export function cashSpent(records){
  return records.reduce((sum,item)=>sum+(item.currency==='JPY'&&item.payment==='现金'?item.units:0),0);
}
export function setupExpenses(readJourney,saveJourney,makeId){
  const byId=id=>document.getElementById(id);
  const form=byId('expenseForm'),fields=form.elements,dialog=byId('expenseDialog');
  const dates=[...document.querySelectorAll('.itinerary-day summary time')].map(time=>time.dateTime);
  let date=document.querySelector('#itineraryDateNav [aria-pressed="true"]')?.dataset.date||dates[0];
  let editing=null;
  for(const day of dates)fields.day.add(new Option(day.slice(5).replace('-','/'),day));
  for(const category of categories)fields.category.add(new Option(category,category));
  for(const payment of payments)fields.payment.add(new Option(payment,payment));
  const cashForm=byId('cashForm'),cashFields=cashForm.elements;
  function fillCashForm(){
    const wallet=readJourney().cashWallet;
    cashFields.opening.value=wallet?.opening??'';
    byId('cashStatus').textContent='';
  }
  byId('cashWallet').addEventListener('toggle',event=>{
    if(event.currentTarget.open)fillCashForm();
  });
  cashForm.onsubmit=event=>{
    event.preventDefault();
    const opening=cashFields.opening.value.trim();
    if(!/^\d{1,9}$/.test(opening)){
      byId('cashStatus').textContent='金额请填非负整数日元。';return;
    }
    const data=readJourney();
    data.cashWallet={opening:Number(opening)};
    if(!saveJourney(data)){byId('cashStatus').textContent='未能保存，请检查浏览器存储空间。';return}
    render(data);byId('cashWallet').open=false;
  };
  function render(data=readJourney()){
    const records=data.expenses;
    const daily=records.filter(x=>x.date===date);
    byId('expenseSummary').textContent=date.slice(5).replace('-','/')+' 当天支出 '+totalText(daily);
    byId('expenseTotal').textContent='全程已记支出 '+totalText(records);
    const throughDay=records.filter(item=>item.date<=date);
    const wallet=data.cashWallet,spent=cashSpent(throughDay);
    byId('cashSummary').textContent=wallet?'旅行钱包 · 起始现金 '+money(wallet.opening,'JPY')+'（修改）':'旅行钱包 · 设置起始现金';
    byId('cashCarry').hidden=!wallet;
    if(wallet){
      const dayCash=cashSpent(daily);
      byId('cashCarry').textContent='当天起始 '+money(wallet.opening-spent+dayCash,'JPY')+' · 现金支出 '+money(dayCash,'JPY')+' · 剩余 '+money(wallet.opening-spent,'JPY');
    }
    const unmarked=throughDay.filter(item=>item.currency==='JPY'&&!item.payment).length;
    byId('cashDetail').hidden=!wallet||!unmarked;
    byId('cashDetail').textContent=unmarked?'截至当天有 '+unmarked+' 笔日元支出未填付款方式。':'';
    byId('expenseDays').replaceChildren(...dates.map(day=>{
      const row=document.createElement('tr');
      if(day===date)row.className='ledger-selected';
      const sameDay=records.filter(item=>item.date===day);
      const cumulative=records.filter(item=>item.date<=day);
      const label=document.createElement('th');
      label.scope='row';label.textContent=day.slice(5).replace('-','/');
      row.append(label);
      for(const group of [sameDay,cumulative]){
        const cell=document.createElement('td');
        cell.textContent=group.length?totalText(group):'—';
        row.append(cell);
      }
      return row;
    }));
    byId('expenseListTitle').textContent='当天明细（'+daily.length+' 笔）';
    byId('expenseList').replaceChildren(...daily.slice().reverse().map(item=>{
      const row=document.createElement('li'),label=document.createElement('span'),amount=document.createElement('button');
      label.textContent=[item.category,item.note,item.payment].filter(Boolean).join(' · ');
      amount.type='button';amount.className='wallet-edit';amount.textContent=money(item.units,item.currency)+' · 编辑';
      amount.onclick=()=>open(item);
      row.append(label,amount);
      return row;
    }));
    byId('expenseBreakdown').textContent=daily.length?categories.flatMap(category=>{
      const group=daily.filter(x=>x.category===category);
      return group.length?[category+' '+totalText(group)]:[];
    }).join('　·　'):'当天还没有记录。';
  }
  function open(item){
    editing=item?.id||null;
    form.reset();fields.day.value=item?.date||date;
    fields.currency.value=item?.currency||'JPY';
    fields.amount.value=item?String(item.currency==='JPY'?item.units:item.units/100):'';
    fields.category.value=item?.category||'其他';fields.payment.value=item?.payment||'';
    fields.note.value=item?.note||'';
    byId('expenseEditorTitle').textContent=item?'编辑支出':'记一笔';
    byId('expenseError').textContent='';
    byId('expenseRemove').hidden=!item;
    dialog.showModal();fields.amount.focus();
  }
  function persist(remove=false){
    const data=readJourney(),index=data.expenses.findIndex(x=>x.id===editing);
    if(editing&&index<0){byId('expenseError').textContent='这笔记录已变更，请关闭后重新选择。';return}
    if(remove)data.expenses.splice(index,1);
    else{
      const currency=fields.currency.value,units=parseUnits(fields.amount.value,currency);
      if(!units){byId('expenseError').textContent=currency==='JPY'?'请输入有效的日元正整数。':'请输入有效金额，最多两位小数。';fields.amount.focus();return}
      const item={id:editing||makeId(),date:fields.day.value,currency,units,category:fields.category.value,payment:fields.payment.value,note:fields.note.value.trim()};
      if(editing)data.expenses[index]=item;
      else data.expenses.push(item);
    }
    if(!saveJourney(data)){byId('expenseError').textContent='未能保存，请检查浏览器存储空间。';return}
    dialog.close();
    if(!remove&&fields.day.value!==date)document.querySelector('#itineraryDateNav [data-date="'+fields.day.value+'"]')?.click();
    render(data);
  }
  document.querySelectorAll('[data-add-expense]').forEach(button=>button.addEventListener('click',()=>open()));
  byId('expenseCancel').onclick=()=>dialog.close();
  byId('expenseRemove').onclick=()=>{if(confirm('删除这笔支出？'))persist(true)};
  form.onsubmit=event=>{event.preventDefault();persist()};
  window.addEventListener('trip-date-changed',event=>{date=event.detail;byId('cashWallet').open=false;render()});
  window.addEventListener('journey-updated',event=>{render(event.detail);if(byId('cashWallet').open)fillCashForm()});
  window.addEventListener('storage',event=>{if(!event.key||event.key==='kansai-journey-v2')render()});
  render();
}
