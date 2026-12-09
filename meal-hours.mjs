// Regular service windows from the branch sources in food-booking.mjs.
// A cutoff can represent the last food order or last admission, whichever is earlier.
const every = [0,1,2,3,4,5,6];
const weekdays = [1,2,3,4,5];
const weekend = [0,6];
const schedules = new Map();
const temporaryClosures = new Map([
  ['p1b-izasa-todaiji', new Set(['2026-12-07', '2026-12-14', '2026-12-21'])],
  ['p136', new Set(['2026-12-11', '2026-12-15'])],
]);
function minutes(time) {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}
function slot(start, end, cutoff) {
  const opens = minutes(start);
  let closes = minutes(end);
  if (closes <= opens) closes += 1440;
  let until = cutoff ? minutes(cutoff) : closes;
  if (until < opens) until += 1440;
  return {opens, closes, until, start, end, cutoff};
}
function add(ids, days, ...windows) {
  for (const id of ids.split(' ')) {
    if (!schedules.has(id)) schedules.set(id, new Map());
    for (const day of days) schedules.get(id).set(day, windows);
  }
}
add('gojo-santoku', weekdays,slot('18:00','24:00','23:00'));
add('gojo-santoku', weekend,slot('17:00','24:00','23:00'));
add('gojo-otonari', [0,2,3,4,5,6],slot('17:00','24:00'));
add('gojo-issun', every,slot('08:00','20:30'));
add('gojo-pine', every,slot('09:00','17:00'));
add('nab3477f9525c', every,slot('08:00','18:00'));
add('nc0a7e9b37aeb w261116-sot-shichijo', every, slot('08:00','18:00'));
add('nf0f9a8673f57', weekdays, slot('08:00','16:00','15:30'));
add('nf0f9a8673f57', weekend, slot('08:00','17:00','16:30'));
add('n584d3d5cd55f', every, slot('11:00','18:00','17:10'));
add('nb54f33e76dd3', every, slot('11:00','22:00','21:00'));
add('nd407cad91889', every, slot('07:00','14:30'));
add('n11240048d43b', every, slot('17:00','23:00','22:00'));
add('nf218614ce0c5', every, slot('10:30','20:30','19:30'));
add('w261126-mugesanbo', every, slot('11:00','20:00','19:00'));
add('p1b-tokichi-takashimaya', every, slot('10:30','20:00','19:00'));
add('w261116-yukou-kawaramachi', every, slot('11:00','22:00'));
add('nfe5fab82585e', every, slot('11:00','14:30'),slot('17:30','21:00'));
add('p1b-shizuka-koen', [1,3,4,5],slot('11:00','15:00','15:00'));
add('p1b-shizuka-koen', weekend,slot('11:00','16:00','16:00'));
add('p1b-hiraso-nara', [0,2,3,4,5,6],slot('11:30','14:30','14:30'),slot('14:30','17:00'),slot('17:00','20:00','20:00'));
add('p1b-kamameshi-naraya', [0,1,2,3,4,6],slot('11:30','16:00','15:30'));
add('p1b-kamameshi-naraya', [5]);
add('p1b-yamato-ramen-jo', weekdays,slot('10:00','17:00'));
add('p1b-yamato-ramen-jo', weekend,slot('10:00','18:00'));
add('p1b-izasa-todaiji', every,slot('11:00','17:00','16:00'));
add('p1b-the-bar-osaka', every,slot('11:00','23:00','22:30'));
add('nb0fee4c948da', every,slot('11:00','23:00','22:00'));
add('p1b-suage-lucua', every, slot('11:00','23:00','22:00'));
add('p1b-chitose-bekkan', every, slot('11:00','20:00'));
add('p1b-hyuma-gion', [0,1,2,3,5,6], slot('16:00','23:00'));
add('p113', every, slot('11:45','15:00','14:30'), slot('17:00','21:30','21:00'));
add('p129', every,slot('08:30','22:00'));
add('p106', every,slot('10:00','21:45'));
add('w261116-tairikitei', every,slot('11:30','16:00'),slot('16:00','20:00','18:00'));
add('p104', every,slot('08:00','20:00'));
add('p015', every,slot('10:00','20:00'));
add('n2b25b87ab02a', [1,2,4,5],slot('17:00','23:00','22:30'));
add('n2b25b87ab02a', weekend,slot('12:00','14:30','14:00'),slot('17:00','23:00','22:30'));
add('w261116-akiyoshi', weekdays,slot('17:00','23:00'));
add('w261116-akiyoshi', weekend,slot('16:00','23:00'));
add('w261116-unzen', [1,3,4,5],slot('07:00','17:00'));
add('w261116-unzen', weekend,slot('07:00','15:00','14:30'));
add('w261116-suba', every,slot('12:00','23:00','22:30'));
add('w261116-dshokudo', [0,1,2,4,5,6],slot('11:00','18:00','15:00'));
add('n4251ba998d32', weekdays,slot('11:30','15:00'),slot('17:00','23:00','22:00'));
add('n4251ba998d32', weekend,slot('11:30','23:00','22:00'));
add('n834bfa3569db', [1,2,3,4,5,6],slot('11:00','15:00'),slot('17:00','20:00'));
add('n2a11cc405af4', every,slot('12:00','15:00','14:00'),slot('16:00','23:00','22:00'));
add('p019 n338cd19dbcf1', weekdays,slot('11:00','23:00','22:30'));
add('p019 n338cd19dbcf1', weekend,slot('10:30','23:00','22:30'));
add('p145', every,slot('11:00','15:30','14:30'),slot('17:00','21:30','19:00'));
add('p021', every,slot('11:30','22:00','21:30'));
add('nbac02651e200', every,slot('17:00','02:00','01:30'));
add('p134', every,slot('08:00','17:00'));
add('n0dffd1f04181', weekdays,slot('17:00','22:00','21:00'));
add('n0dffd1f04181', weekend,slot('12:00','15:00','14:00'),slot('17:00','22:00','21:00'));
add('n4414623170ac', [2,3,4,5,6],slot('11:30','15:00','14:30'),slot('17:00','21:00','19:00'));
add('n4414623170ac', [0],slot('11:30','15:00','14:30'));
add('p143', every,slot('09:00','18:00'));
add('p143', [1],slot('09:00','16:30'));
add('p143', [4],slot('09:00','13:30'));
add('n9a3b0ee4cca0', [0,2,3,4,5,6],slot('08:30','17:00','16:30'));
add('p141', [5,6,0],slot('11:00','16:00'));
add('n5174b54841de', every,slot('10:00','17:00'));
add('p142', [2,3,4,5,6],slot('18:00','23:00'));
add('p076', every,slot('17:00','23:30','23:00'));
add('p144', [0,2,3,5,6],slot('09:00','18:00'));
add('p075', every,slot('12:00','14:00'),slot('17:00','23:00'));
add('n8aa7984b1cfd', every,slot('17:00','23:30','23:00'));
add('nc7895624d30d', every,slot('11:00','19:00'));
add('p077', every,slot('07:00','18:00'));
add('p077', [0],slot('07:00','16:00'));
add('nae787fac6fb1', every,slot('11:00','22:00','21:30'));
add('w261126-mishimatei', every,slot('11:00','21:30','20:00'));
add('w261126-santokurokumi', weekdays,slot('18:00','24:00','23:00'));
add('w261126-santokurokumi', weekend,slot('17:00','24:00','23:00'));
add('w261126-torizuki', every,slot('15:00','22:30','21:30'));
add('w261126-yamagen', every,slot('11:30','16:00'));
add('p028', every,slot('17:00','24:00','23:00'));
add('p131', every,slot('11:00','02:00','01:30'));
add('p105', every,slot('16:00','23:00','22:30'));
add('p024', every,slot('11:30','22:00','21:30'));
add('p128', weekdays,slot('17:00','24:00'));
add('p128', weekend,slot('16:00','24:00'));
add('p165', every,slot('11:00','23:00','22:30'));
add('p132', every,slot('10:00','18:00'));
add('p025', every,slot('11:00','22:00','21:30'));
add('p130', [1,2,4,5],slot('17:00','24:00','23:30'));
add('p130', weekend,slot('11:30','24:00','23:30'));
add('p135', every,slot('00:00','24:00'));
add('p135', [1],slot('00:00','09:00'),slot('11:00','24:00'));

