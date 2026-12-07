// 景点参观规则。预约记录由 journey.js 单独管理。
const date = '2026-11-30';
const official = '官网核实所列公告及规则';
const supplied = '本次行程资料 · 尚未逐项复核';
const reference = '参考资料 · 价格未复核';
const source = (url, label = '官网') => ({url, label});
const free = (hours, extra = {}) => ({
  status: 'free', price: '免费', hours, ...extra,
});
const onsite = (price, extra = {}) => ({
  status: 'onsite', price, evidence: reference, ...extra,
});
const street = (note, aliases = '') => free('公共区域，无统一开放时段', {
  last: '无统一入场截止', closure: '商店和收费设施各有营业安排，临时管制看现场标识。',
  availability: '可按公共区域规则步行参观，留意现场通行限制。', note, aliases,
});
const todaiji = 'https://www.todaiji.or.jp/zh/information/haikan/';
const ruriko = onsite('2,000日元', {
  hours: '秋季特别开放 10:00–17:00', last: '16:30', evidence: official,
  closure: '秋季特别开放期间无休，灾害等情况可能临时关闭。会期外不开放。',
  availability: '12月10–13日在秋季开放期内，无需预约。12月14–15日已过会期。',
  action: '到场购买，准备现金。官网的强制预约时段已于12月6日结束。',
  sources: [source('https://rurikoin.komyoji.com/', '秋季开放公告')],
});
const rail = {
  booking: 'https://ars-saganokanko.triplabo.jp/',
  status: 'recommended', price: '约880日元／成人单程', hours: '按列车时刻表，全车指定席。',
  last: '按票面班次到站，预留候车及检票时间。',
  closure: '运行日及临时停运以铁路官网为准。',
  availability: '12月12日可从官网选择班次；车票余位以座位图为准。',
  action: '通常提前一个月开售。网上选日期、方向及指定席，也可到现场尝试购买当日余票。',
  evidence: reference,
  sources: [source('https://www.sagano-kanko.co.jp/', '铁路官网及订票入口')],
};

