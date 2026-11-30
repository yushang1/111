// 餐饮预约资料：以具体分店及来源为准。未列出的餐饮条目显示待核实。
const checked='2026-11-15';
const walk=(url, detail='资料显示不接受座位预约；直接到店，可能需要排队。')=>({status:'walkin',detail,source:url,sourceLabel:'食べログ门店资料',checked});
const book=(url,detail,sourceLabel='门店或预约平台')=>({status:'optional',detail,source:url,sourceLabel,booking:url,checked});
export const FOOD_BOOKINGS={
  'w261116-tairikitei':{status:'optional',detail:'仅接受套餐预约，不接受只订座；线上预订会用信用卡预付套餐费。若不订套餐，出发前先向门店确认当天接待和用餐方式。',source:'https://tairikitei.com/information/',sourceLabel:'大力邸官网',booking:'https://www.tablecheck.com/ja/shops/tairikitei/reserve',checked:'2026-11-18'},
  p149:{status:'check',detail:'原评论没有具体分店，暂匹配东心斋桥的帰ってきた宮田麺児本店；该候选店资料显示不接受预约，先确认是否为原帖店。',source:'https://tabelog.com/osaka/A2701/A270201/27090229/',sourceLabel:'候选店资料',checked},
  p150:{status:'check',detail:'大国町附近候选“無限ラーメン 難波中本店”资料显示不接受预约，地址为難波中3-16-11；记录显示曾搬迁，先确认与原帖为同一家。',source:'https://tabelog.com/osaka/A2701/A270206/27151525/',sourceLabel:'候选店资料',checked},
  p122:{status:'check',detail:'原帖“東山司”暂匹配ひがしやま司；候选店资料显示完全预约制，可经 TableCheck 选套餐、日期和人数。请先核对是否为原帖店。',source:'https://www.tablecheck.com/ja/shops/higashiyama-tsukasa/reserve',sourceLabel:'候选店预约页',booking:'https://www.tablecheck.com/ja/shops/higashiyama-tsukasa/reserve',checked},
  n4414623170ac:{status:'optional',detail:'店铺资料列可预约；可致电 075-744-1216 咨询日期、人数及套餐。',source:'https://tabelog.com/kyoto/A2601/A260201/26041252/',sourceLabel:'食べログ门店资料',checked},
  n83bb44f4795b:book('https://www.tablecheck.com/ja/shops/unagi-kawato/reserve','祇园町南側572-27的祇园鰻川藤可在线订座；当日网上预约午餐10点、晚餐15点截止，之后电话咨询。','TableCheck 门店预约'),
  p120:{status:'check',detail:'原评论只写 harmonika；候选为清水五条的 Harmonika，资料显示可预约且预约者优先。先确认原帖实体，再用店页电话或 Instagram 咨询。',source:'https://tabelog.com/kyoto/A2601/A260301/26040831/',sourceLabel:'候选店资料',checked},
  p075:book('https://tabelog.com/kyoto/A2601/A260202/26030731/','店铺页面提供网上预约；请先核对为京都中京区油屋町120-1的ヤキニク甲。','食べログ门店页'),
  nb54f33e76dd3:walk('https://tabelog.com/kyoto/A2601/A260101/26005903/','京都站店资料显示不接受预约；直接到店，可能等位。与宇治本店及平等院店是不同分店。'),
  p028:book('https://tabelog.com/osaka/A2701/A270201/27052151/','可通过食べログ查看空位并预约；包场需电话咨询。','食べログ门店页'),
  p131:walk('https://tabelog.com/osaka/A2701/A270202/27045535/'),
  p105:{status:'check',detail:'本店资料显示可预约，但另注明包间预约为6至约12人；柜台是否可预约未确认。先致电 06-6453-7486 问人数和座位。',source:'https://tabelog.com/osaka/A2701/A270108/27001230/',sourceLabel:'食べログ本店资料',checked},
  p024:book('https://r.gnavi.co.jp/plan/epmhtzv40000/plan-reserve/plan/plan_list','可在ぐるなび选择日期、人数与“仅订座”；预订时确认难波千日前店。','ぐるなび订座页'),
  p129:book('https://www.billsjapan.com/jp/locations/osaka-station','官网说明可以直接到店，也可每天预约。打开官网点“ご予約”，选择日期、人数和时段；官网提醒未与 AutoReserve 合作。','bills 官网'),
  p128:book('https://tabelog.com/osaka/A2701/A270101/27061942/','可预约；致电梅田店 06-6347-8077，或查看门店页预约入口。','食べログ梅田店'),
  p165:walk('https://tabelog.com/osaka/A2701/A270202/27145419/'),
  p132:walk('https://tabelog.com/osaka/A2701/A270101/27115211/'),
  p025:book('https://tabelog.com/osaka/A2701/A270105/27108418/','新町店资料显示可预约；进入食べログ查看空位及预约条件。','食べログ新町店'),
  p032:{status:'check',detail:'按大阪线索暂匹配“鮨 あまと 裏難波”，尚未证明就是原帖分店。该候选店可在食べログ预约；电话只接受当日预约，订前请先确认分店。',source:'https://tabelog.com/cn/osaka/A2701/A270202/27149418/',sourceLabel:'候选分店资料',booking:'https://tabelog.com/cn/osaka/A2701/A270202/27149418/',checked},
  p130:book('https://autoreserve.com/zh-cn/restaurants/v1XQZ2hA25Sh2qmyLu71','平台标示为该店官方预约：选择人数、日期和时段；页面显示截止前一天，具体费用及取消规则提交前查看。','门店预约页'),
  p135:walk('https://tabelog.com/osaka/A2701/A270201/27056247/'),
  p106:walk('https://tabelog.com/osaka/A2701/A270101/27012248/'),
  nb0fee4c948da:book('https://moritaya-kyoto.co.jp/restaurant/lucua/','从モリタ屋官网的ルクア イーレ店页面进入预约或联系门店；选择用餐日期、人数和套餐，提交前看条款。','モリタ屋官网'),
  p147:book('https://tabelog.com/osaka/A2701/A270202/27099675/','候选匹配难波千日前7-18的店；可致电 06-6644-0069。店页说一般有当日席，但12月可能没有，订前确认分店和空位。','食べログ门店页'),
  nf218614ce0c5:walk('https://tabelog.com/kyoto/A2601/A260301/26000408/','食べログ显示祇园本店不接受预约；直接到店，预留等位时间。'),
  n4251ba998d32:book('https://tajimaya-premium.manzo.club/faq/','官网列出电话 075-634-5010 和网上预约；选择日期、人数及套餐。迟到15分钟以上可能被取消。','门店官网'),
  p136:{status:'check',detail:'当前地图地址对应二年坂釜座；官网主打豆腐、生麸等，与收藏备注中的鳗鱼饭线索不一致，先核对是不是同一家。若确认是釜座，可电话 075-531-1719 咨询订座。',source:'https://www.kamanza.co.jp/',sourceLabel:'釜座官网',checked},
  n834bfa3569db:walk('https://tabelog.com/kyoto/A2601/A260101/26031515/','京都站 AVANTI 1楼的吉象咖哩资料显示不接受预约；直接到店。'),
  n2a11cc405af4:book('https://kyo-kurozakura.owst.jp/','门店页面提供空位查询与预约；选择日期、人数和席位或套餐，再查看确认与取消条件。','门店预约页'),
  nd407cad91889:book('https://www.tablecheck.com/ja/kyoto-itookashi','官网提供 TableCheck 与电话 075-744-1594；提前选早餐日期和时段。是否必须预约未能从官网确认，建议先订。','TableCheck / 门店官网'),
  n11240048d43b:book('https://yoyaku.toreta.in/ekimae/','选择日期、人数与时段；网上显示满席时，店方提示电话可能仍有空位。','京都站前店官方预约'),
  p019:walk('https://tabelog.com/kyoto/A2601/A260201/26019002/'),
  n338cd19dbcf1:walk('https://tabelog.com/kyoto/A2601/A260101/26028047/'),
  nfe5fab82585e:{status:'queue',detail:'官网说不接受提前预约。当天到店按先后领取整理券，按票上时间返回排队；没有整理券可能无法入店，发完即止。返回时间不等于入座时间。',source:'https://menyainoichi.net/news/663335b9c7a87201ab8228cf',sourceLabel:'门店官方整理券说明',checked},
  p137:{status:'check',detail:'原评论只写“优光”，暂匹配到烏丸御池的麺屋優光；该候选店资料显示不接受预约，但实体还需确认。',source:'https://tabelog.com/kyoto/A2601/A260202/26029638/',sourceLabel:'候选门店资料',checked},
  p145:book('https://to-fu.co.jp/reserve/','官网可预约会席；汤豆腐是预约“优先入场”，不是保证座位，也可能等位。官网列2—4人在线申请，5人电话咨询；也可当日到店等位。','南禅寺顺正官网'),
  nea7428832dfd:book('https://www.hotpepper.jp/strJ004089761/','平台有仅订座选项；按页面选择日期、人数和时间，留意是否为申请制及确认通知。','Hot Pepper 门店页'),
  n1b06901b66f4:{status:'check',detail:'已保存记录暂匹配南禅寺北之坊町36的日の出うどん；该候选店资料显示不接受预约，但原帖实体仍需确认。',source:'https://tabelog.com/kyoto/A2601/A260301/26000815/',sourceLabel:'候选门店资料',checked},
  p021:book('https://tabelog.com/kyoto/A2601/A260301/26040738/','食べログ提供预约；选择人数与时段。页面提示迟到15分钟可能取消。','食べログ门店页'),
  nbac02651e200:book('https://www.tablecheck.com/ja/nikudoushi-kyotosaiin/reserve/experiences','京都西院店可订座或套餐；选择日期、人数、时间并查看取消条款。','京都西院店预约页'),
  p134:walk('https://tabelog.com/kyoto/A2601/A260301/26026585/'),
  n0dffd1f04181:book('https://restaurant.tettiri.com/gion/','官网可选择预约日期、人数和菜单；部分套餐明确需要预约，先查看所选套餐条件。','玄品京都祇园官网'),
  p143:walk('https://tabelog.com/kyoto/A2601/A260203/26022889/'),
  n9a3b0ee4cca0:walk('https://tabelog.com/kyoto/A2601/A260101/26036277/','京都站附近 COYOTE 门店资料显示不接受预约；先核对原帖地点。'),
  p141:{status:'check',detail:'资料将晚间私人餐叙列为预约制，需介绍或到茶楼咨询；白天茶楼规则未确认。先查看店方最新说明，不把所有时段都当成必须预约。',source:'https://tabelog.com/kyoto/A2601/A260302/26031953/',sourceLabel:'食べログ门店资料',checked},
  n5174b54841de:walk('https://tabelog.com/kyoto/A2601/A260301/26041611/'),
  nc0a7e9b37aeb:walk('https://tabelog.com/kyoto/A2601/A260101/26027807/','京都站附近 Kyoto Stand 资料显示不接受预约；可直接到店，可能排队。'),
  p076:book('https://manten-rokkakuhen.owst.jp/','门店页面可查看空位、选择席位或套餐；提交前留意取消费用。','门店预约页'),
  p144:{status:'check',detail:'官网确认现址为北区小山西花池町6-9，经营咖啡豆、外带咖啡和古物；座位是否接受预约未确认。',source:'https://www.wifeandhusband.jp/wife-husband',sourceLabel:'门店官网',checked},
  p140:{status:'check',detail:'原帖作者说可直接去；名字尚不足以完全核定具体实体，当前预约及营业规则待确认。',checked},
  p023:book('https://tabelog.com/kyoto/A2601/A260201/26000648/','资料显示可预约，可致电 075-231-0002 确认人数和空位。','食べログ门店资料'),
  p123:{status:'check',detail:'候选为修学院的らぁ麺とうひち；TableCheck 提供付费 FastPass 插队，不是座位预约。每人500日元，取消也不退；可当日购买，餐费另付。原帖实体仍需确认。',source:'https://www.tablecheck.com/ja/shops/touhichi/reserve',sourceLabel:'候选门店 FastPass',booking:'https://www.tablecheck.com/ja/shops/touhichi/reserve',checked},
  p139:{status:'recommended',detail:'咖啡店内席和河边野餐分别预约；每月15日日本时间22:00开放下月。当天需电话 075-201-7324 咨询。野餐预约不含店内席；只买咖啡豆等无需预约。',source:'https://www.tablecheck.com/ja/shops/wifeandhusband/reserve',sourceLabel:'门店 TableCheck 规则',booking:'https://www.tablecheck.com/ja/shops/wifeandhusband/reserve',checked},
  n726260c7a585:{status:'recommended',detail:'建议预约；店页表示也可不预约。网上每日日本时间0点开放3天后上午9:45–10:45及下午时段；11:00–13:45只接受当日9:00起电话预约：075-744-1876 / 075-751-0677。网上预约需信用卡资料，12小时内取消每人1,000日元；现场付款仅现金，集合后可能再等20–30分钟。',source:'https://www.tablecheck.com/ja/shops/yamamotomenzou/reserve',sourceLabel:'门店 TableCheck 规则',booking:'https://www.tablecheck.com/ja/shops/yamamotomenzou/reserve',checked},
  p015:{status:'optional',detail:'官网支持提前预订饭团取货，电话 075-746-6777；需告知品项、数量、姓名、联系方式和取货时间。订单与取消截止前一日17点；这是商品预订，并非订座。',source:'https://www.onimaru-net.com/order/',sourceLabel:'官方订购说明',booking:'https://www.onimaru-net.com/order/',checked},
  n2b25b87ab02a:{status:'optional',detail:'店页写明请在营业时间拨打 075-257-1285 预约，网上暂不接受预约。原帖提到门口白板，现场排队规则仍需到店确认。',source:'https://www.hotpepper.jp/strJ000019998/',sourceLabel:'门店预约资料',checked},
  n7194a6ead5d0:book('https://yakitoridaikichisanjo.com/ja','门店页面有预约入口，电话 075-771-3126；也可直接去，是否有座看当时情况。','门店预约页'),
  n706ed3f485f1:book('https://www.hotpepper.jp/strJ004536936/yoyaku/','平台可提交预约申请；须等店家确认才算订妥。','Hot Pepper 预约页'),
  p044:book('https://kanou29.com/access.html','门店列出可预约及电话 078-599-7112；可从官网进入预约。','门店官网'),
  p027:{status:'check',detail:'收藏写的是 Hanare；同楼另有“Hanareの上”，不能混订。Hanare 候选店可查看下方预约页，先核对原帖及分店。',source:'https://r.gnavi.co.jp/plan/c192802/plan-reserve/plan/plan_list/%3Ac6',sourceLabel:'Hanare 候选店订座',booking:'https://r.gnavi.co.jp/plan/c192802/plan-reserve/plan/plan_list/%3Ac6',checked},
  p016:{status:'walkin',detail:'平等院店咖啡厅不接受预约，直接到店；忙时可能提前结束受付。',source:'https://tokichi.jp/pages/stores',sourceLabel:'中村藤吉官网门店说明',checked},
  n0f2e92dd4367:{status:'walkin',detail:'宇治本店咖啡厅不接受预约；现场登记等位，繁忙时可能提前结束受付。官网有当前等候组数。',source:'https://tokichi.jp/pages/stores',sourceLabel:'中村藤吉官网门店说明',checked},
  n494760da2845:{status:'check',detail:'候选为东寺附近的喫茶 Cizool；预约页称可线上预约，21日因弘法市不接受当日预约。请先确认是否为原帖店铺。',source:'https://autoreserve.com/ja/restaurants/Zo8Wa5vwAdmNCEiMYWDE',sourceLabel:'候选店预约页',checked},
  n584d3d5cd55f:{status:'optional',detail:'官网通知写平日可预约，周末及节假日不接受预约、直接到店；平日通过 Google 地图或 Instagram，5人以上电话咨询。规则出发前再核对。',source:'https://cafe-bossche.com/info',sourceLabel:'门店官网通知',booking:'https://cafe-bossche.com/info',checked},
  nc7895624d30d:walk('https://tabelog.com/kyoto/A2601/A260101/26033361/','京都七条候选店资料显示不接受预约；先确认与原帖为同一家。'),
  nf0f9a8673f57:{status:'optional',detail:'官网接受电话预约 075-353-5668，提前两周开放，1至4人，座位最多使用90分钟；迟到15分钟且无法联系可能取消。也可到店，忙时可能等位。',source:'https://kaikado-cafe.jp/news/',sourceLabel:'门店官网',checked},
  nab3477f9525c:walk('https://tabelog.com/kyoto/A2601/A260101/26030010/','Walden Woods Kyoto 门店资料显示不接受预约；直接到店。')
};