// This trip's dates are covered by the shop's December bulletin.
const tripDateSchedules = new Map([
  ['p136', new Map(['2026-12-10','2026-12-12','2026-12-13','2026-12-14'].map(date =>
    [date, [slot('11:00','15:00','15:00')]]
  ))],
]);

export function japanClock(now = new Date()) {
  const iso = new Date(now.getTime() + 9 * 3600000).toISOString();
  return {date:iso.slice(0,10), time:iso.slice(11,16)};
}
export function hasMealHours(id, date) {
  return schedules.has(id) || Boolean(tripDateSchedules.get(id)?.has(date) || temporaryClosures.get(id)?.has(date));
}
export function mealStatus(id, date, time) {
  if (temporaryClosures.get(id)?.has(date)) return {open:false, text:'店方公布当日休店'};
  const schedule = schedules.get(id);
  const dated = tripDateSchedules.get(id)?.get(date);
  if (!schedule && !dated) return {open:false, text:'时段待核'};
  const day = new Date(date + 'T00:00:00Z').getUTCDay();
  const minute = minutes(time);
  if (id === 'p135' && date === '2026-12-02' && minute >= 60 && minute < 420)
    return {open:false, text:'临时维护 · 07:00 开门'};
  const today = dated ?? schedule?.get(day) ?? [];
  const yesterday = schedule?.get((day + 6) % 7) ?? [];
  const active = today.find(w => w.opens <= minute && minute < w.until)
    || yesterday.find(w => w.until > 1440 && minute + 1440 < w.until);
  if (active) {
    const range = active.start + '–' + (active.closes > 1440 ? '次日' : '') + active.end;
    const label = id === 'p1b-hiraso-nara' && active.start === '14:30' ? '仅供应柿叶寿司拼盘 ' : '常规营业 ';
    return {open:true,text:label + range + (active.cutoff ? ' · 最晚受理 ' + active.cutoff : '')};
  }
  const next = today.find(w => minute < w.opens);
  if (next) return {open:false,text:next.start + ' 开始营业'};
  if (today.length) return {open:false,text:'已过今日营业或点单时段'};
  return {open:false,text:schedule?.has(day) ? '常规定休' : '当天无已核实时段'};
}