const previousVisits = {
  p082: onsite('约500日元', {
    hours: '12月普通开放 06:00–18:00', last: '普通开放的最后受理时间待核实。',
    special: '2026年秋季夜间特别开放于11月30日结束。',
    availability: '12月11日主线，按普通开放时段参观。',
    action: '普通参观到现场购买门票。',
    evidence: '普通时段与夜间会期按官网核实 · 成人票价为参考',
    sources: [source('https://www.kiyomizudera.or.jp/news/open-hour.php', '官网开放时间'), source('https://www.kiyomizudera.or.jp/', '官网夜间公告'), source('https://www.japan-guide.com/e/e3901.html', '票价参考 · Japan Guide')],
  }),
  p083: street('二年坂公共街道可直接步行。'),
  p084: street('三年坂及八坂塔外观可从公共道路观看。八坂塔（法观寺）内部开放及门票另计。', '八坂塔 法观寺 法観寺'),
  p155: street('适用于祇园公共街道、花见小路公共路段及鸭川公共河岸。祇园私道请勿擅入，遵守禁止拍照标识。', '花见小路 花見小路 鸭川 鴨川'),
  p085: free('普通参拜时间待核实', {
    note: '免费范围是普通参拜。授与所等服务有独立时间。',
    sources: [source('https://www.yasaka-jinja.or.jp/')],
  }),
  p081: free('普通参拜及千本鸟居、稻荷山普通步道；授与所等另计。', {
    availability: '12月12日上午首选。临时通行限制及服务时间待核实。',
    sources: [source('https://inari.jp/')],
  }),
  p087: onsite('1,000日元（夜场）', {
    hours: '境内 05:00–17:00；金堂和讲堂普通参观 08:00–17:00。',
    special: '夜间特别拝观 18:00–21:30（10月31日–12月13日），东门入场。五重塔初层白天也在同一会期特别开放，08:00–17:00。',
    last: '夜场 21:00；白天五重塔初层 16:30，共通券截止时间视组合而定。',
    closure: '上述两个特别开放均为会期内无休。', evidence: official,
    availability: '12月12日晚在夜场会期内；12月14–15日已过上述会期。',
    action: '夜场个人到现场购票，公告未要求提前预约。灯光观览含金堂及讲堂，白天五重塔初层另购票。',
    sources: [source('https://toji.or.jp/exhibition/2026_autumn/', '秋季特别开放公告'), source('https://toji.or.jp/admission/', '普通参观说明')],
  }),
  p146: {
    status: 'reserve', price: '3,000日元（本次场次）', hours: '工厂见学按项目和预约场次开放。',
    special: '本次特别试饮场次为12月12日 14:35–16:05，现场付款。',
    last: '集合及签到时间以预约确认资料为准。',
    closure: '按场次日历安排，其他时段与临时休馆以官网为准。',
    availability: '本次日期及场次见「出行」的三得利安排。',
    action: '工厂见学先在官网选项目及场次。个人预约及参观指南请查看本机「预约」记录。',
    evidence: '工厂官网入口 · 本次场次及付款沿用既有行程资料',
    sources: [source('https://www.suntory.co.jp/factory/kyoto/', '工厂官网及预约入口')],
    bookingSection: true,
  },
  p100: rail, p102: rail, p103: rail,
  p098: ruriko, n4079133de73f: ruriko,
  nb9b7368d206a: {
    status: 'recommended', label: '建议提前预约', price: '约2,000日元（普通参观）',
    booking: 'https://yusai.kyoto/?lang=zh',
    action: '官网有中文界面，按日期选择普通参观并预付。建议提前预约。',
    availability: '12月10–15日的开放时段和余位待核实。',
    evidence: reference, sources: [source('https://yusai.kyoto/?lang=zh', '中文官网及预约')],
  },
  p138: {
    status: 'recommended', label: '预约优先', price: '待核实',
    action: '预约优先，名额有限。先查官网余位，现场有无名额以当天为准。',
    closure: '官网公告12月9日临时闭园；其他日期查预约日历及最新通知。',
    evidence: '官网公告核对了12月9日临时闭园 · 旅行日期余位和票价待核实',
    sources: [source('https://murin-an.jp/', '官网及预约入口')],
  },
  p092: onsite('入城800日元起', {
    label: '本丸须预约', advance: true, evidence: official,
    booking: 'https://nijo-jocastle.city.kyoto.lg.jp/admission/ticket/',
    hours: '普通入城 08:45–17:00；二之丸御殿 08:45 开始受理；本丸御殿 09:30 开始受理。',
    last: '入城 16:00；二之丸御殿 16:10；本丸御殿按票面指定场次（当日受理至16:00）。',
    closure: '全城12月29–31日休城。二之丸12月每周二及12月26–28日停观。本丸每月第三个周一及次日、12月26–28日停观。元旦时段及节假日例外详见官网。',
    availability: '12月15日（周二）普通入城照常按规则开放，二之丸停观。本丸当天不在固定停观日内，仍须确认余位和临时公告。',
    action: '普通入城800日元，可现场购票；含二之丸御殿1,300日元，可现场购票。只买入城券者也可在城内补二之丸券500日元。本丸御殿须提前购买指定时段票1,000日元，并另购入城券，提前30日开售。',
    sources: [source('https://nijo-jocastle.city.kyoto.lg.jp/guide/annai/', '开放时间及休城日'), source('https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/', '官方票价'), source('https://nijo-jocastle.city.kyoto.lg.jp/admission/honmaru/', '本丸御殿预约说明'), source('https://nijo-jocastle.city.kyoto.lg.jp/admission/ticket/', '官方网络购票')],
  }),
  nd472879c15aa: {
    status: 'recommended', label: '12月10日须查余位', price: '12月预约1,600日元／当日票2,000日元',
    special: '秋季特别开放原定至12月6日，园方11月27日公告延长至12月10日。',
    hours: '参观分场进行，按预约日历为准。',
    last: '网络预约截止前一日17:00；当日票以余位为准。',
    closure: '不定休，恶劣天气停园。部分日期和场次不对公众开放。',
    availability: '12月10日为延长后的最后一天，具体场次及余位待核实。12月11–15日已过会期。',
    action: '建议按官网申请时段，预约价到现场支付；仅有余位时开放当日票。',
    evidence: official, sources: [source('https://hakuryuen.com/plan/event/post-394/', '官方会期延长及预约公告')],
  },
  p096: onsite('约500日元'),
  p010: onsite('待核实'),
  p070: onsite('境内免费，建筑另收费', {action: '收费建筑现场购票，分区价格和时间待核实。'}),
  nb43052ae8949: onsite('约800日元'),
  'p1-tenryuji': onsite('庭院500日元起', {
    hours: '庭院 08:30–17:00；诸堂 08:30–16:45。',
    special: '法堂云龙图通常周末及法定假日开放 09:00–16:30。',
    last: '庭院16:50，诸堂16:30，法堂16:20。',
    closure: '诸堂、法堂可因活动暂停参观，出发前查官方公告。',
    action: '庭院现场购票500日元，诸堂加300日元；法堂须单购500日元门票。',
    evidence: official, sources: [source('https://www.tenryuji.com/visit/index.html', '官网分区参观指南')],
  }),
  p020: onsite('分区收费，金额待核实', {note: '通天桥、开山堂及本坊庭园等分区核对，开放情况以现场为准。'}),
  p099: onsite('约700日元'),
  p095: onsite('约600日元'),
  p086: onsite('境内免费，神苑另收费', {action: '神苑现场购票，收费和入苑时间待核实。'}),
  nee22f530aa02: free('普通参拜时间待核实'),
  p097: free('普通参拜时间待核实'),
  p093: free('京都御苑公共区域，京都御所另有参观时段。', {
    aliases: '京都御所 京都仙洞御所 桂离宫 桂離宮 修学院离宫 修学院離宮',
    note: '京都御所普通参观无需预约。京都仙洞御所、桂离宫、修学院离宫按各自的申请规则及名额参观，请从宫内厅入口选择具体设施。各设施开放、收费和旅行日期名额待核实。',
    evidence: '宫内厅官网核实申请规则',
    sources: [source('https://sankan.kunaicho.go.jp/order/index.html', '宫内厅参观申请')],
  }),
  p089: free('普通参观时间待核实'),
  p090: free('普通参观时间待核实'),
  p034: street('梅小路公园普通区域免费，园内收费设施有独立营业和购票规则。'),
  p088: onsite('收费，金额待核实'),
  p035: onsite('收费，金额待核实', {action: '可先查看官方预售，也可现场买票。旅行日期开馆日待核实。'}),
  p061: {
    ...street('奈良公园公共区域免费。12月13日奈良马拉松，约08:30–15:00道路交通管制。'),
    sources: [source('https://www.pref.nara.jp/site/park/', '奈良县公园指南')],
  },
  p060: onsite('800日元起', {
    hours: '冬季大佛殿 08:00–17:00；博物馆 09:30–17:00。',
    last: '博物馆最晚16:30，可租语音导览至16:30。大佛殿独立的入场截止待核实。',
    availability: '12月13日按冬季时段安排，马拉松当天的临时调整待核实。',
    closure: '博物馆有临时休馆的可能。',
    action: '大佛殿800日元、博物馆800日元、联票1,200日元。现场购票，准备现金。中文语音导览500日元，约30分钟，冬季10:00–16:30租借，个人无需预约。',
    evidence: official, sources: [source(todaiji, '东大寺中文官方指南')],
  }),
  'p1-nigatsudo': free('普通参观；室内与法会有单独安排。', {
    availability: '12月13日纳入奈良主线，临时调整待核实。',
    sources: [source('https://www.todaiji.or.jp/zh/information/nigatsudo/', '东大寺二月堂指南')],
  }),
  p064: onsite('150日元（成人入山）', {
    hours: '常规登山季 09:00–17:00', last: '独立的最晚入山时间待核实。',
    closure: '常规登山季至12月第二个周日。马拉松当日如有调整，以官方公告及现场指引为准。',
    availability: '12月13日是常规登山季最后一天；12月14–15日已过常规登山季。',
    evidence: '奈良县官网核实常规登山季及票价',
    sources: [source('https://www.pref.nara.jp/site/park/2585.html', '奈良县若草山指南')],
  }),
  p063: free('冬季普通参拜 07:00–17:00', {
    price: '普通免费／特别700日元', label: '普通参拜无需预约',
    action: '普通参拜直接前往，御本殿特别参拜现场付费。', special: '御本殿特别参拜 09:00–16:00（现场购票）。',
    last: '御本殿特别参拜至16:00，单独的售票截止待核实。',
    closure: '御本殿特别参拜可因祭典暂停；每月11日通常约09:00–12:00暂停。',
    availability: '12月13日按冬季时段安排，临时祭典安排仍需留意。',
    evidence: official, sources: [source('https://www.kasugataisha.or.jp/ch-k/about_ch-k/basic/', '春日大社中文官网')],
  }),
  p062: free('普通参拜时间待核实'),
  'w261126-toshodaiji': {status: 'check', availability: '仍为候选；开放时间、成人票价及购票方式待核实。'},
  'w261126-rokuen': {status: 'check', availability: '鹿保护设施，开放随活动及条件变化。12月10–15日可否参观待核实。'},
  p007: {
    status: 'recommended', price: '约2,800日元／日期浮动', hours: '12月14日预计 10:00–20:00，按官方日历复核。',
    closure: '休馆日按官方日历发布。', availability: '12月14日高优先级候选，购票尚未决定。实际时段、价格和实时余位待核实。',
    booking: 'https://www.kaiyukan.com/info/ticket/kaiyukan/',
    action: '建议选普通上午指定时段电子票。也可到现场购票，但可能要等入场时段。中文渠道可能显示15:00以后入场优惠票，上午参观请选择明确覆盖上午的票。',
    evidence: '官网核实浮动票价及购票规则 · 时段和金额为参考',
    sources: [source('https://www.kaiyukan.com/info/hours/', '官方营业日历'), source('https://www.kaiyukan.com/info/ticket/kaiyukan/', '官方购票'), source('https://www.klook.cn/zh-CN/activity/598-osaka-aquarium-kaiyukan-japan/', 'Klook 中文购票')],
  },
  'p1-nakanoshima-renaissance': free('活动期间普通户外观览免费，无需预约。', {
    special: '2026年12月11–25日。灯光17:00开始，中央公会堂投影17:30–21:30，圣诞市集16:00–22:00。',
    last: '公会堂投影最后一场21:20；户外观览无统一入场截止。',
    closure: '个别节目可能因天气变动。',
    availability: '12月14日在会期内，为弹性体验。',
    evidence: official, sources: [source('https://hikari-kyoen.com/core/renaissance/', '2026官方活动公告')],
  }),
  p126: street('大阪城公园公共区域免费，天守阁及其他收费设施各自售票。'),
  p127: onsite('约1,200日元'),
  p066: onsite('普通展望台约1,500日元', {note: '特别展望台、滑梯等另计。'}),
  p125: onsite('收费，金额待核实'),
  p029: free('普通参拜时间待核实'),
  p065: street('中崎町公共街道免费，独立店铺各自营业。'),
  'p1-grand-green-osaka': street('Grand Green Osaka 公共区域免费。设施、活动及商业区另有开放规则。'),
  'rinku-premium-outlets': free('常规 10:00–20:00', {
    last: '各店铺及餐饮的最后接待时间另计。',
    closure: '官网列有年度休息日，特殊营业日查官网。',
    availability: '12月15日上午按常规时段安排，特殊营业时间以官网为准。',
    evidence: official, sources: [source('https://www.premiumoutlets.co.jp/chs/rinku/', '中文官网')],
  }),
  'rinku-mega-trial': free('门店24小时营业', {
    last: '门店无统一入场截止，部分柜台和品类另有时段。',
    closure: '临时调整以门店公告为准。',
    availability: '12月14日入住后按门店常规时段前往。',
    evidence: official, sources: [source('https://www.trial-net.co.jp/shops/319/', 'TRIAL门店官网')],
  }),
};