// 补充资料按已确认分店关联，保留其他餐饮原有的预约说明。
const details = (source, hours, fields = {}) => ({
  source, hours, revised: '2026-12-01', ...fields,
});
const tokichi = 'https://tokichi.jp/pages/stores';
const yumeKaze = 'https://www.yume-kaze.com/facility/';

export const FOOD_DETAILS = {
  nc0a7e9b37aeb: details('https://kurasu.kyoto/pages/kurasu-kyoto-stand-cafe', '08:00–18:00', {status: 'walkin', detail: '直接到店。'}),
  nf0f9a8673f57: details('https://www.kaikado-cafe.jp/info/', '平日08:00–16:00，周末08:00–17:00', {
    last: '平日15:30；周末16:30。', channel: 'phone', status: 'walkin', verified: '门店官网核实营业及最后点单时段',
    detail: '可直接到店，繁忙时可能等位。电话预约仅供参考：075-353-5668，提前两周、1至4人，座位最多90分钟；迟到15分钟且联系不上可能取消。',
  }),
  n584d3d5cd55f: details('https://cafe-bossche.com/about', '11:00–18:00', {
    last: '17:10', payment: '资料列不接受信用卡；其他支付方式待核实。',
    booking: null, channel: 'info', detail: '周末和节假日直接到店。平日可按官网通知查看 Google 地图或 Instagram 预约方式，当前没有已核实的直达订位入口。5人以上电话咨询仅供参考。',
    menu: 'https://cafe-bossche.com/info',
  }),
  nb54f33e76dd3: details(tokichi, '咖啡区11:00–22:00', {last: '21:00', label: '现场排队', detail: '京都站店不接受预约，现场等位。'}),
  nd407cad91889: details('https://itookashi.co.jp/kyoto_itookashi/', '早餐及白天营业07:00–14:30', {
    budget: '早餐约3,000日元／人', booking: 'https://www.tablecheck.com/en/kyoto-itookashi', language: '英文',
    status: 'recommended', detail: '优先从英文 TableCheck 查看1人早餐余位及所选产品。是否接待无预约客人待核实。',
  }),
  n11240048d43b: details('https://yakiniku-hiro.com/shop/ekimae.php', '晚餐17:00–23:00', {
    booking: 'https://yoyaku.toreta.in/ekimae/', language: '日文',
    dishes: '和牛五花990日元、牛舌1,180日元、和牛肉寿司拼盘980日元（参考单品价）。',
    detail: '使用京都站前店的官方网上预约，选1人。菜单或座位类型按当日页面显示。',
  }),
  nf218614ce0c5: details('https://www.giontsujiri.co.jp/store/saryotsujiri-honten/', '10:30–20:30', {
    last: '19:30', label: '现场排队', detail: '祇园本店不接受座位预约，现场等位。',
  }),
  'w261126-mugesanbo': details('https://www.takashimaya.co.jp/kyoto/specialtystores/restaurant/shop/20004', '11:00–20:00', {
    last: '19:00', budget: '约2,000日元／人', status: 'walkin', detail: '京都高岛屋店不接受预约，直接到店。',
  }),
  'p1b-tokichi-takashimaya': details(tokichi, '咖啡区10:30–20:00', {
    last: '19:00', closure: '依京都高岛屋S.C.［T8］营业安排。',
    status: 'check', detail: '预约规则待核实。此卡为四条河原町的京都高岛屋S.C.店。',
    verified: '门店官网核实营业、最后点单及休息日规则',
  }),
  'w261116-yukou-kawaramachi': details('https://yukou-kiyo.com/yukou-kawaramachi.html', '11:00–22:00', {
    status: 'check', detail: '预约规则待核实。此卡仅适用于河原町店。',
    dishes: '贝类高汤拉面850日元、鸭汤沾面950日元（参考单品价）。',
  }),
  nfe5fab82585e: details('https://menyainoichi.net/news/663335b9c7a87201ab8228cf', '午餐11:00–14:30；晚餐17:30–21:00', {
    closure: '整理券限量，发完即止。无券即使在营业时段也不能入店。',
    detail: '到猪一门店现场领当天整理券；本店午餐券10:30、晚餐券16:00起发。领券后可离开，按券面的时间回店排队，迟到可能失效。返回时间是重新排队时间。官网另列猪一离店的发券时段，留意分店。',
    verified: '官网核实领券、返回及满额规则；餐段为参考',
  }),
  n83bb44f4795b: details('https://www.tablecheck.com/zh-CN/shops/unagi-kawato/reserve', '午餐及晚餐分段，具体时段待核实。', {
    booking: 'https://www.tablecheck.com/zh-CN/shops/unagi-kawato/reserve', language: '中文',
    detail: 'TableCheck 网上预约，午餐当日10:00、晚餐15:00截止。选择1人并查看当日产品规则；当日取消可能收取100%餐费。',
  }),
  'p1b-shizuka-koen': details('https://kamameshi-shizuka.jp/free/kouen', '周日11:00开始，16:00最后点单', {
    last: '周日16:00', closure: '通常周二休息；12月13日临时调整待核实。',
    status: 'walkin', label: '堂食现场排队', detail: '堂食现场等位。外带可预订，具体渠道以门店页说明为准。',
  }),
  'p1b-hiraso-nara': details('https://hiraso.jp/shop/shop-nara/', '午餐11:30开始；晚餐17:00开始', {
    last: '午餐14:30；晚餐20:00。', status: 'walkin', label: '单人午餐预约受限',
    detail: '单人午餐不接受预约，直接到店等位。晚餐单人预约规则待核实。',
    dishes: '柿叶寿司拼盘1,650日元（参考单品价）。',
  }),
  'p1b-kamameshi-naraya': details(yumeKaze, '11:30–16:00', {
    last: '15:30', status: 'check', detail: '预约方式待核实。',
  }),
  'p1b-yamato-ramen-jo': details('https://www.yume-kaze.com/shop/yamatobeeframen-jo/', '周末10:00–18:00', {
    closure: '不定休。', status: 'check', detail: '预约方式待核实。',
  }),
  'p1b-izasa-todaiji': details(yumeKaze, '堂食11:00–17:00', {
    last: '堂食16:00', status: 'check', detail: '可现场购买柿叶寿司外带；堂食预约规则待核实。',
  }),
  'p1b-the-bar-osaka': details('https://www.sapporobeer.jp/beer/thebar2026/osaka/', '11:00–23:00', {
    last: '22:30', closure: '年末年初休息。', status: 'walkin', label: '无需预约／直接到店',
    detail: '梅田 LINKS UMEDA 一楼，札幌黑标生啤专门店。每人最多2杯为开业资料，当天供应及限杯以店方为准。',
    dishes: '黑标生啤开业参考650日元／杯。', verified: '官网核实门店、时间及最后点单；价格和限杯为开业参考',
  }),
  nb0fee4c948da: details('https://moritaya-kyoto.co.jp/restaurant/lucua/', '11:00–23:00，午餐菜单供应至16:00', {
    last: '餐食和饮品22:00', booking: 'https://autoreserve.com/en/restaurants/cKXgN5cCXJHvSRcJxhsq', language: '英文',
    detail: '官网链接到 AutoReserve 的 LUCUA1100 店，选择1人，核对是否为预约申请、套餐及平台费用。',
    verified: '门店官网核实时间及其链接的预约渠道',
  }),
  p129: details('https://www.billsjapan.com/en/locations/osaka-station', '08:30–22:00', {
    booking: 'https://www.tablecheck.com/en/shops/bills-osaka/reserve', language: '英文',
    detail: '可直接到店，也可用大阪站店英文 TableCheck 查看1人空位。',
    verified: '门店官网核实营业和预约入口',
  }),
  p106: details('https://tabelog.com/osaka/A2701/A270101/27012248/', '10:00–21:45', {
    label: '现场排队', status: 'walkin', detail: '梅田新梅田食道街门店，直接现场排队。',
  }),
};

