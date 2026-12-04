import {japanClock} from './meal-hours.mjs';

export function setupMealPicker(root, onChange, initial) {
  const tripDays = ['10','11','12','13','14','15'];
  root.innerHTML = `<label>用餐时间<select data-period>
    <option value="all">不限时间</option><option value="now">日本现在</option>
    <option value="11:00">午饭 · 11:00</option><option value="18:00">晚饭 · 18:00</option>
    <option value="22:00">夜宵 · 22:00</option><option value="custom">自选时间</option>
  </select></label><label data-date-field hidden>日期<select data-date><option value="today">日本今天</option>${
    tripDays.map(day => '<option value="2026-12-' + day + '">12/' + day + '</option>').join('')
  }</select></label><label data-time-field hidden>日本时间<input type="time" value="11:00" required></label>
  <small data-hint></small>`;
  const period = root.querySelector('[data-period]');
  const date = root.querySelector('[data-date]');
  const time = root.querySelector('input');
  period.value = initial;
  function read() {
    const clock = japanClock();
    const customDay = !['now','all'].includes(period.value);
    return {
      date:customDay && date.value !== 'today' ? date.value : clock.date,
      time:period.value === 'custom' ? time.value : customDay ? period.value : clock.time,
      filter:period.value !== 'all'
    };
  }
  function refresh() {
    const query = read();
    root.querySelector('[data-date-field]').hidden = ['now','all'].includes(period.value);
    root.querySelector('[data-time-field]').hidden = period.value !== 'custom';
    root.querySelector('[data-hint]').textContent = query.filter
      ? (query.time ? '日本 ' + query.date.slice(5).replace('-','/') + ' ' + query.time + ' · 按常规营业时间筛选，临休、售完及余位以门店为准。' : '请选择用餐时间。')
      : '卡片显示日本当前时段；临休、售完及余位以门店为准。';
  }
  root.addEventListener('change', () => { refresh(); onChange(); });
  refresh();
  return {read,refresh,select(day, value) {date.value=day;period.value=value;refresh();},reset() {period.value=initial;date.value='today';time.value='11:00';refresh();}};
}