// 更新资料按字段覆盖 P1-A，旧票务只由详情卡有条件地补充。
const update = (url, fields) => ({
  evidence: '本轮整理资料 · 未逐项复核',
  updated: '2026-12-01',
  sources: [source(url, '官方／旅游机构资料')],
  ...fields,
});
const currentVisits = {
  p088: update('https://www.kyoto-tower.jp/fee/', {
    hours: '10:00–21:00', last: '20:30', price: '1,000日元',
    closure: '营业时间可能临时调整。',
    action: '到京都塔大楼1楼窗口买票，或从官网进入电子票。',
    payment: '官网列当日券支持现金、部分信用卡及移动支付；具体品牌待核实。',
    evidence: '官网核实展望台时间、成人票价及购票方式',
    booking: 'https://kyototower.book.ntmg.com/products/463699b2-5881-50f4-9e11-1b9002a23cba',
  }),
  p035: update('https://www.kyotorailwaymuseum.jp/guide/index.html', {
    hours: '10:00–17:00', last: '16:30', price: '1,500日元',
    closure: '通常周三休馆，临时调整看官网日历。',
    action: '普通门票可提前购买或现场购票。蒸汽火车体验300日元、模拟器100日元，参考价，另购。',
    booking: 'https://www.kyotorailwaymuseum.jp/guide/index.html',
  }),
  p070: update('https://www.nanzenji.or.jp/about_rinzaishu/visit', {
    hours: '冬季收费参观 08:40–16:30', last: '16:10',
    price: '境内免费／三门、方丈各600日元',
    action: '境内直接进入；三门和方丈庭园各到入口购票，天授庵另计。',
  }),
  p138: update('https://murin-an.jp/info/', {
    hours: '冬季09:00–17:00', last: '16:30', price: '旅期600日元档',
    availability: '12月10–15日为600日元价格档；现场名额和网上余位待核实。',
    action: '预约优先。提前30天开放，最迟入场前1小时可预约，取消费100%。有余位才可现场入园。',
    booking: 'https://select-type.com/rsv/?c_id=240240&id=YBa25BF9GP0',
    bookingLanguage: '中文',
    payment: '网上预约需预付，海外信用卡及微信、支付宝待核实。',
    detail: '预约页可切换中文或英文。认准「無鄰菴 来場予約」普通入园日历，再选择1人。',
    evidence: '官网核实冬季时段、价格档及预约规则',
  }),
  p096: update('https://www.shokoku-ji.jp/kinkakuji/access/', {hours: '09:00–17:00',price: '约500日元'}),
  p010: update('https://www.shokoku-ji.jp/ginkakuji/access/', {
    hours: '冬季09:00–16:30',price: '1,000日元（2026年4月1日起）',
  }),
  p085: update('https://www.yasaka-jinja.or.jp/sanpai/', {
    hours: '普通参拜24小时；社务所09:00–17:00。', last: '普通参拜无统一截止。',
  }),
  p081: update('https://inari.jp/', {
    hours: '昼夜均可普通参拜；授与所参考08:00–18:00。', last: '普通参拜无统一截止。',
  }),
  p020: update('https://tofukuji.jp/guide/',{
    hours: '冬季09:00开始', last: '15:30停止受理',
    price: '通天桥及开山堂600日元／本坊庭园600日元',
    action: '到现场选分区票或联票，联票参考1,000日元。',
  }),
  p069: update('https://www.eikando.or.jp/haikan.html',{
    status: 'onsite', hours: '09:00–17:00', last: '16:00', price: '约1,000日元',
    special: '秋季夜游12月6日结束。', availability: '12月10–15日按普通开放时段安排，秋季夜游会期已结束。',
  }),
  nb43052ae8949: update('https://www.kenninji.jp/access/', {hours: '10:00–17:00',last: '16:30',price: '约800日元'}),
  p095: update('https://www.kyoto-kankou.or.jp/info_search/3455', {hours: '冬季08:30–16:30',price: '约600日元',last: '另行确认官方最后受理时间。'}),
  p097: update('https://kifunejinja.jp/info/', {hours: '冬季06:00–18:00'}),
  p089: update('https://www.higashihonganji.or.jp/worship/access/', {hours: '冬季06:20–16:30'}),
  p086: update('https://www.kyoto-kankou.or.jp/info_search/181',{
    hours: '冬季境内06:00–17:00；神苑时间另计。', price: '境内免费／神苑约600日元',
    action: '普通参拜直接前往，神苑现场购票。',
  }),
  n7cb652b456a7: update('https://www.enkouji.jp/news/',{
    status: 'recommended', label: '12月10日须预约', price:'12月10日特别参观1,500日元',
    availability: '12月10日仍在红叶预约期，须查余位。11日起按普通参观规则，价格和时段待核实。',
    action: '选12月10日须先从官方公告进入当季预约。11日起普通参观无需预约。',
    booking: 'https://www.enkouji.jp/news/',
  }),
  p099: update('https://www.sanzenin.or.jp/guide/info',{hours: '09:00–16:30', price: '约700日元'}),
  p094: update('https://ninnaji.jp/visit/',{status: 'onsite', hours: '各区域分别开放，分区时段待核实。',price: '御所庭园约800日元'}),
  nf3608d8f99a7: update('https://www.kyoto-kankou.or.jp/info_search/294',{
    status: 'onsite', hours: '09:00–17:00', last: '16:30', price: '约600日元',
    note: '不同来源报价有差异，按现场公布票价。',
  }),
  p041: update('https://www.giouji.or.jp/access/',{
    status: 'onsite',price: '单独约500日元／大觉寺联票约1,000日元',
    note: '开放时段和当天能否购买联票待核实。',
  }),
  'w261126-toshodaiji': update('https://www.toshodaiji.jp/haikan.html',{
    status: 'onsite', hours: '08:30–17:00', last: '16:30', price: '约1,000日元',
    availability: '仍为奈良备选。旅期临时调整待核实。',
  }),
  'w261126-rokuen': update('https://narashikanko.or.jp/spot/detail_10088.html',{
    status: 'free', label: '免费观览', hours: '常规10:00–16:00', price: '免费／自愿捐赠100日元',
    closure: '鹿角切割活动期间及12月29日–1月3日休息；临时开放条件看公告。',
    availability: '12月13日马拉松当天临时安排待核实。',
    evidence: '奈良市观光协会核实常规时间、休息日及公开协力金',
  }),
  p125: update('https://www.skybldg.co.jp/observatory/information/',{
    hours: '09:30–22:30', last: '22:00', price: '约2,000日元', action: '官网电子票或现场购买。',
  }),
  p066: update('https://www.tsutenkaku.co.jp/annai/index.html',{
    hours: '09:00–21:45', last: '21:15', price: '普通展望台约1,500日元',
    action: '选普通展望台及入场时段；现场购票也须选时段，有余位才可按期入场。兑换券及部分通票可能仍须现场选时段。',
  }),
  p008: update('https://katsuo-ji-temple.or.jp/access/index.php',{
    status: 'onsite',hours: '按星期变化，查官网对应日期。',price: '约500日元',
    action: '可从官网购票，也可到现场购票。', booking: 'https://katsuo-ji-temple.or.jp/access/index.php',
  }),
  n4814b99c8331: update('https://taiyounotou-expo70.jp/guide/',{
    status: 'recommended', label: '通常须提前预约', hours: '塔内10:00–17:00',price: '塔内约720日元／含公园套票约1,080日元',
    action: '原则上提前一天预约。塔内单票还须另买公园入园票，当日有余位才可现场购票。',
    booking: 'https://taiyounotou-expo70.jp/reserve/',
  }),
  p009: update('https://www.shitennoji.or.jp/admission.html',{
    status: 'onsite',hours: '外部普通参拜24小时；中心伽蓝、庭园另有开放时间。',price: '外部免费／中心伽蓝约500日元／庭园约300日元',
    action: '普通参拜直接前往，收费区域现场购票。',
  }),
  p124: update('https://www.hepfive.jp/service',{
    status: 'check',hours: '常规资料11:00–22:45，实际运营待核实。',price: '现行票价待核实',
    availability: '12月10–15日实际运营状态待核实，出发前查官方公告。',
    suppressPrevious: true,
  }),
  p087: {
    ...previousVisits.p087,
    detail: '12月10–13日，白天五重塔初层＋金堂和讲堂1,200日元，夜场1,000日元。14日起普通日间金堂和讲堂800日元。',
    updated: '2026-12-01',
  },
};