export const ADDITIONAL_FOOD_PLACES = [
  ['p1b-shizuka-koen', '志津香公园店', '釜めし志津香 公園店', '奈良', '奈良公园'],
  ['p1b-hiraso-nara', '平宗奈良本馆', '柿の葉ずし 平宗 奈良本館', '奈良', '奈良町'],
  ['p1b-kamameshi-naraya', '釜饭ならや', '釜めし ならや', '奈良', '东大寺'],
  ['p1b-yamato-ramen-jo', '大和牛拉面城', '大和牛らーめん城', '奈良', '东大寺'],
  ['p1b-izasa-todaiji', 'ゐざさ东大寺店', 'ゐざさ 東大寺店', '奈良', '东大寺'],
  ['p1b-tokichi-takashimaya', '中村藤吉四条河原町店', '中村藤吉本店 京都髙島屋S.C.店', '京都', '四条河原町'],
  ['p1b-the-bar-osaka', 'THE BAR OSAKA', 'サッポロ生ビール黒ラベル THE BAR OSAKA', '大阪', '梅田 LINKS UMEDA'],
].map(([id, name, japaneseName, city, region]) => ({
  id, name, japaneseName, city, region, category: id === 'p1b-tokichi-takashimaya' ? '咖啡' : '吃饭',
  note: city === '奈良' ? '餐饮候选。12月13日奈良马拉松可能影响排队和交通，临时营业待核实。' : FOOD_DETAILS[id].detail,
  sourceLabel: 'P1-B 餐饮资料', sourceUrl: FOOD_DETAILS[id].source,
  evidence: '行程资料补充，未标记为已收藏或已去过。',
  coordinateStatus: '坐标尚未录入，按地图搜索确认位置。',
  mapSearchUrl: 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(japaneseName+' '+city+' '+region),
}));
