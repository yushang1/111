const firstDay = '2026-12-10';
const lastDay = '2026-12-15';
const departureTime = Date.parse('2026-12-10T11:30:00+08:00');
const japanCalendar = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit'});
const shanghaiCalendar = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'});

const days = {
  '2026-12-10': {
    title: '出发去京都',
    stops: [['08:30 北京时间', '目标到浦东 T2'], ['15:00 日本时间', 'CA857 抵关西 T1']],
    actions: [['入境与取行李', '#japanEntryGuide'], ['HARUKA 换纸票', '#harukaAirportGuide'], ['京都站到酒店', '#day-route-10']],
    meal: ['五条附近吃的', '京都', '五条站']
  },
  '2026-12-11': {
    title: '清水寺、东山与祇园',
    stops: [['上午', '清水寺 → 三年坂、二年坂'], ['下午', '祇园散步，走累了就回五条']],
    actions: [['东山往返', '#day-route-11'], ['五条小店', '#gojo-nearby'], ['日本限定', '#limited-hunt']],
    meal: ['找京都吃的', '京都']
  },
  '2026-12-12': {
    title: '伏见稻荷、三得利与东寺',
    stops: [['早上', '先走伏见稻荷'], ['14:35 已预约', '三得利试饮，提前到厂']],
    actions: [['三得利接驳', 'suntory'], ['当天交通', '#day-route-12'], ['日本限定', '#limited-hunt']],
    meal: ['找京都吃的', '京都']
  },
  '2026-12-13': {
    title: '奈良看鹿，晚上到大阪',
    stops: [['早上', '五条退房 → 近铁京都站'], ['到近铁奈良站', '先寄行李，再去奈良公园']],
    actions: [['站内找寄存柜', '#nara-locker-directions'], ['马拉松中文图', '#naraTraffic'], ['奈良去大阪', '#day-route-13']],
    meal: ['近铁奈良站吃的', '奈良', '近铁奈良站']
  },
  '2026-12-14': {
    title: '大阪逛到晚，去临空城',
    stops: [['早上', '问多美迎最晚取箱时间'], ['晚饭后', '取箱 → 南海难波 → 临空城']],
    actions: [['梅田吃喝周边', '#day-umeda-14'], ['南海班次与入住', '#day-route-14'], ['日本限定', '#limited-hunt']],
    meal: ['找梅田吃的', '大阪', '梅田']
  },
  '2026-12-15': {
    title: '临空城逛一会儿，回家',
    stops: [['12:30 日本时间', '目标到关西机场 T1'], ['16:30 日本时间', '航班起飞，按票面核对']],
    actions: [['酒店到机场', '#day-route-15'], ['退税与托运', '#p2Tax'], ['临空城上午可逛', '#day-rinku-morning-15']],
    meal: ['找临空城吃的', '大阪', '临空城站']
  }
};

const dashboard = document.getElementById('tripDashboard');
const dateLabel = document.getElementById('tripDashboardDate');
const departure = document.getElementById('departurePrep');
const departureLabel = document.getElementById('departureCountdown');
const hotelCard = document.getElementById('tripHotelCard');
const progress = document.getElementById('preflightProgress');
const checks = [...document.querySelectorAll('[data-preflight]')];
const preflightKey = 'kansai-preflight-20261210';
let currentDate = '';

for (const check of checks) {
  try {
    check.checked = localStorage.getItem(preflightKey + '-' + check.dataset.preflight) === '1';
  } catch {}
  check.addEventListener('change', () => {
    try {
      localStorage.setItem(preflightKey + '-' + check.dataset.preflight, check.checked ? '1' : '0');
    } catch {}
    updateProgress();
  });
}

function updateProgress() {
  progress.textContent = checks.filter(check => check.checked).length + '/' + checks.length;
}
updateProgress();

function dateText(date) {
  return date.slice(5).replace('-', '/');
}

export function tripLocalToday(now = new Date()) {
  return (now.getTime() < departureTime ? shanghaiCalendar : japanCalendar).format(now);
}

export function refreshTripDashboard(today, now = new Date()) {
  if (!currentDate) return;
  const chinaDate = shanghaiCalendar.format(now);
  const beforeDeparture = now.getTime() < departureTime;
  const untilDeparture = (Date.parse(firstDay) - Date.parse(chinaDate)) / 86400000;
  const relation = beforeDeparture && currentDate === firstDay
    ? untilDeparture === 0 ? '今天出发' : untilDeparture === 1 ? '明天出发' : '即将出发'
    : currentDate === today ? '今天' : today > lastDay ? '旅程回顾' : '';
  const dayNumber = Object.keys(days).indexOf(currentDate) + 1;
  dateLabel.textContent = [relation, dateText(currentDate), `第 ${dayNumber} 天`].filter(Boolean).join(' · ');
  departure.hidden = !beforeDeparture || currentDate !== firstDay;
  departureLabel.textContent = untilDeparture > 1 ? `距出发还有 ${untilDeparture} 天` : untilDeparture === 1 ? '今晚最后确认' : '出门前最后确认';
}

export function setDashboardHotel(stay) {
  hotelCard.hidden = !stay?.name;
  if (!stay?.name) return;
  hotelCard.dataset.phrase = 'ホテル名と住所です。';
  hotelCard.dataset.phrasePlace = [stay.routeName || stay.name, stay.address].filter(Boolean).join('\n');
}

export function renderTripDashboard(date, today) {
  if (date === currentDate) {
    refreshTripDashboard(today);
    return;
  }
  currentDate = date;
  const day = days[date];
  dashboard.hidden = !day;
  if (!day) return;
  document.getElementById('tripDashboardTitle').textContent = day.title;
  document.getElementById('tripDashboardStops').replaceChildren(...day.stops.map(([time, name]) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    const value = document.createElement('strong');
    label.textContent = time;
    value.textContent = name;
    item.append(label, value);
    return item;
  }));
  const actions = day.actions.map(([label, href]) => {
    const isGuide = href === 'suntory';
    const action = document.createElement(isGuide ? 'button' : 'a');
    if (isGuide) {
      action.type = 'button';
      action.dataset.openSuntory = '';
    } else {
      action.href = href;
    }
    action.textContent = label;
    return action;
  });
  const [label, city, anchor] = day.meal;
  const meal = document.createElement('button');
  meal.type = 'button';
  meal.textContent = label;
  meal.dataset.nearbyMeal = city;
  meal.dataset.mealDate = date;
  if (anchor) meal.dataset.mealAnchor = anchor;
  document.getElementById('tripDashboardActions').replaceChildren(...actions, meal);
  refreshTripDashboard(today);
}