export const ATTRACTION_VISITS = {...previousVisits};
for (const [id, fields] of Object.entries(currentVisits)) {
  const prior = previousVisits[id];
  ATTRACTION_VISITS[id] = {...prior, ...fields, sources: [...(fields.sources || []), ...(prior?.sources || [])]};
}

// 出发前复核。实时余票和当日运营以各自官方入口为准。
const departureReview = {
  "p093": {url: "https://sankan.kunaicho.go.jp/order/index.html", fields: {"hours":"京都御苑是公共区域；京都御所另有参观时段。","note":"京都御所不需提出参观申请。京都仙洞御所、桂离宫和修学院离宫走宫内厅各自申请入口，当日剩余名额也由宫内厅公开。"}},
  "nd472879c15aa": {url: "https://hakuryuen.com/plan/event/post-394/", fields: {"availability":"官网确认12月10日为秋季开放最后一天，11–15日已过会期；10日具体可选时段看园方预约日历。"}},
  "p082": {url: "https://www.kiyomizudera.or.jp/news/open-hour.php", fields: {"price":"500日元","hours":"12月普通参观 06:00–18:00","last":null,"availability":"12月11日按普通参观安排；秋季夜间开放已经结束。","evidence":"寺方核实开放时段；票价参考京都市观光资料"}},
  "p085": {url: "https://www.yasaka-jinja.or.jp/sanpai/", fields: {"availability":null,"closure":null}},
  "p081": {url: "https://inari.jp/grace/gokito/", fields: {"hours":"普通参拜昼夜均可；祈祷受理 08:30–16:30。","availability":"12月12日上午可按普通参拜安排。祈祷、御守和普通参拜时段各有区别。"}},
  "p010": {url: "https://www.shokoku-ji.jp/ginkakuji/access/", fields: {"hours":"12月–2月 09:00–16:30","price":"1,000日元（2026年4月1日起）","last":"冬季16:30；16:50前下山。","action":"现场购票。"}},
  "p070": {url: "https://www.nanzenji.or.jp/about_rinzaishu/visit", fields: {"price":"境内免费／收费区500–600日元","hours":"冬季收费区域 08:40–16:30","last":"16:10受理截止","action":"三门与方丈庭园各600日元，南禅院500日元，均按分区现场购票。"}},
  "p020": {url: "https://tofukuji.jp/guide/", fields: {"hours":"12月普通参观09:00–16:00","last":"15:30（冬季受理截止）","price":"分区各600日元／联票1,000日元","action":"通天桥和开山堂一张票，本坊庭园另一张；12月6日后按普通区间购买联票。","evidence":"京都市旅游资料核对冬季时段与普通票价"}},
  "p086": {url: "https://www.heianjingu.or.jp/news_list/time/", fields: {"hours":"冬季境内06:00–17:00；神苑08:30起。","last":"神苑16:30停止受理","price":"境内免费／神苑600日元","action":"普通参拜直接去。神苑可现场购票。"}},
  "nee22f530aa02": {url: "https://www.shimogamo-jinja.or.jp/prayers/question", fields: {"hours":"本殿普通参拜06:30–17:00","last":"17:00闭门"}},
  "p097": {url: "https://kifunejinja.jp/info/", fields: {"hours":"本宫冬季06:00–18:00","last":"18:00闭门"}},
  "p089": {url: "https://www.higashihonganji.or.jp/worship/access/", fields: {"hours":"冬季06:20–16:30","last":"16:30闭门"}},
  "p090": {url: "https://www.hongwanji.kyoto/visit/", fields: {"hours":"05:30–17:00","last":"17:00闭门"}},
  "p088": {url: "https://www.kyoto-tower.jp/fee/", fields: {"hours":"10:00–21:00","last":"20:30","price":"1,000日元","payment":"当日券现场支付；付款品牌看窗口说明。"}},
  "p035": {url: "https://www.kyotorailwaymuseum.jp/about/info/", fields: {"hours":"10:00–17:00","last":"16:30","price":"1,500日元","closure":"12月通常周三休馆，另有12/1、3、8、31休馆。","availability":"12月10–15日未列为休馆日。","action":"普通门票可以网购或现场购票；蒸汽列车、模拟器另购。"}},
  "p029": {url: "https://osaka-info.jp/special/dc/event/detail12/", fields: {"hours":"境内06:00–17:00；一般服务09:00–16:50。","last":"境内17:00闭门","evidence":"大阪官方旅游资料核对开门与服务时段"}},
  "p062": {url: "https://yamatoji.nara-kankou.or.jp/01shaji/01jinja/01north_area/himurojinja/", fields: {"hours":"11月–3月06:30–17:30","last":"17:30闭门","evidence":"奈良县旅游资料核对冬季时段"}},
  "w261126-toshodaiji": {url: "https://www.toshodaiji.jp/haikan.html", fields: {"price":"1,000日元","hours":"08:30–17:00","last":"16:30","availability":"可按公布的常规参观安排选择；马拉松当天乘车注意改线。","action":"普通参观现场购票；特别展另计。"}},
  "w261126-rokuen": {url: "https://narashikanko.or.jp/spot/detail_10088.html", fields: {"availability":"12月13日在常规公开日期内。协会未公布当天单独开放安排，可路过看入口公告。","action":"常规公开免费，可自愿捐赠；主要想看野生小鹿就去奈良公园。","evidence":"奈良市观光协会核对常规公开规则"}},
  "p125": {url: "https://www.skybldg.co.jp/observatory/information/", fields: {"price":"2,000日元","hours":"09:30–22:30","last":"22:00","action":"可以通过官网买电子票或现场买票；从展望台专用入口上楼。"}},
  "p124": {url: "https://www.hepfive.jp/ferriswheel", fields: {"status":"onsite","hours":"11:00–23:00","last":"22:45，繁忙时或提前","price":"1,000日元","closure":"官方列12/31及1/1随商场休息。临时停运见官网。","availability":"12月14日按常规列为可选项目。","action":"到7F观览车柜台购票。"}},
  "p007": {url: "https://www.kaiyukan.com/info/ticket/kaiyukan/", fields: {"price":"12月14日参考2,800日元","hours":"12月14日 10:30–20:00（公开日历参考）","last":"参考19:00，按当日日历","availability":"候选项目。想上午去，选覆盖上午的指定时段票；余票以购票页显示为准。","evidence":"官方日历及浮动票票务规则，日期数值对照公开日历整理"}},
  "p060": {url: "https://www.todaiji.or.jp/news-261118/", fields: {"last":"博物馆冬季最晚16:30；大佛殿17:00闭门，提前入场。","availability":"寺方已公告12月13日赛事线路经过境内；管制时随现场指引通行。公告未列整体停观。"}},
  "p1-nigatsudo": {url: "https://www.todaiji.or.jp/news-261118/", fields: {"availability":"12月13日东大寺境内有10公里赛事路线，按现场开口及通行标志走。"}},
  "p064": {url: "https://narashikanko.or.jp/spot/detail_10108.html", fields: {"last":null,"availability":"12月13日为常规登山季最后一天，09:00–17:00。赛事时段看现场动线。"}},
  "p063": {url: "https://www.kasugataisha.or.jp/about/basic/", fields: {"last":"御本殿特别参拜至16:00；普通参拜至17:00。","availability":"12月13日普通参拜可按冬季时段安排，特别参拜遇祭典可能暂停。"}},
  "p138": {url: "https://murin-an.jp/news/info20250116/", fields: {"hours":"冬季09:00–17:00","last":"16:30","price":"12月10–15日 ¥600","availability":"该段为普通价。预约优先，有余位才可现场入园。","payment":"预约按页面付款，付款方式请以结账页为准。"}},
  "n7cb652b456a7": {url: "https://www.enkouji.jp/news/", fields: {"price":"12月10日 ¥1,500／11日起 ¥800","hours":"09:00–17:00","availability":"10日是秋季特别参观最后一天，须预约；11日起普通参观，无须预约。成人普通票800日元（京都府旅游资料）。"}},
  "p041": {url: "https://www.giouji.or.jp/access/", fields: {"hours":"09:00–17:00","last":"16:30","price":"500日元／大觉寺联票1,000日元","note":"联票的大觉寺分区为御殿（お堂）区域。"}},
  "p094": {url: "https://ninnaji.jp/visit/", fields: {"hours":"御所庭园按官网冬季时段，灵宝馆仅在开馆期开放。","price":"御所庭园800日元","action":"普通御所庭园现场购票。其他区域分开查票。"}},
  "nb9b7368d206a": {url: "https://www.yusai.kyoto/faq", fields: {"hours":"普通开馆10:00–17:00","last":"16:30","availability":"红叶特别预约期已于12月6日结束。普通参观日期和余位看官网预约。","action":"官网查看所选日期的预约和付款规则。","evidence":"官网核实普通时段与红叶期范围"}},
};
for (const [id, {url, fields}] of Object.entries(departureReview)) {
  const prior = ATTRACTION_VISITS[id];
  ATTRACTION_VISITS[id] = {
    ...prior,
    updated: '2026-12-07',
    evidence: official,
    ...fields,
    sources: [source(url, '出发前核对来源'), ...(prior.sources || [])],
  };
}

