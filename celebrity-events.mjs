const dateFilter = document.querySelector('#celebrityEventDate');
const list = document.querySelector('#celebrityEventList');
const status = document.querySelector('#celebrityEventStatus');

const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]);
const field = value => escape(value || '待确认');
const dateLabel = date => {
  if (!date) return '日期待确认';
  const [year, month, day] = date.split('-').map(Number);
  return `${year}年${month}月${day}日`;
};

function sourceLink(value, label) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:') {
      return `<a class="wallet-action" href="${escape(url.href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
    }
  } catch {
    // An unpublished or missing link can be left blank in the activity list.
  }
  return '';
}

function eventCard(event) {
  const {name, artist, date, time, city, place, address, fee, type, participation, fit, conflict, adult, url, referenceUrl} = event;
  const when = date ? `<time datetime="${escape(date)}">${dateLabel(date)}</time>` : dateLabel(date);
  const route = address ? `<button type="button" class="wallet-action" data-route="${escape(address)}">查乘车路线 ↗</button>` : '';
  return `<details class="wallet-card itinerary-day" data-event-date="${escape(date || 'pending')}">
    <summary>${when} · ${field(time)} · ${field(city)}<br>${field(name)} ${adult ? '<span class="itinerary-status pending">成人相关</span>' : ''}</summary>
    <div class="celebrity-event-body">
      <p class="wallet-note"><strong>艺人</strong>　${field(artist)}<br><strong>类型</strong>　${field(type)}</p>
      <p class="wallet-note"><strong>地点</strong>　${field(place)}<br><strong>费用</strong>　${field(fee)}</p>
      <p class="wallet-note"><strong>参与方式</strong>　${field(participation)}</p>
      <p class="wallet-note"><strong>行程匹配度</strong>　<span class="itinerary-status${fit === '较高' ? '' : ' pending'}">${field(fit)}</span><br><strong>冲突提示</strong>　${field(conflict)}</p>
      <div class="wallet-actions">${sourceLink(url, '原始公告') || '<span class="wallet-muted">原始链接待确认</span>'}${sourceLink(referenceUrl, '官方补充来源')}${route}</div>
    </div>
  </details>`;
}

async function loadEvents() {
  try {
    const response = await fetch('celebrity-events.json?v=visit-audit-20261207', {cache: 'no-cache'});
    if (!response.ok) throw new Error('Event data unavailable');
    const {events} = await response.json();
    events.sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999') || (a.time || '99').localeCompare(b.time || '99'));
    for (const date of new Set(events.map(event => event.date || ''))) {
      dateFilter.add(new Option(dateLabel(date), date || 'pending'));
    }
    list.innerHTML = events.map(eventCard).join('');
    dateFilter.disabled = !events.length;
    const filter = () => {
      let count = 0;
      for (const card of list.children) {
        card.hidden = Boolean(dateFilter.value && card.dataset.eventDate !== dateFilter.value);
        if (!card.hidden) count++;
      }
      status.textContent = count ? `${count} 项候选` : '暂无活动';
    };
    dateFilter.addEventListener('change', filter);
    filter();
  } catch {
    status.textContent = '活动加载失败，请刷新页面。';
  }
}

loadEvents();
