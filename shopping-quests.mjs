import {showTripPane} from './trip-panes.mjs';
import {ATTRACTION_VISITS, renderAttractionVisit} from './attraction-visits.mjs?v=20261201';
import './osaka-shops.mjs';

const list = document.querySelector('#shoppingQuestList');
const status = document.querySelector('#shoppingQuestStatus');
const customsUrl = 'https://online.customs.gov.cn/static/pages/guides/000629017001/000629017001.html';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]);

function link(url, label) {
  return `<a class="wallet-action" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ↗</a>`;
}

function renderSources(sources = []) {
  return sources.length ? `<div class="wallet-actions">${sources.map(({url, label}) => link(url, label)).join('')}</div>` : '';
}

function renderProducts(products = []) {
  if (!products.length) return '';
  return `<h5>商品清单 · 库存待确认</h5><ul class="shopping-products">${products.map(product => {
    const {name, japaneseName, JAN, storeNumber, priceReference, onlinePrice, targetPrice, notes, copy, priority, sources} = product;
    return `<li>
      <p class="wallet-note"><strong>${escape(name)}</strong>${priority ? ` <span class="itinerary-status">${escape(priority)}</span>` : ''}
        ${japaneseName ? `<br><span lang="ja">${escape(japaneseName)}</span>` : ''}
        ${JAN ? `<br>JAN ${escape(JAN)}` : ''}${storeNumber ? `<br>店号 ${escape(storeNumber)}` : ''}
        ${priceReference ? `<br>${escape(priceReference)}` : ''}${onlinePrice ? `<br>线上参考：${escape(onlinePrice)}` : ''}
        ${targetPrice ? `<br>个人入手目标：${escape(targetPrice)}` : ''}${notes ? `<br>${escape(notes)}` : ''}
      </p>
      ${copy ? `<button class="wallet-action" type="button" data-copy-text="${escape(copy)}">${JAN ? '复制日文和 JAN' : '复制询问日文'}</button>` : ''}
      ${renderSources(sources)}
    </li>`;
  }).join('')}</ul>`;
}

function openShoppingCard(hash) {
  if (!hash.startsWith('#shop-')) return;
  const card = document.getElementById(hash.slice(1));
  showTripPane(card);
  for(let details=card;details;details=details.parentElement?.closest('details'))details.open=true;
  return card;
}

document.querySelector('#itinerarySection').addEventListener('click', event => {
  const link = event.target.closest('a[href^="#shop-"]');
  if (link) openShoppingCard(link.hash);
});

function shoppingCard(place) {
  const {id, name, japaneseName, address, region, category, officialUrl, mapSearchUrl, note, shoppingQuest} = place;
  const {hours, dates, routeNote, adult, priority, sources, products, checkedAt} = shoppingQuest;
  const visit = ATTRACTION_VISITS[id];
  return `<details id="shop-${escape(id)}" class="wallet-card itinerary-day">
    <summary>${escape(name)} ${adult ? '<span class="itinerary-status pending">成人相关</span>' : ''}<br>
      <span class="wallet-dates">${escape(region)} · ${escape(category)} · ${escape(dates)}</span>${priority ? ` <span class="itinerary-status">${escape(priority)}</span>` : ''}
    </summary>
    <div class="celebrity-event-body">
      <p class="wallet-note"><strong>日文原名</strong>　<span lang="ja">${escape(japaneseName)}</span><br>
        <strong>地址</strong>　<span lang="ja">${escape(address)}</span><br>
        ${hours ? `<strong>营业时间（JST）</strong>　${escape(hours)}` : ''}</p>
      ${visit ? renderAttractionVisit(visit, escape) : ''}
      <p class="wallet-note"><strong>特色</strong>　${escape(note)}</p>
      <p class="wallet-note"><strong>日期安排</strong>　${escape(dates)}。${escape(routeNote)}</p>
      ${adult ? `<p class="wallet-note"><strong>中国海关</strong>　禁止携带或邮寄含有宣扬淫秽内容的印刷品及音像制品进境。<br><a href="${customsUrl}" target="_blank" rel="noopener noreferrer">海关总署规定（第二、四条） ↗</a></p>` : ''}
      <div class="wallet-actions">
        ${link(mapSearchUrl, 'Google 地图')}
        ${link(officialUrl, '官方资料')}
        <button type="button" class="wallet-action" data-route="${escape(japaneseName + ' ' + address)}">查乘车路线 ↗</button>
      </div>
      ${renderSources(sources)}
      ${checkedAt ? `<p class="wallet-muted">门店资料核对 ${escape(checkedAt)}</p>` : ''}
      ${renderProducts(products)}
    </div>
  </details>`;
}

async function loadShoppingPlaces() {
  try {
    const response = await fetch('shopping-places.json', {cache: 'no-cache'});
    if (!response.ok) throw new Error('Shopping data unavailable');
    const {places} = await response.json();
    const groups = new Map();
    for (const place of places) {
      const group = place.region === '临空城' ? place.region : place.city;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(place);
    }
    list.innerHTML = [...groups].map(([group, items]) => `
      <h5>${escape(group)}</h5>
      <div class="wallet-grid itinerary-days">${items.map(shoppingCard).join('')}</div>
    `).join('');
    status.textContent = `${places.length} 处购物地点`;
    openShoppingCard(location.hash)?.scrollIntoView();
  } catch {
    status.textContent = '购物地点加载失败，请刷新页面。';
  }
}

loadShoppingPlaces();

window.addEventListener('hashchange', () => openShoppingCard(location.hash)?.scrollIntoView());