const labels = {
  free: '免费直接前往', onsite: '现场购票', recommended: '建议提前购买',
  reserve: '必须预约', blocked: '不在开放期', check: '待核实',
};

export const visitLabel = visit => visit.label || labels[visit.status];

export function renderBookingHowTo(type, language = '') {
  const food = type === 'food';
  return `<details>
    <summary>怎么预约</summary>
    <ol>
      <li>打开上方入口，核对${food ? '分店' : '景点及参观区域'}。选1人、实际旅行日期及有空位的时段。</li>
      <li>${food ? '核对是仅订座、必须选套餐、预付，还是另收费的快速通行。' : '核对门票是否含入场、指定时段或其他区域，并查看是否要预付。'}</li>
      <li>按实际表单填写姓名、邮箱及联系电话。中国手机号、是否须日本号码、信用卡要求和单人余位以页面为准。</li>
      <li>核对支付方式（包括微信、支付宝是否可用）及取消费用。提交后保存确认邮件、编号或电子凭证，按确认结果判断是否成功。</li>
    </ol>
    ${!language || language === '日文' ? '<p>日文页面常见词：予約する（预约）、人数、1名（1人）、日付（日期）、時間（时间）、空席（空位）、満席（已满）、席のみ（仅订座）、コース（套餐）、必須（必填）、事前決済（预付款）、予約確定（确认预约）。</p>' : ''}
  </details>`;
}

