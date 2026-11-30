import {ATTRACTION_VISITS, renderAttractionVisit} from './attraction-visits.mjs?v=20261201';

const list = document.querySelector('#shoppingQuestList');
const status = document.querySelector('#shoppingQuestStatus');
const customsUrl = 'https://online.customs.gov.cn/static/pages/guides/000629017001/000629017001.html';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]);

function link(url, label) {
  return `<a class="wallet-action" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

function shoppingCard(place) {
  const {id, name, japaneseName, address, region, category, officialUrl, mapSearchUrl, note, shoppingQuest} = place;
  const {hours, dates, routeNote, adult} = shoppingQuest;
  const visit = ATTRACTION_VISITS[id];
  return `<details class="wallet-card itinerary-day">
    <summary>${escape(name)} ${adult ? '<span class="itinerary-status pending">成人相关</span>' : ''}<br>
      <span class="wallet-dates">${escape(region)} · ${escape(category)} · ${escape(dates)}</span>
    </summary>
    <div class="celebrity-event-body">
      <p class="wallet-note"><strong>日文原名</strong>　<span lang="ja">${escape(japaneseName)}</span><br>
        <strong>地址</strong>　<span lang="ja">${escape(address)}</span><br>
        ${visit ? '' : `<strong>营业时间（JST）</strong>　${escape(hours)}`}</p>
      ${visit ? renderAttractionVisit(visit, escape) : ''}
      <p class="wallet-note"><strong>特色</strong>　${escape(note)}</p>
      <p class="wallet-note"><strong>日期安排</strong>　${escape(dates)}。${escape(routeNote)}</p>
      ${adult ? `<p class="wallet-note"><strong>中国海关</strong>　禁止携带或邮寄含有宣扬淫秽内容的印刷品及音像制品进境。<br><a href="${customsUrl}" target="_blank" rel="noopener noreferrer">海关总署规定（第二、四条） ↗</a></p>` : ''}
      <div class="wallet-actions">
        ${link(mapSearchUrl, 'Google 地图')}
        ${link(officialUrl, '官方资料')}
        <button type="button" class="wallet-action" data-route="${escape(japaneseName + ' ' + address)}">查乘车路线 ↗</button>
      </div>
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
  } catch {
    status.textContent = '购物地点加载失败，请刷新页面。';
  }
}

loadShoppingPlaces();