export function renderAttractionVisit(visit, escape, fallbackSources = []) {
  const rows = [
    ['开放时间', visit.hours],
    ['特别开放', visit.special],
    ['最晚入场', visit.last],
    ['休息日与限制', visit.closure],
    ['旅期提示', visit.availability],
  ];
  const links = [...(visit.sources || []), ...fallbackSources].filter(({url},index,all)=>
    url!==visit.booking && all.findIndex(link=>link.url===url)===index);
  const provenanceDate = visit.updated || date;
  return `<section class="ticket-info ${visit.status}" tabindex="-1" aria-label="开放、门票与预约">
    <div class="ticket-info-head"><h3>开放、门票与预约</h3><span>${escape(visitLabel(visit))}</span></div>
    ${visit.price ? `<p class="ticket-detail-price">${escape(visit.price)}<small>成人票价（日元）</small></p>` : ''}
    ${rows.filter(([, value]) => value).map(([title, value]) => `<p><strong>${title}</strong>　${escape(value)}</p>`).join('')}
    <div class="ticket-action-note"><strong>参观与购票</strong>　${escape(visit.action || (visit.status === 'free' ? '普通区域无需购票或预约。' : visitLabel(visit)))}</div>
    ${visit.booking ? `<p><a class="ticket-buy-link" href="${escape(visit.booking)}" target="_blank" rel="noopener noreferrer">官方购票／预约入口 ↗</a></p>${renderBookingHowTo('visit',visit.bookingLanguage)}` : ''}
    ${visit.detail ? `<p>${escape(visit.detail)}</p>` : ''}
    ${visit.payment ? `<p><strong>付款方式</strong>　${escape(visit.payment)}</p>` : ''}
    ${visit.previous ? `<details>
      <summary>既有购票资料（${escape(visit.previous.checked)}）</summary>
      ${visit.previous.steps.length ? `<ol>${visit.previous.steps.map(step=>`<li>${escape(step)}</li>`).join('')}</ol>` : ''}
      ${visit.previous.note ? `<p>${escape(visit.previous.note)}</p>` : ''}
      <p>${escape(visit.previous.evidence)} ${visit.previous.sources.map(({url,label})=>`<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ↗</a>`).join(' · ')}</p>
    </details>` : ''}
    ${visit.note ? `<p>${escape(visit.note)}</p>` : ''}
    ${visit.bookingSection ? '<button type="button" class="wallet-action" data-visit-booking>查看本机预约及参观指南</button>' : ''}
    ${links.length ? `<div class="ticket-source-links">${links.map(({url, label}) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ↗</a>`).join('')}</div>` : ''}
    <p class="ticket-checked">资料更新 ${provenanceDate} · ${escape(visit.evidence || supplied)}</p>
  </section>`;
}

// 本次资料涉及、且收藏中尚无独立卡片的地点。沿用原列表与详情。
export const ADDITIONAL_ATTRACTIONS = [
  {
    id: 'p1-tenryuji', name: '天龙寺', japaneseName: '天龍寺', city: '京都', region: '岚山', category: '景点',
    address: '京都市右京区嵯峨天龍寺芒ノ馬場町68', officialUrl: 'https://www.tenryuji.com/cn/visit/index.html',
    note: '庭院、诸堂和法堂分区参观。',
  },
  {
    id: 'p1-nigatsudo', name: '东大寺二月堂', japaneseName: '東大寺 二月堂', city: '奈良', region: '奈良公园', category: '景点',
    officialUrl: 'https://www.todaiji.or.jp/zh/information/nigatsudo/',
    note: '免费参观区域与大佛殿收费区域分开。',
  },
  {
    id: 'p1-nakanoshima-renaissance', name: '中之岛光之文艺复兴', japaneseName: 'OSAKA光のルネサンス', city: '大阪', region: '中之岛', category: '景点',
    officialUrl: 'https://hikari-kyoen.com/core/renaissance/', address: '大阪市役所周边至中之岛公园',
    note: '中之岛冬季灯光节，12月14日弹性体验。',
  },
  {
    id: 'p1-grand-green-osaka', name: 'Grand Green Osaka', japaneseName: 'グラングリーン大阪 うめきた公園', city: '大阪', region: '梅田', category: '散步',
    officialUrl: 'https://umekita.com/', note: '大阪站北侧，查看梅北公园公共区域参观资料。',
  },
].map(place => {
  const query = encodeURIComponent(`${place.japaneseName} ${place.city} 日本`);
  return {
    ...place, sourceLabel: 'P1-A 景点参观资料', sourceUrl: place.officialUrl,
    evidence: '行程资料补充，未标记为已保存或已去过。',
    coordinateStatus: '坐标尚未录入，按地图搜索确认位置。',
    mapSearchUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
  };
});
