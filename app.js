import {GOJO_PLACES,GOJO_ANCHORS} from './gojo-places.mjs?v=gojo1209';
import {japanClock,mealStatus,hasMealHours} from './meal-hours.mjs?v=gojo1209';
import {setupMealPicker} from './meal-picker.mjs';
import {showTripPane} from './trip-panes.mjs';
import {ATTRACTION_VISITS, ADDITIONAL_ATTRACTIONS, renderAttractionVisit, renderBookingHowTo, visitLabel} from './attraction-visits.mjs?v=visit-audit-20261207';
import {FOOD_BOOKINGS, FOOD_DETAILS, FOOD_MENUS, ADDITIONAL_FOOD_PLACES} from './food-booking.mjs?v=menu-audit-20261207';
import {setupJourney,renderJourney,getJourneyData,sanitizeJourneyData,getTripSuntoryBooking} from './journey.js?v=trip1209';
import {openSuntoryGuide} from './suntory-guide.mjs?v=trip1209';
import {hasCoordinate,distanceKm,orderedPlaces,withinBounds} from './geo.mjs';
import {createFreeMap,mapCategory} from './free-map.mjs?v=gps1209';

// TICKET_DATA_START
const TICKET_INFO={"p006":{"name":"八坂庚申堂","city":"京都","status":"free","action":"普通参拜不用提前买票","description":"常规参拜免费，许愿物另付；临时活动未核","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜不用提前买票","常规参拜免费，许愿物另付；临时活动未核"],"note":""},"p085":{"name":"八坂神社","city":"京都","status":"free","action":"直接参拜","description":"境内免费","price":"免费","unit":"","sources":[{"label":"京都府观光","url":"https://www.kyoto-kankou.or.jp/info_search/105"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接参拜","境内免费"],"note":""},"p089":{"name":"东本愿寺","city":"京都","status":"free","action":"直接参拜","description":"普通参拜免费","price":"免费","unit":"","sources":[{"label":"京都府观光","url":"https://www.kyoto-kankou.or.jp/info_search/1209"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接参拜","普通参拜免费"],"note":""},"p020":{"name":"东福寺","city":"京都","status":"onsite","action":"当日入口按区域买票","description":"通天桥/开山堂普通600円；本坊庭园自2026年11月起600円；共通券官网目前列1,000円；12月7日起冬季受付至15:30","price":"600","unit":"円","sources":[{"label":"官方","url":"https://tofukuji.jp/guide/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["当日入口按区域买票","通天桥/开山堂普通600円；本坊庭园自2026年11月起600円；共通券官网目前列1,000円；12月7日起冬季受付至15:30"],"note":""},"p087":{"name":"东寺","city":"京都","status":"onsite","action":"现场按日间/夜间项目买票；特定在线产品从官方进入","description":"12月10—13日日间五重塔初层+金堂/讲堂1,200円，夜间1,000円；14日起日间金堂/讲堂800円","price":"1,200","unit":"円","sources":[{"label":"官方","url":"https://toji.or.jp/admission/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["现场按日间/夜间项目买票；特定在线产品从官方进入","12月10—13日日间五重塔初层+金堂/讲堂1,200円，夜间1,000円；14日起日间金堂/讲堂800円"],"note":""},"p083":{"name":"二年坂","city":"京都","status":"free","action":"直接逛街","description":"街道无景点门票","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接逛街","街道无景点门票"],"note":""},"p092":{"name":"二条城","city":"京都","status":"reserve","action":"现场或官网买普通票；本丸另预约时段","description":"入城800円，入城+二之丸1,300円；本丸另1,000円且不含入城费","price":"800","unit":"円起","sources":[{"label":"官方中文","url":"https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/?lang=zh-hans"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["先决定只入城、加二之丸，还是还要参观本丸。","入城800円；入城＋二之丸1,300円；本丸另1,000円且不含入城。","本丸需从官方进入售票系统，选择日期、时段，30天前开售。","参观本丸至少提前20分钟入城，再走到本丸受付。"],"note":"普通入城可现场买；“提前安排”主要针对本丸时段，不代表所有参观都要预约。","buy":"https://nijo-jocastle.city.kyoto.lg.jp/admission/honmaru/?lang=zh-hans","buyLabel":"查看中文票种说明"},"p081":{"name":"伏见稻荷大社","city":"京都","status":"free","action":"直接参拜、走鸟居","description":"普通参拜免费","price":"免费","unit":"","sources":[{"label":"京都府观光","url":"https://www.kyoto-kankou.or.jp/info_search/323"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接参拜、走鸟居","普通参拜免费"],"note":""},"p097":{"name":"贵船神社","city":"京都","status":"free","action":"普通参拜不预约","description":"免费；冬季闭门时间及当天接驳出发前看官网","price":"免费","unit":"","sources":[{"label":"官方","url":"https://kifunejinja.jp/info/"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜不预约","免费；冬季闭门时间及当天接驳出发前看官网"],"note":""},"p004":{"name":"和服森林","city":"京都","status":"free","action":"普通装置区直接走看","description":"没有把和服租赁/足汤等算作免费；附属项目未核","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通装置区直接走看","没有把和服租赁/足汤等算作免费；附属项目未核"],"note":""},"n17f98066e9b0":{"name":"河合神社","city":"京都","status":"free","action":"普通参拜直接去","description":"常规参拜免费，美丽绘马等另付","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","常规参拜免费，美丽绘马等另付"],"note":""},"nb43052ae8949":{"name":"建仁寺","city":"京都","status":"onsite","action":"境内散步；进方丈/法堂等在入口买票","description":"付费拝观800円；官网公告2027才另调价，本次按2026价","price":"800","unit":"円","sources":[{"label":"官方","url":"https://www.kenninji.jp/access/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["境内散步；进方丈/法堂等在入口买票","付费拝观800円；官网公告2027才另调价，本次按2026价"],"note":""},"p096":{"name":"金阁寺","city":"京都","status":"onsite","action":"入口买参拜券","description":"500円；有现场现金/部分非现金支付","price":"500","unit":"円","sources":[{"label":"官方","url":"https://www.shokoku-ji.jp/kinkakuji/access/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["入口买参拜券","500円；有现场现金/部分非现金支付"],"note":""},"p005":{"name":"锦天满宫","city":"京都","status":"free","action":"普通参拜直接去","description":"常规参拜免费","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","常规参拜免费"],"note":""},"p088":{"name":"京都塔","city":"京都","status":"onsite","action":"现场柜台或官方电子票","description":"展望台1,000円；不需要为普通登塔提前很久锁时间","price":"1,000","unit":"円","sources":[{"label":"官方","url":"https://www.kyoto-tower.jp/fee/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["现场柜台或官方电子票","展望台1,000円；不需要为普通登塔提前很久锁时间"],"note":""},"p035":{"name":"京都铁道博物馆","city":"京都","status":"onsite","action":"官网进入电子票，或现场买票","description":"普通入馆1,500円（至2027年2月底）；SL/驾驶模拟等不混作普通门票","price":"1,500","unit":"円","sources":[{"label":"官方","url":"https://www.kyotorailwaymuseum.jp/guide/index.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["官网进入电子票，或现场买票","普通入馆1,500円（至2027年2月底）；SL/驾驶模拟等不混作普通门票"],"note":""},"p093":{"name":"京都御苑","city":"京都","status":"free","action":"公园普通散步直接去","description":"御苑公园无需购票；收藏是御苑，不是预约参观的桂离宫/修学院离宫；若进京都御所，也是另一设施","price":"免费","unit":"","sources":[{"label":"宫内厅御所说明","url":"https://kyoto-gosho.kunaicho.go.jp/visit"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["公园普通散步直接去","御苑公园无需购票；收藏是御苑，不是预约参观的桂离宫/修学院离宫；若进京都御所，也是另一设施"],"note":""},"p003":{"name":"岚山公园中之岛","city":"京都","status":"free","action":"直接散步","description":"公园普通游览无门票；原帖河灯/篝火不代表12月有活动","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接散步","公园普通游览无门票；原帖河灯/篝火不代表12月有活动"],"note":""},"p098":{"name":"瑠璃光院","city":"京都","status":"onsite","action":"本次可开放的12月10—13日不在强制预约区间","description":"2,000円，秋季至12月13日；不可把“琉璃光院”另算一处","price":"2,000","unit":"円","sources":[{"label":"官方","url":"https://rurikoin.komyoji.com/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["本次可开放的12月10—13日不在强制预约区间","2,000円，秋季至12月13日；不可把“琉璃光院”另算一处"],"note":"2026秋季开放至12月13日；强制预约区间止于12月6日。你旅期内的开放日按当前公告无需提前预约。"},"p095":{"name":"龙安寺","city":"京都","status":"onsite","action":"入口买票","description":"600円；12月冬季时间8:30—16:30","price":"600","unit":"円","sources":[{"label":"京都府观光","url":"https://www.kyoto-kankou.or.jp/info_search/3455"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["入口买票","600円；12月冬季时间8:30—16:30"],"note":""},"p034":{"name":"梅小路公园","city":"京都","status":"free","action":"直接散步","description":"公园本身无门票，园内博物馆等另计","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接散步","公园本身无门票，园内博物馆等另计"],"note":""},"p070":{"name":"南禅寺","city":"京都","status":"onsite","action":"普通境内/水路阁散步；三门、方丈分别入口购票","description":"三门600円，方丈庭园600円；不把天授庵包含进来","price":"600","unit":"円","sources":[{"label":"官方","url":"https://www.nanzenji.or.jp/about_rinzaishu/visit"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通境内/水路阁散步；三门、方丈分别入口购票","三门600円，方丈庭园600円；不把天授庵包含进来"],"note":""},"p086":{"name":"平安神宫","city":"京都","status":"onsite","action":"普通境内参拜；进神苑现场买票","description":"境内与收费神苑分开，神苑最终票价以官方当日为准","price":"按项目","unit":"","sources":[{"label":"官方神苑","url":"https://www.heianjingu.or.jp/map/garden/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通境内参拜；进神苑现场买票","境内与收费神苑分开，神苑最终票价以官方当日为准"],"note":""},"p041":{"name":"祇王寺","city":"京都","status":"check","action":"普通入口买票","description":"官方当前检索列祇王寺单独500円；旧300円资料仍混在网上；页面直读本次503，留待临行复核","price":"500","unit":"円","sources":[{"label":"官方参拜页","url":"https://www.giouji.or.jp/access/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通入口买票","官方当前检索列祇王寺单独500円；旧300円资料仍混在网上；页面直读本次503，留待临行复核"],"note":"官网检索列500円，旧300円资料仍混在网上；本轮官网直读503，出发前复核。"},"p155":{"name":"祇园","city":"京都","status":"free","action":"直接逛公共街道","description":"街区无门票；不代表可进入私人巷道/建筑","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接逛公共街道","街区无门票；不代表可进入私人巷道/建筑"],"note":""},"p082":{"name":"清水寺","city":"京都","status":"onsite","action":"普通参观当天入口买票即可","description":"500円；本次赶不上11月秋季夜间特别参观","price":"500","unit":"円","sources":[{"label":"JR东海观光","url":"https://souda-kyoto.jp/guide/spot/kiyomizudera.html"},{"label":"寺院官方","url":"https://www.kiyomizudera.or.jp/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通参观当天入口买票即可","500円；本次赶不上11月秋季夜间特别参观"],"note":""},"p094":{"name":"仁和寺","city":"京都","status":"onsite","action":"按御所庭园/特别公开项目在入口买票","description":"御所庭园800円；其他展览/特别区域另看票种","price":"800","unit":"円","sources":[{"label":"官方","url":"https://ninnaji.jp/visit/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["按御所庭园/特别公开项目在入口买票","御所庭园800円；其他展览/特别区域另看票种"],"note":""},"p084":{"name":"三年坂","city":"京都","status":"free","action":"直接逛街","description":"街道无景点门票","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接逛街","街道无景点门票"],"note":""},"p022":{"name":"天授庵","city":"京都","status":"onsite","action":"单独入口买票","description":"500円，与南禅寺三门/方丈分开售票","price":"500","unit":"円","sources":[{"label":"京都府观光","url":"https://www.kyoto-kankou.or.jp/info_search/173"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["单独入口买票","500円，与南禅寺三门/方丈分开售票"],"note":""},"p138":{"name":"无邻庵","city":"京都","status":"reserve","action":"官网选时段并预付","description":"12月10—15日当前公布为600円档；30天前开售；取消100%费用","price":"600","unit":"円","sources":[{"label":"官方","url":"https://murin-an.jp/info/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["打开官方信息页，进入「入場のご予約はこちら」。","认准「無鄰菴 来場予約」，选择人数、日期和入场时段。","按系统提供的方式预付；支付宝、微信可用性尚未验证。","确认想去再付款：官网取消规则为收取100%费用。"],"note":"旅期当前公布为600円；30天前开售，最迟入场前1小时预约，无预约可能限流。","buy":"https://murin-an.jp/info/","buyLabel":"查看官方预约说明"},"p090":{"name":"西本愿寺","city":"京都","status":"free","action":"普通参拜直接去","description":"普通参拜与特别导览分开，未逐项复核附属项目","price":"免费","unit":"","sources":[{"label":"官网","url":"https://www.hongwanji.kyoto/"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","普通参拜与特别导览分开，未逐项复核附属项目"],"note":""},"nee22f530aa02":{"name":"下鸭神社","city":"京都","status":"free","action":"普通境内直接参拜","description":"境内免费；特别公开区域另看","price":"免费","unit":"","sources":[{"label":"京阪","url":"https://www.keihan.co.jp/visiting/spot/detail/116.html"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通境内直接参拜","境内免费；特别公开区域另看"],"note":""},"p099":{"name":"三千院","city":"京都","status":"onsite","action":"普通散客直接到大原三千院的拝观受付，买成人票后进入","description":"700円；12月至2月9:00—16:30、无休；官网地址京都市左京区大原来迎院町540；未发现普通散客必须事前预约要求，团体/体验预约另论","price":"700","unit":"円","sources":[{"label":"寺院官方","url":"https://www.sanzenin.or.jp/guide/info"},{"label":"京都官方观光","url":"https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2522"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["前往京都大原三千院，地址为左京区大原来迎院町540。","在入口「拝観受付」购买普通成人参拜票。","12月至2月参观时间9:00—16:30；普通散客未见强制提前预约要求。"],"note":"三千院真实存在、正常开放。历史Google收藏中的“院／地点已不存在”属于旧条目关联问题，不是寺院消失。"},"p010":{"name":"银阁寺","city":"京都","status":"onsite","action":"入口买参拜券","description":"2026年4月起成人1,000円；旧500円攻略已过时，12月9:00—16:30","price":"1,000","unit":"円","sources":[{"label":"官方","url":"https://www.shokoku-ji.jp/ginkakuji/access/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["入口买参拜券","2026年4月起成人1,000円；旧500円攻略已过时，12月9:00—16:30"],"note":""},"p069":{"name":"永观堂","city":"京都","status":"onsite","action":"普通拝观当天入口买票","description":"普通成人1,000円；2026秋季夜场及寺宝展至12月6日","price":"1,000","unit":"円","sources":[{"label":"官方拝观页","url":"https://www.eikando.or.jp/haikan.html"},{"label":"普通票价表","url":"https://www.eikando.or.jp/pdf/haikanryo.pdf"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通拝观当天入口买票","普通成人1,000円；2026秋季夜场及寺宝展至12月6日"],"note":""},"p126":{"name":"大阪城公园","city":"大阪","status":"free","action":"普通入园直接去","description":"免费；天守阁、西之丸等设施另计","price":"免费","unit":"","sources":[{"label":"大阪观光局","url":"https://osaka-info.jp/spot/osaka-castle-park/"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通入园直接去","免费；天守阁、西之丸等设施另计"],"note":""},"p127":{"name":"大阪城天守阁","city":"大阪","status":"onsite","action":"官网电子票或现场买票","description":"1,200円；携程本轮只核到景点页，未核12月具体门票库存","price":"1,200","unit":"円","sources":[{"label":"官方","url":"https://www.osakacastle.net/guide/?lang=ja"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["官网电子票或现场买票","1,200円；携程本轮只核到景点页，未核12月具体门票库存"],"note":""},"p007":{"name":"大阪水族馆 海游馆","city":"大阪","status":"reserve","action":"官网/官方列名平台买日期时段电子票","description":"动态票价，看选定日期；网上买票减少购票排队，不代表所有入馆等候都免除","price":"按日期","unit":"","sources":[{"label":"官方票务","url":"https://www.kaiyukan.com/info/ticket/kaiyukan/"},{"label":"销售渠道","url":"https://www.kaiyukan.com/company/news/20616.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["从官网e票入口，或官方列名的Trip.com、Klook、KKday进入购买。","选择成人、游玩日期及具体入场时段。","核对正式入馆凭证及是否需兑换；网上购票不保证所有入馆等待都免除。"],"note":"官网电子票跳转曾遇403，未核付款；Trip.com与携程国内App库存不能视作完全相同。","buy":"https://www.kaiyukan.com/info/ticket/kaiyukan/","buyLabel":"查看官方购票渠道"},"p154":{"name":"道顿堀格力高招牌","city":"大阪","status":"free","action":"在公共街道看、拍照","description":"无需买“招牌门票”；游船是额外产品","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["在公共街道看、拍照","无需买“招牌门票”；游船是额外产品"],"note":""},"p125":{"name":"梅田蓝天大厦空中庭园","city":"大阪","status":"onsite","action":"官网电子票或现场买票，国内平台可比价","description":"正价2,000円；官方链接的前售电子票存在优惠产品，是否适用看日期/产品","price":"2,000","unit":"円","sources":[{"label":"官方","url":"https://www.skybldg.co.jp/observatory/information/"},{"label":"前售","url":"https://www.skybldg.co.jp/ticketplan/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["官网电子票或现场买票，国内平台可比价","正价2,000円；官方链接的前售电子票存在优惠产品，是否适用看日期/产品"],"note":""},"p029":{"name":"难波八阪神社","city":"大阪","status":"free","action":"普通参拜直接去","description":"免费","price":"免费","unit":"","sources":[{"label":"大阪观光局","url":"https://osaka-info.jp/experience/ja/osaka/spot/246"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","免费"],"note":""},"p008":{"name":"胜尾寺","city":"大阪","status":"onsite","action":"现场或官网Web入山券","description":"500円；Web入山票与自驾停车预约是两回事，不能因停车预约推断所有游客强制预约","price":"500","unit":"円","sources":[{"label":"官方","url":"https://katsuo-ji-temple.or.jp/access/index.php"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["现场或官网Web入山券","500円；Web入山票与自驾停车预约是两回事，不能因停车预约推断所有游客强制预约"],"note":""},"p009":{"name":"四天王寺","city":"大阪","status":"onsite","action":"普通境内与收费区分开，入口现场购票","description":"中心伽蓝500円、庭园300円、宝物馆500円，按想看的选","price":"500","unit":"円","sources":[{"label":"官方","url":"https://www.shitennoji.or.jp/access.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通境内与收费区分开，入口现场购票","中心伽蓝500円、庭园300円、宝物馆500円，按想看的选"],"note":""},"n4814b99c8331":{"name":"太阳之塔","city":"大阪","status":"reserve","action":"外观与内部区分；内部官网约时段","description":"塔内720円另需公园入园；套票1,080円；满额不卖当日票","price":"1,080","unit":"円起","sources":[{"label":"官方预约","url":"https://taiyounotou-expo70.jp/reserve/"},{"label":"费用","url":"https://taiyounotou-expo70.jp/guide/fee/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["进入官方预约页的「一般予約（個人の方）」。","选择日期、时段、人数；没有公园票时，查看“塔内＋公园”套票。","塔内单票720円另需公园入园；套票成人1,080円。","保存预约QR码；当日票仅在有空位时出售。"],"note":"外观、入园和塔内参观是不同事项，不能只买公园票就认为可以入塔。","buy":"https://taiyounotou-expo70.jp/reserve/","buyLabel":"查看塔内预约"},"p066":{"name":"通天阁","city":"大阪","status":"reserve","action":"官网先约入场时段","description":"普通展望台1,500円；特别屋外展望台/滑梯等另看包含项目","price":"1,500","unit":"円起","sources":[{"label":"官方","url":"https://www.tsutenkaku.co.jp/annai/index.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["进入官网链接的售票系统，选择展望台项目。","核对是否包含屋外展望台、滑梯等，再选日期和入场时间。","若买的是兑换券或使用部分通票，按要求当天现场预约入场时间。"],"note":"兑换券不一定已经锁定入场时段。","buy":"https://ars-tsutenkaku.triplabo.jp/","buyLabel":"打开官方链接售票系统"},"p124":{"name":"HEP FIVE 摩天轮","city":"大阪","status":"onsite","action":"普通搭乘现场购票","description":"官方当前列1,000円，2026年4月已从800円调整；出发当天看运行公告","price":"1,000","unit":"円","sources":[{"label":"官方","url":"https://www.hepfive.jp/ferriswheel"},{"label":"全国观光机构资料","url":"https://www.japan47go.travel/ja/detail/12d35063-2fb0-486f-be9e-40e0d15dbf69"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通搭乘现场购票","官方当前列1,000円，2026年4月已从800円调整；出发当天看运行公告"],"note":""},"p067":{"name":"USJ环球影城","city":"大阪","status":"reserve","action":"预先买指定日期票；按需另买快通","description":"按日期计价；Studio Pass不自动保证所有热门区域入场时段","price":"按日期","unit":"","sources":[{"label":"官方中文","url":"https://www.usj.co.jp/web/zh/cn/tickets/"},{"label":"区域入场说明","url":"https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket-category"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["先购买指定日期的Studio Pass大门票。","国内平台选择成人、日期，并核对是否已出票、可使用凭证及退改。","如需快速通行，另买Express Pass，逐项核对设施及任天堂园区时间。"],"note":"大门票、快速通行、热门区域入场资格分开确认；预订成功待出票不等于拿到正式QR券。","buy":"https://www.usj.co.jp/web/zh/cn/tickets/","buyLabel":"查看官方中文票务"},"p062":{"name":"冰室神社","city":"奈良","status":"free","action":"普通参拜直接去","description":"常规参拜免费，体验/御朱印另计","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","常规参拜免费，体验/御朱印另计"],"note":""},"p063":{"name":"春日大社","city":"奈良","status":"onsite","action":"普通参拜所免费；特別参拜现场受付","description":"御本殿特別参拜700円；国宝殿等不自动包含","price":"700","unit":"円","sources":[{"label":"官方","url":"https://www.kasugataisha.or.jp/about/basic/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通参拜所免费；特別参拜现场受付","御本殿特別参拜700円；国宝殿等不自动包含"],"note":""},"p060":{"name":"东大寺","city":"奈良","status":"onsite","action":"大佛殿等各建筑入口现场买票","description":"大佛殿成人800円；法华堂、戒坛堂、博物馆分别收费，官网写现金支付","price":"800","unit":"円起","sources":[{"label":"官方","url":"https://www.todaiji.or.jp/information/haikan/"}],"evidence":"官方/机构资料核查","payment":"官网写明现金支付；请准备日元现金。","steps":["大佛殿等各建筑入口现场买票","大佛殿成人800円；法华堂、戒坛堂、博物馆分别收费，官网写现金支付"],"note":""},"p061":{"name":"奈良公园","city":"奈良","status":"free","action":"直接散步看鹿","description":"公园普通入园无门票；鹿饼另买，不等于入园票","price":"免费","unit":"","sources":[{"label":"官方","url":"https://www3.pref.nara.jp/park/"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接散步看鹿","公园普通入园无门票；鹿饼另买，不等于入园票"],"note":""},"p064":{"name":"若草山","city":"奈良","status":"onsite","action":"开山期山脚南/北门现场买入山票","description":"150円；常规开放9:00—17:00，至12月第二个周日即13日","price":"150","unit":"円","sources":[{"label":"奈良县","url":"https://www.pref.nara.jp/site/park/2585.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["开山期山脚南/北门现场买入山票","150円；常规开放9:00—17:00，至12月第二个周日即13日"],"note":""},"p068":{"name":"平等院","city":"宇治","status":"onsite","action":"普通庭园/博物馆入口买票；凤凰堂内部进园后现场先到先得受付","description":"庭园+凤翔馆700円；凤凰堂内部另300円，每20分钟35人，9:10开始受付，满额提前结束；不是网上抢普通门票","price":"700","unit":"円起","sources":[{"label":"官方","url":"https://www.byodoin.or.jp/guide/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["普通庭园＋凤翔馆在入口购买，成人700円。","若要进凤凰堂，入园后另外申请现场名额，另付300円。","9:10开始受付，每20分钟35人，满额会提前结束。"],"note":"凤凰堂内部名额与普通门票分开；不要把普通入园误当成已经预约内部。"},"p018":{"name":"宇治桥","city":"宇治","status":"free","action":"直接步行","description":"公共桥梁无门票","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接步行","公共桥梁无门票"],"note":""},"p001":{"name":"宇治上神社","city":"宇治","status":"free","action":"普通参拜直接去","description":"常规参拜免费","price":"免费","unit":"","sources":[{"label":"官方","url":"https://ujikamijinja.amebaownd.com/"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","常规参拜免费"],"note":""},"p017":{"name":"宇治神社","city":"宇治","status":"free","action":"普通参拜直接去","description":"常规参拜免费","price":"免费","unit":"","sources":[{"label":"官方","url":"http://uji-jinja.com/"}],"evidence":"官方/机构资料核查","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","常规参拜免费"],"note":""},"p002":{"name":"源氏物语博物馆","city":"宇治","status":"onsite","action":"现场买普通门票","description":"600円；周一休馆，12月14日按常规不开放","price":"600","unit":"円","sources":[{"label":"宇治市","url":"https://www.city.uji.kyoto.jp/site/genji/62918.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["现场买普通门票","600円；周一休馆，12月14日按常规不开放"],"note":""},"p156":{"name":"北野异人馆街","city":"神户","status":"free","action":"逛公共街道无需票；入具体异人馆再单买/选套票","description":"“异人馆街”不是一张通票覆盖所有房子的单一场馆，尚未选具体房子，不预购套餐","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["逛公共街道无需票；入具体异人馆再单买/选套票","“异人馆街”不是一张通票覆盖所有房子的单一场馆，尚未选具体房子，不预购套餐"],"note":""},"p011":{"name":"兵库县立美术馆","city":"神户","status":"onsite","action":"按常设/特展在官方售票或现场买票","description":"展览不同价格不同；周一常规休馆，12月14日先排除","price":"按项目","unit":"","sources":[{"label":"官方","url":"https://www.artm.pref.hyogo.jp/access/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["按常设/特展在官方售票或现场买票","展览不同价格不同；周一常规休馆，12月14日先排除"],"note":""},"p037":{"name":"布引香草园","city":"神户","status":"onsite","action":"官网Web票或现场买缆车+花园票","description":"本次圣诞档成人往返3,300円；天气可能影响缆车；普通网上票不等于免乘车队","price":"3,300","unit":"円","sources":[{"label":"官方圣诞公告","url":"https://www.kobeherb.com/tips/kobechristmasmarket/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["官网Web票或现场买缆车+花园票","本次圣诞档成人往返3,300円；天气可能影响缆车；普通网上票不等于免乘车队"],"note":""},"p159":{"name":"美利坚公园","city":"神户","status":"free","action":"直接散步","description":"公共公园无门票；港塔和其他收费项目另计","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接散步","公共公园无门票；港塔和其他收费项目另计"],"note":""},"p157":{"name":"南京町","city":"神户","status":"free","action":"直接逛街","description":"街区无门票，餐饮消费不在本轮","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接逛街","街区无门票，餐饮消费不在本轮"],"note":""},"p040":{"name":"神户港塔","city":"神户","status":"reserve","action":"官网选日期/入场时间；现场看余位","description":"展望层1,000円，含屋顶1,200円；恶劣天气屋顶可能关闭","price":"1,000","unit":"円起","sources":[{"label":"官方","url":"https://www.kobe-port-tower.com/ticket/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["进入官方票务页，选择展望层，或展望层＋屋顶。","选择日期及入场时间。","展望层1,000円，含屋顶1,200円；保留正式电子凭证。"],"note":"现场仅卖有空位的当日票；恶劣天气可能关闭屋顶。","buy":"https://www.kobe-port-tower.com/ticket/","buyLabel":"查看港塔票种"},"p026":{"name":"神户面包超人博物馆","city":"神户","status":"reserve","action":"官网进入指定日期时段票购买","description":"2,000—2,500円，28天前10:00日本时间开售；免费商业区不等于博物馆已入馆","price":"2,000–2,500","unit":"円","sources":[{"label":"官方","url":"https://www.kobe-anpanman.jp/guide/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["从官网进入指定日期、时段售票。","选择成人、日期、入馆时间。","28天前日本10:00开售；核对要进的是付费博物馆。"],"note":"免费商业区与付费博物馆不同；这是亲子项目，收藏不等于本次必须去。","buy":"https://www.kobe-anpanman.jp/guide/","buyLabel":"查看官方入馆说明"},"p055":{"name":"白良滨","city":"和歌山/白滨","status":"free","action":"直接到海滩公共区域散步","description":"普通海滩散步无需景点门票；12月不按海水浴体验安排","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["直接到海滩公共区域散步","普通海滩散步无需景点门票；12月不按海水浴体验安排"],"note":""},"p051":{"name":"番所庭园","city":"和歌山/白滨","status":"onsite","action":"入园现场买票","description":"600円；9—3月8:00—17:00，最晚16:30入园","price":"600","unit":"円","sources":[{"label":"官方","url":"https://banndoko.com/company.html"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["入园现场买票","600円；9—3月8:00—17:00，最晚16:30入园"],"note":""},"p052":{"name":"和歌山城","city":"和歌山/白滨","status":"onsite","action":"公园散步与天守阁入馆分开；登阁现场买票","description":"天守阁410円；西之丸庭园免费","price":"410","unit":"円","sources":[{"label":"官方","url":"https://wakayamajo.jp/riyou/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["公园散步与天守阁入馆分开；登阁现场买票","天守阁410円；西之丸庭园免费"],"note":""},"p048":{"name":"纪三井寺","city":"和歌山/白滨","status":"check","action":"现场按步行参拜/缆车/登楼项目选择","description":"官网收费表为图片，本轮未抄取最终金额，不能用旧攻略合并成一个票价","price":"待确认","unit":"","sources":[{"label":"官方","url":"https://www.kimiidera.com/worship/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["现场按步行参拜/缆车/登楼项目选择","官网收费表为图片，本轮未抄取最终金额，不能用旧攻略合并成一个票价"],"note":"步行、缆车、登楼为不同项目；官网费用表为图片，本轮未核最终金额，不抄旧攻略凑价。"},"p054":{"name":"千叠敷","city":"和歌山/白滨","status":"free","action":"海岸普通观景直接去","description":"普通海岸游览无景点门票；交通/停车另算","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["海岸普通观景直接去","普通海岸游览无景点门票；交通/停车另算"],"note":""},"p053":{"name":"三段壁","city":"和歌山/白滨","status":"onsite","action":"悬崖地表观景与地下洞窟分开；洞窟现场/官方链接购票","description":"洞窟1,500円；官网提示12月中旬可能维护休馆，若真去必须再核具体日期","price":"1,500","unit":"円","sources":[{"label":"官方","url":"https://sandanbeki.com/cave/"}],"evidence":"官方/机构资料核查","payment":"具体付款方式未逐项核实；没有把官网入口视作支付宝／微信已可支付。","steps":["悬崖地表观景与地下洞窟分开；洞窟现场/官方链接购票","洞窟1,500円；官网提示12月中旬可能维护休馆，若真去必须再核具体日期"],"note":"地表观景与收费洞窟分开；官网提示12月中旬可能维护，具体日期仍需复核。"},"p047":{"name":"伊太祈曽神社","city":"和歌山/白滨","status":"free","action":"普通参拜直接去","description":"常规参拜免费；猫猫电车车票不是神社门票","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["普通参拜直接去","常规参拜免费；猫猫电车车票不是神社门票"],"note":""},"p056":{"name":"圆月岛","city":"和歌山/白滨","status":"free","action":"岸边观景无需预约","description":"不把观光船/其他海上体验算作免费；本轮不研究登岛","price":"免费","unit":"","sources":[],"evidence":"常规资料初筛","payment":"普通公共区域或常规参拜不收门票；附属展览、御朱印、体验或消费另计。","steps":["岸边观景无需预约","不把观光船/其他海上体验算作免费；本轮不研究登岛"],"note":""},"ndfee5563e7eb":{"name":"西芳寺（苔寺）","city":"京都","status":"reserve","price":"待确认","unit":"","action":"官方要求前一天之前预约；从寺院官网进入into Saihoji，注册账号、选参拜日期并按流程付款；线上最终费用以预约页为准","description":"真想去再提前定；不建议照“到门口买票”方式尝试。官网｜FAQ","sources":[{"label":"官网","url":"https://saihoji-kokedera.com/"},{"label":"FAQ","url":"https://intosaihoji.com/faq/"}],"evidence":"来源候选 · 非已保存确认","payment":"未完成目标日期及付款核实。","steps":["官方要求前一天之前预约；从寺院官网进入into Saihoji，注册账号、选参拜日期并按流程付款；线上最终费用以预约页为准"],"note":"真想去再提前定；不建议照“到门口买票”方式尝试。官网｜FAQ"},"nd472879c15aa":{"name":"白龙园","city":"京都","status":"check","price":"待确认","unit":"","action":"本次旅期已过常规秋季公开，暂不预约。","description":"本次12月10日才到，常规秋季公开已结束，暂时不用为它抢票。官方","sources":[{"label":"官方","url":"https://hakuryuen.com/plan/event/post-394/"}],"evidence":"来源候选 · 非已保存确认","payment":"未完成目标日期及付款核实。","steps":["事前预约，现场现金支付；2026秋季公开10月10日至12月6日"],"note":"本次12月10日才到，常规秋季公开已结束，暂时不用为它抢票。官方"},"nb9b7368d206a":{"name":"祐斋亭","city":"京都","status":"check","price":"待确认","unit":"","action":"官网选时段并预付；11月16日至12月6日红叶档3,000円","description":"这段票价不直接套到你12月10日后；12月后段营业和票价需选日期再查。官方","sources":[{"label":"官方","url":"https://www.yusai.kyoto/"}],"evidence":"来源候选 · 非已保存确认","payment":"未完成目标日期及付款核实。","steps":["官网选时段并预付；11月16日至12月6日红叶档3,000円"],"note":"这段票价不直接套到你12月10日后；12月后段营业和票价需选日期再查。官方"},"n7cb652b456a7":{"name":"园光寺（圓光寺）","city":"京都","status":"onsite","price":"按日期","unit":"","action":"11月10日至12月10日特别参观需预约，成人1,500円；其他期间官方说明无需预约","description":"你抵达后主要落在普通参观期，不用为11月红叶预约焦虑。官方","sources":[{"label":"官方","url":"https://www.enkouji.jp/news/"}],"evidence":"来源候选 · 非已保存确认","payment":"未完成目标日期及付款核实。","steps":["11月10日至12月10日特别参观需预约，成人1,500円；其他期间官方说明无需预约"],"note":"你抵达后主要落在普通参观期，不用为11月红叶预约焦虑。官方"},"nf3608d8f99a7":{"name":"常寂光寺","city":"京都","status":"check","price":"待确认","unit":"","action":"普通参观不需预约，入口票600円","description":"原来源“清晨场次”不能等同普通参观要求；FAQ明确普通不需预订。官方","sources":[{"label":"官方","url":"https://jojakko-ji.or.jp/faq/"}],"evidence":"来源候选 · 非已保存确认","payment":"未完成目标日期及付款核实。","steps":["普通参观不需预约，入口票600円"],"note":"原来源“清晨场次”不能等同普通参观要求；FAQ明确普通不需预订。官方"},"ne97c9be678df":{"name":"毘沙门堂","city":"京都","status":"onsite","price":"1,000","unit":"円","action":"官网列入山拝观成人1,000円，红叶/樱花高峰前庭与建筑有分项收费","description":"不能继续套用“境内全部免费”的旧说法；12月受付15:30结束。官方","sources":[{"label":"官方","url":"https://www.bishamon.or.jp/visiting_and_transportation_information/"}],"evidence":"来源候选 · 非已保存确认","payment":"未完成目标日期及付款核实。","steps":["官网列入山拝观成人1,000円，红叶/樱花高峰前庭与建筑有分项收费"],"note":"不能继续套用“境内全部免费”的旧说法；12月受付15:30结束。官方"}};
// TICKET_DATA_END
// TICKET_HELPERS_START
const TICKET_LABELS={free:'直接去',onsite:'现场买票',reserve:'提前安排',blocked:'暂未解决',check:'需再确认'};
const attractionVisit = place => ATTRACTION_VISITS[place.id];
function ticketFor(place){return ['景点','散步'].includes(place.category)?place.ticket||TICKET_INFO[place.id]:null}
function ticketPrice(ticket){return ticket.price==='待确认'?'票价待核':ticket.price==='按日期'?'按日期计价':ticket.price==='按项目'?'按项目计价':ticket.price+ticket.unit}
function ticketLabel(ticket){if(ticket.name==='二条城')return '本丸另预约';if(ticket.name==='西芳寺（苔寺）')return '需提前预约';if(ticket.name==='白龙园')return '本季公开已结束';return TICKET_LABELS[ticket.status]}
// These legacy instructions match the current product and remain useful.
const legacyVisitSteps = new Set(['p138','p092','p066','n4814b99c8331']);
function visitWithPrevious(place){
  const visit=attractionVisit(place),old=ticketFor(place);
  if(!visit||!old||visit.suppressPrevious)return visit;
  const knownPrice=/^\d[\d,]*$/.test(old.price)&&old.unit&&['onsite','reserve'].includes(old.status);
  const unknownPrice=!visit.price||/^(待核实|收费，金额待核实)$/.test(visit.price);
  const price=unknownPrice&&knownPrice&&visit.status!=='check'&&visit.status!=='blocked'?ticketPrice(old)+'（既有资料）':visit.price;
  const useSteps=legacyVisitSteps.has(place.id);
  const booking=visit.booking||(useSteps?old.buy:null);
  const previous=price!==visit.price||useSteps?{
    checked:old.checkedAt||'2026-11-11', evidence:old.evidence, sources:old.sources||[],
    steps:useSteps?old.steps||[]:[], note:useSteps?old.note:'',
  }:null;
  return {...visit,price,booking,previous,
    payment:visit.payment||(useSteps||visit.status===old.status?old.payment:undefined),
  };
}
function ticketSummary(place){
  const visit=visitWithPrevious(place), legacy=ticketFor(place);
  if(!visit&&!legacy)return '';
  const price=visit?(visit.price||'票价待核实'):ticketPrice(legacy);
  const label=visit?visitLabel(visit):ticketLabel(legacy);
  return `<button class="ticket-summary ${esc((visit||legacy).status)}" data-action="ticket" aria-label="${esc(place.name)}的开放、门票与预约：${esc(price)}，${esc(label)}"><span class="ticket-summary-price"><span>门票</span><strong>${esc(price)}</strong></span><span class="ticket-summary-status">${esc(label)}<span aria-hidden="true">›</span></span></button>`;
}
function ticketDetails(place){
  const visit=visitWithPrevious(place),t=ticketFor(place);
  if(visit){
    const sources=place.officialUrl?[{url:place.officialUrl,label:'官网'}]:[];
    for(const source of (visit.suppressPrevious?[]:t?.sources)||[]){
      if(!sources.some(link=>link.url===source.url))sources.push({...source,label:'既有资料 · '+source.label});
    }
    if(!sources.length&&place.sourceUrl)sources.push({url:place.sourceUrl,label:'原收藏来源'});
    return renderAttractionVisit(visit,esc,sources);
  }
  if(!t)return '';
  const sources=t.sources.filter((s,i,a)=>s.url!==t.buy&&a.findIndex(x=>x.url===s.url)===i);
  return `<section class="ticket-info ${esc(t.status)}" tabindex="-1" aria-label="门票与预约"><div class="ticket-info-head"><h3>门票与预约</h3><span>${esc(ticketLabel(t))}</span></div><p class="ticket-detail-price">${esc(ticketPrice(t))}<small>${t.status==='free'?'普通公共区域／常规参拜':'成人参考'}</small></p><p class="ticket-price-note">${esc(t.description)}</p><div class="ticket-action-note">${esc(t.action)}</div><h4>怎么买 / 怎么预约</h4><ol>${t.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><h4>付款方式</h4><p>${esc(t.payment)}</p>${t.note?`<h4>出发前留意</h4><p>${esc(t.note)}</p>`:''}${t.buy?`<a class="ticket-buy-link" href="${esc(t.buy)}" target="_blank" rel="noopener noreferrer">${esc(t.buyLabel)} ↗</a>`:''}${sources.length?`<div class="ticket-source-links">${sources.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join('')}</div>`:''}<p class="ticket-checked">核查 ${esc(t.checkedAt||'2026-11-11')} · ${esc(t.evidence)}<br>未验证的付款与号码限制，以本条说明为准；票价和余位可能变化。</p></section>`;
}
function ticketMapSearch(place){return place.id==='p099'?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('三千院 京都市左京区大原来迎院町540'):place.mapSearchUrl}
function practicalCardNote(place){return place.id==='p099'?'大原三千院正常开放，普通参观现场买票；旧地图条目异常不代表寺院不存在。':(typeof cardSummaries==='undefined'?null:cardSummaries[place.name])||place.note||'暂无实用备注'}
// TICKET_HELPERS_END
// 餐饮预约：没有证据的条目明确标记待核实。
const FOOD_LABELS={reserve:'需预约',recommended:'建议预约',optional:'可预约',walkin:'无需预约／直接到店',queue:'当日领取整理券',check:'预约规则待确认'};
function foodFor(place){
  if(!['吃饭','咖啡'].includes(place.category))return null;
  const old=FOOD_BOOKINGS[place.id];
  const updated=FOOD_DETAILS[place.id];
  const food={status:'check',detail:'营业和订位信息以该分店公告为准。',...old,...updated,...FOOD_MENUS[place.id]};
  if(old?.source&&old.source!==food.source&&old.source!==food.booking){
    food.bookingSource=old.source;
  }
  if(food.branchUnclear)return {...food,status:'check',label:'分店待确认'};
  if(place.id==='p015')return {...food,booking:null,channel:'phone',label:'外带仅电话预订'};
  if(place.id==='p145')return {...food,label:'单人网上预约受限'};
  return food;
}
function applyVerifiedFoodAddress(place){
  const food=FOOD_DETAILS[place.id];
  if(!food?.verifiedAddress)return place;
  const address=food.verifiedAddress;
  const query=encodeURIComponent(place.name+' '+address);
  return {...place,address,addressSourceUrl:food.source,addressCheckedAt:food.revised,
    mapSearchUrl:'https://www.google.com/maps/search/?api=1&query='+query};
}
function foodLabel(food){
  return food.label||(food.booking&&food.status!=='check'?(food.language||'')+'网上预约':FOOD_LABELS[food.status]);
}
function foodSummary(place){
  const food=foodFor(place);
  if(!food)return '';
  const label=foodLabel(food);
  const title=food.menu?'菜单与预约':'餐饮与预约';
  return `<button class="food-summary ${esc(food.status)}" data-action="food" aria-label="${esc(place.name)}的${title}：${esc(label)}"><span>${title}</span><strong>${esc(label)} <span aria-hidden="true">›</span></strong></button>`;
}
function foodDetails(place){
  const food=foodFor(place);
  if(!food)return '';
  const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
  const fields=[
    ['常规营业（日本时间）',food.hours],
    ['人均消费参考',food.budget],['最晚点单／受理',food.last],
    ['休息日与限制',food.closure],['预约与到店补充',food.practical],
    ['特色单品',food.dishes],['付款方式',food.payment],
  ];
  const bookingLink=food.status==='check'?'候选分店预约资料':foodLabel(food)==='单人网上预约受限'?'查看单人限制与预约资料':(food.language||'')+'网上预约入口';
  return `<section class="food-info ${esc(food.status)}" tabindex="-1" aria-label="餐饮与预约">
    <div class="food-info-head"><h3>餐饮与预约</h3><strong>${esc(foodLabel(food))}</strong></div>
    ${food.order?`<p><strong>推荐点单</strong>　${esc(food.order)}</p>`:''}
    ${food.menu?`<p class="food-source">${link(food.menu,food.menuLabel||'菜单／店铺公告')}</p>`:''}
    ${food.booking?`<p class="food-action">${link(food.booking,bookingLink)}</p>`:''}
    <p>${esc(food.detail)}</p>
    ${food.channel==='phone'?'<p>电话预约仅作参考。优先直接到店（如可接待），或选择有网上预约的门店。</p>':''}
    ${!food.hours?'<p><strong>营业时间</strong>　'+(food.branchUnclear?'分店待确认，暂无可用时段。':'暂无营业资料。')+'</p>':''}
    ${fields.filter(([,value])=>value).map(([label,value])=>`<p><strong>${label}</strong>　${esc(value)}</p>`).join('')}
    ${food.hours?'<p>旅期临时调整以门店公告为准。</p>':''}
    ${food.booking?renderBookingHowTo('food',food.language):''}
    ${food.source&&food.source!==food.booking&&food.source!==food.menu?`<p class="food-source">${link(food.source,food.revised?'营业与菜单资料':food.sourceLabel||'资料来源')}</p>`:''}
    ${food.bookingSource?`<p class="food-source">${link(food.bookingSource,'既有预约规则来源')}${food.checked?' · '+esc(food.checked):''}</p>`:''}
    ${food.extraSources?.map(source=>`<p class="food-source">${link(source,'补充来源／营业公告')}</p>`).join('')||''}
    <p class="food-checked">${food.revised?`资料更新 ${esc(food.revised)} · ${esc(food.verified||'参考资料，未逐项复核')}`:food.checked?`预约资料核对 ${esc(food.checked)} · ${esc(food.sourceLabel||'门店资料')}`:'尚未核查门店营业与预约细节。'}</p>
  </section>`;
}
function preferWalkIn(places){
  const walkIn=[],other=[];
  for(const place of places){
    (foodFor(place)?.status==='walkin'?walkIn:other).push(place);
  }
  return walkIn.concat(other);
}
function matchesFoodFilter(place,filter){
  if(filter==='all')return true;
  const food=foodFor(place);
  if(filter==='online')return Boolean(food?.booking)&&food.status!=='check'&&place.id!=='p145';
  return food?.status===filter;
}

// Assign tags to specific saved places, including distinct branches.
const foodGroups={
  '拉面／蘸面':['w261116-yukou-kawaramachi','p149','p131','p150','p135','p019','n338cd19dbcf1','nfe5fab82585e','p137','nae787fac6fb1','p1b-yamato-ramen-jo','p123','nea7428832dfd'],
  '烧肉／牛肉料理':['n11240048d43b','nbac02651e200','p075','n706ed3f485f1','p044','p107','p024','p116','p021','p027','n2a11cc405af4','n4251ba998d32','p023','w261116-tairikitei','w261126-mishimatei','nb0fee4c948da'],
  '居酒屋／烧鸟串烧':['p1b-hyuma-gion','p118','w261116-akiyoshi','p128','p147','n7194a6ead5d0','n8aa7984b1cfd','nf13c2eccf510','w261126-santokurokumi','w261126-torizuki','p076'],
  '酒吧／立饮':['p1b-the-bar-osaka','w261126-santokurokumi','w261126-torizuki','p142','w261116-sumi'],
  '荞麦面／乌冬':['p1b-chitose-bekkan','w261116-suba','n1b06901b66f4','n4414623170ac','n726260c7a585','w261126-yamagen'],
  '寿司':['p032','n2b25b87ab02a','p1b-hiraso-nara','p1b-izasa-todaiji'],
  '咖喱':['p1b-suage-lucua','p025','n834bfa3569db'],
  '甜品／烘焙':['nf218614ce0c5','p129','p016','n0f2e92dd4367','p119','p112','nb54f33e76dd3','p077','p1b-tokichi-takashimaya','p132','p104','n5174b54841de','n584d3d5cd55f','nc7895624d30d','nf0f9a8673f57','w261126-mugesanbo'],
  '釜饭／鳗鱼饭':['p1b-shizuka-koen','p1b-kamameshi-naraya','p136','n83bb44f4795b'],
  '定食／盖饭':['p113','w261116-dshokudo','p165','p117','p021'],
  '小吃／饭团':['p028','p105','p106','p015','p119'],
  '天妇罗':['p130'],
  '豆腐／汤豆腐':['p145'],
  '河豚料理':['n0dffd1f04181'],
  '西式简餐':['n0cea3af777f0'],
  '早餐／轻食':['nd407cad91889','w261116-unzen','n494760da2845','p134','n9a3b0ee4cca0','p140','p111'],
  '茶室':['p141','w261126-mugesanbo'],
  '手冲／咖啡豆':['n5174b54841de','nc0a7e9b37aeb','p144'],
  '菜式待核':['p121','p115','p074','p122','p120']
};
const tagsByPlace=new Map();
for(const [tag,ids] of Object.entries(foodGroups)){
  for(const id of ids){
    if(!tagsByPlace.has(id))tagsByPlace.set(id,[]);
    tagsByPlace.get(id).push(tag);
  }
}
function matchesFoodType(place,type){return type==='all'||Boolean(tagsByPlace.get(place.id)?.includes(type))}
const CATEGORIES=['全部','吃饭','咖啡','景点','散步','购物'];
const $=selector=>document.querySelector(selector);
const esc=value=>String(value??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function readLocal(key,fallback={}){try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{alert('浏览器无法保存本机数据，请使用备份功能保留内容。');return false}}
function normalizeMarks(value){
  const marks={};
  for(const [id,entry] of Object.entries(value || {})){
    const saved=Array.isArray(entry) ? entry : [entry];
    const flags=['want','visited'].filter(flag=>saved.includes(flag));
    if(flags.length)marks[id]=flags;
  }
  return marks;
}
const state={data:null,marks:normalizeMarks(readLocal('kansai-marks')),nearbyCity:'京都',nearbyCategory:'全部',nearbyLimit:12,savedLimit:24,savedScope:'all',position:null,positionCity:null,map:null,mapBounds:null,selectedId:null};

let savedMeals, nearbyMeals;
const isDining = place => ['吃饭','咖啡'].includes(place.category);
function fitsMeal(place, query) {
  return !query?.filter || (isDining(place) && Boolean(query.time) && mealStatus(place.id,query.date,query.time).open);
}
function mealLine(place, query) {
  if (!isDining(place)) return '';
  const {date,time} = query || japanClock();
  const result = mealStatus(place.id,date,time);
  const food = foodFor(place);
  let hint = result.text;
  if (result.text === '时段待核' && food.hours) hint += ' · ' + food.hours;
  if (result.open && food.status === 'queue') hint += ' · 须持当日整理券';
  if (result.open && /不定休|日历/.test(food.closure || '')) hint += ' · 留意临休';
  return '<p class="meal-line' + (result.open?' in-service':'') + '">' + esc(hint) + '</p>';
}
function setupSelect(select,values,allLabel){select.innerHTML=[allLabel,...values].map((v,i)=>`<option value="${i?esc(v):'all'}">${esc(v)}</option>`).join('')}
function updateNearbyFoodTypes(){
  const select=$('#nearbyFoodType');
  const tags=new Set(state.data.browsePlaces.filter(p=>p.category===state.nearbyCategory).flatMap(p=>tagsByPlace.get(p.id)||[]));
  setupSelect(select,Object.keys(foodGroups).filter(tag=>tags.has(tag)),'全部餐饮类型');
  $('#nearbyMeal').hidden=$('#nearbyFoodField').hidden=!['吃饭','咖啡'].includes(state.nearbyCategory);
}
function setNearbyCategory(category){
  state.nearbyCategory=category;
  state.nearbyLimit=12;
  updateNearbyFoodTypes();
  for(const button of $('#nearbyCategories').querySelectorAll('button')){
    const active=button.dataset.category===category;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  }
  $('#nearbyMapToggle').hidden=$('#nearbyMeal').hidden;
  showNearbyMap($('#nearbyMeal').hidden);
}
function showNearbyMap(open){
  $('#nearbyMapPane').hidden=!open;
  $('#nearbyMapToggle').setAttribute('aria-expanded',String(open));
  $('#nearbyMapToggle').textContent=open?'收起地图':'展开地图';
  if(!open){
    $('#viewportFilter').checked=false;
    return;
  }
  state.map?.resize();
  loadNearbyMap();
}
function resetNearbyArea(city){
  state.nearbyCity=city;
  state.nearbyLimit=12;
  state.selectedId=null;
  state.mapBounds=null;
  $('#nearbyCity').value=city;
  $('#areaQuery').value='';
  $('#radius').value='0';
  $('#viewportFilter').checked=false;
}
function centerOnPosition(){
  if(!$('#nearbyMapPane').hidden && state.position && referencePosition()===state.position){
    state.map?.locate(state.position);
  }
}
function setup(){
  const cities=[...new Set(state.data.browsePlaces.map(p=>p.city))];
  setupSelect($('#savedFoodType'),Object.keys(foodGroups),'全部餐饮类型');
  updateNearbyFoodTypes();
  setupSelect($('#nearbyCity'),cities,'全部城市');$('#nearbyCity').value='京都';
  setupSelect($('#savedCity'),cities,'全部城市');setupSelect($('#savedCategory'),CATEGORIES.slice(1),'全部分类');
  $('#nearbyCategories').innerHTML=CATEGORIES.map(c=>`<button class="chip ${c==='全部'?'active':''}" aria-pressed="${c==='全部'}" data-category="${c}">${c}</button>`).join('');
  $('#mapLegend').innerHTML=CATEGORIES.slice(1).map(c=>`<span><i style="--point-color:${mapCategory(c).color}">${mapCategory(c).symbol}</i>${c}</span>`).join('');
  const candidates=state.data.browsePlaces.filter(place=>!place.googleListRecord&&!place.localSavedRecord).length;
  const audit=document.createElement('details');audit.className='privacy-card';const summary=document.createElement('summary');summary.textContent='收藏资料说明';const counts=document.createElement('p');counts.textContent=`本站收录的地点中，有 ${candidates} 处未匹配到历史 Google 地图清单或后续保存记录。此处只说明收藏来源。`;const coverage=document.createElement('p');coverage.textContent=state.data.coverageNote;audit.append(summary,counts,coverage);$('#sourceArchive').append(audit);
  $('#coordinateCoverage').textContent=`${state.data.coordinateCount}/${state.data.count} 条已匹配公开参考坐标。其余保留在收藏中；直线距离不等于步行距离。`;
  const stops=$('#railStops');
  for(const place of state.data.places){
    const option=document.createElement('option');
    option.value=place.name+' · '+place.city;
    option.dataset.query=new URL(ticketMapSearch(place)).searchParams.get('query') || place.name+' '+place.city+' 日本';
    stops.append(option);
  }
  nearbyMeals=setupMealPicker($('#nearbyMeal'),()=>{state.nearbyLimit=12;renderNearby(true)},'all');
  savedMeals=setupMealPicker($('#savedMeal'),()=>{state.savedLimit=24;renderSaved()},'now');
  function refreshClock(){
    if(document.hidden)return;
    const meals=$('#savedView').classList.contains('active')?savedMeals:$('#nearbyView').classList.contains('active')?nearbyMeals:null;
    if(!meals)return;
    meals.refresh();
    if(meals===savedMeals)renderSaved();else renderNearby();
  }
  setInterval(refreshClock,60000);
  document.addEventListener('visibilitychange',refreshClock);
  bind();renderNearby();renderSaved();renderJourney();loadNearbyMap();
}
function bind(){
  $('#nearbyCity').addEventListener('change',event=>{cancelGps();resetNearbyArea(event.target.value);renderNearby(true);centerOnPosition()});
  $('#areaQuery').addEventListener('input',()=>{cancelGps();state.selectedId=null;$('#viewportFilter').checked=false;const anchor=selectedAnchor();if(anchor){if(!Number($('#radius').value))$('#radius').value='2';state.nearbyCity=anchor.city;$('#nearbyCity').value=anchor.city}state.nearbyLimit=12;renderNearby(true)});
  $('#nearbyCategories').addEventListener('click',event=>{
    const button=event.target.closest('button[data-category]');
    if(!button)return;
    setNearbyCategory(button.dataset.category);
    renderNearby(true);
    centerOnPosition();
  });
  $('#nearbyMapToggle').addEventListener('click',()=>{
    showNearbyMap($('#nearbyMapPane').hidden);
    renderNearby(true);
    centerOnPosition();
  });
  $('#itinerarySection').addEventListener('click',event=>{
    const button=event.target.closest('[data-nearby-meal]');
    if(!button)return;
    resetNearbyArea(button.dataset.nearbyMeal);
    setNearbyCategory('吃饭');
    if(button.dataset.mealAnchor){
      $('#areaQuery').value=button.dataset.mealAnchor;
      $('#radius').value='2';
    }
    $('#nearbyTripReturn').hidden=false;
    const date=button.dataset.mealDate;
    nearbyMeals.select(date,japanClock().date===date?'now':date.endsWith('-10')?'18:00':'11:00');
    showView('nearbyView');
  });
  $('#nearbyTripReturn').addEventListener('click',()=>{
    $('#nearbyTripReturn').hidden=true;
    showView('tripView');
    const dashboard=$('#tripDashboard');
    dashboard.scrollIntoView({block:'start'});
    dashboard.querySelector('h3').focus({preventScroll:true});
  });
  $('#nearbyFoodType').addEventListener('change',()=>{state.nearbyLimit=12;renderNearby(true)});
  $('#radius').addEventListener('change',()=>{state.nearbyLimit=12;renderNearby(true)});
  $('#viewportFilter').addEventListener('change',()=>{state.nearbyLimit=12;renderNearby()});
  $('#nearbyMore').addEventListener('click',()=>{state.nearbyLimit+=12;renderNearby()});
  for(const id of ['savedSearch','savedCity','savedCategory','savedState','savedPlan','savedFoodBooking','savedFoodType'])$('#'+id).addEventListener(id==='savedSearch'?'input':'change',()=>{
    if(id==='savedCategory' && !['all','咖啡','吃饭'].includes($('#savedCategory').value) && state.savedScope==='meal')state.savedScope='all';
    if(id==='savedPlan' && $('#savedPlan').value!=='all' && state.savedScope==='meal')state.savedScope='all';
    state.savedLimit=24;renderSaved();
  });
  $('#savedScopes').addEventListener('click',event=>{
    const button=event.target.closest('[data-scope]');
    if(!button)return;
    if(button.dataset.scope==='meal'){
      if(!['all','吃饭','咖啡'].includes($('#savedCategory').value))$('#savedCategory').value='all';
      $('#savedPlan').value='all';
    }
    state.savedScope=button.dataset.scope;
    state.savedLimit=24;
    renderSaved();
  });
  $('#filterToggle').addEventListener('click',()=>{
    const panel=$('#savedFilters');
    panel.hidden=!panel.hidden;
    $('#filterToggle').setAttribute('aria-expanded',String(!panel.hidden));
  });
  $('#clearFilters').addEventListener('click',()=>{
    $('#savedSearch').value='';
    savedMeals.reset();
    for(const select of $('#savedFilters').querySelectorAll('select'))select.value='all';
    state.savedScope='all';
    state.savedLimit=24;
    renderSaved();
    $('#savedSearch').focus();
  });
  $('#savedMore').addEventListener('click',()=>{state.savedLimit+=24;renderSaved()});
  $('#locateBtn').addEventListener('click',locate);$('#loadMapBtn').addEventListener('click',startMap);
  $('#backupBtn').addEventListener('click',showBackup);
  $('#detailDialog').addEventListener('click',event=>{if(event.target===$('#detailDialog'))$('#detailDialog').close()});
  document.addEventListener('click',handleCardAction);
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();window.installPrompt=event;$('#installBtn').hidden=false});
  $('#installBtn').addEventListener('click',async()=>{if(window.installPrompt){await window.installPrompt.prompt();window.installPrompt=null;$('#installBtn').hidden=true}});
}
function showView(id){document.querySelectorAll('.view').forEach(view=>view.classList.toggle('active',view.id===id));document.querySelectorAll('.bottom-nav button').forEach(btn=>{const active=btn.dataset.view===id;btn.classList.toggle('active',active);if(active)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current')});scrollTo({top:0,behavior:'instant'});if(id==='savedView'&&savedMeals){savedMeals.refresh();renderSaved()}if(id==='nearbyView'&&nearbyMeals){expireFix();nearbyMeals.refresh();renderNearby()}if(id==='nearbyView'){loadNearbyMap();requestAnimationFrame(()=>state.map?.resize())}}
function nearbyBase(){
  const query=$('#areaQuery').value.trim().toLowerCase();
  const anchor=selectedAnchor();
  const mealQuery=$('#nearbyMeal').hidden?null:nearbyMeals.read();
  return orderedPlaces(state.data.browsePlaces.filter(place=>fitsMeal(place,mealQuery)&&matchesFoodType(place,$('#nearbyFoodType').value)&&(anchor?place.city===anchor.city:state.nearbyCity==='all'||place.city===state.nearbyCity)&&(state.nearbyCategory==='全部'||place.category===state.nearbyCategory)&&(!query||(anchor?hasCoordinate(place)&&(!Number($('#radius').value)||distanceKm(anchor.coordinate,place.coordinate)<=Number($('#radius').value)):`${place.name} ${place.japaneseName} ${place.region} ${attractionVisit(place)?.aliases||''}`.toLowerCase().includes(query)))),referencePosition());
}
function selectedAnchor(){const query=$('#areaQuery').value.trim().toLowerCase();return state.data.anchors?.find(anchor=>anchor.aliases.some(alias=>alias.toLowerCase()===query))}
function referencePosition(){
  const anchor=selectedAnchor();
  if(anchor)return anchor.coordinate;
  return state.nearbyCity==='all'||state.nearbyCity===state.positionCity ? state.position : null;
}
function filteredNearby(base=nearbyBase()){
  const radius=Number($('#radius').value),bounds=$('#viewportFilter').checked?state.mapBounds:null;
  return base.filter(place=>{
    if(radius&&referencePosition()&&(!hasCoordinate(place)||distanceKm(referencePosition(),place.coordinate)>radius))return false;
    if(bounds&&(!hasCoordinate(place)||!withinBounds(place.coordinate,bounds)))return false;
    return true;
  });
}
function renderNearby(fit=false){
  const mealQuery=$('#nearbyMeal').hidden?null:nearbyMeals.read();
  const base=nearbyBase();
  const point=referencePosition();
  $('#radius').disabled=!point;
  if(!point)$('#radius').value='0';
  const anchor=selectedAnchor();
  if(!state.position||point!==state.position)state.map?.clearLocation?.();
  $('#locationStatus').textContent=anchor?'按'+anchor.name+'计算直线距离，非手机位置。':
    point?gpsLabel():gpsNotice||'手动浏览 · 可输入京都站、近铁奈良站、梅田或临空城站。';
  const nearby=filteredNearby(base);
  const items=mealQuery?preferWalkIn(nearby):nearby;let shown=items.slice(0,state.nearbyLimit);
  const selected=items.find(p=>p.id===state.selectedId);if(selected&&!shown.includes(selected))shown=[selected,...shown.slice(0,-1)];
  $('#nearbyCount').textContent=`${selectedAnchor()?selectedAnchor().name+(Number($('#radius').value)?'直线 '+Number($('#radius').value)+' 公里内：':'全部参考点：'):point?(mealQuery?'同类按距离 · ':'按距你的位置排序 · '):'正在浏览'+(state.nearbyCity==='all'?'关西':state.nearbyCity)+' · '}${items.length} 个地点${mealQuery?' · 直接到店优先':''}`;
  $('#nearbyList').innerHTML=shown.length?shown.map(place=>placeCard(place,mealQuery)).join(''):'<div class="privacy-card">当前范围没有匹配地点。可扩大范围或手动选择城市；无坐标的地点仍在全部收藏中。</div>';
  $('#nearbyMore').hidden=shown.length>=items.length;
  const area=$('#areaQuery').value.trim()||(state.nearbyCity==='all'?'关西':state.nearbyCity);
  $('#areaMapLink').href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(area+' 日本')}`;
  // Use the full city/category selection for map points; viewport filtering affects cards only.
  const radius=Number($('#radius').value);
  const mapped=base.filter(p=>hasCoordinate(p)&&(!radius||!point||distanceKm(point,p.coordinate)<=radius));
  const unlocated=base.filter(p=>!hasCoordinate(p)).length;
  $('#mapHint').textContent=mapped.length?`${mapped.length} 个地点可在地图查看${unlocated?' · '+unlocated+' 个位置待核':''}，点数字放大`:'这组收藏的位置仍待核对，请在下方查看';
  state.map?.update(mapped,{fit:fit&&!$('#nearbyMapPane').hidden,selectedId:state.selectedId});
}
function matchesScope(place,scope){
  if(scope==='meal')return isDining(place);
  if(scope==='visit')return ['景点','散步'].includes(place.category);
  if(scope==='advance'){
    const visit=attractionVisit(place);
    return visit?(visit.advance||['reserve','recommended'].includes(visit.status)):['reserve','blocked'].includes(ticketFor(place)?.status);
  }
  if(scope==='want')return state.marks[place.id]?.includes('want');
  return true;
}
function filteredSaved(){
  const query=$('#savedSearch').value.trim().toLowerCase(),city=$('#savedCity').value,cat=$('#savedCategory').value,mark=$('#savedState').value,foodStatus=$('#savedFoodBooking').value;
  return state.data.browsePlaces.filter(place=>matchesScope(place,state.savedScope)&&matchesScope(place,$('#savedPlan').value)&&matchesFoodFilter(place,foodStatus)&&matchesFoodType(place,$('#savedFoodType').value)&&(city==='all'||place.city===city)&&(cat==='all'||place.category===cat)&&(!query||`${place.city} ${place.name} ${place.googleListRecord?.name||''} ${place.japaneseName} ${place.region} ${place.note} ${place.sourceLabel} ${(tagsByPlace.get(place.id)||[]).join(' ')} ${attractionVisit(place)?.aliases||''}`.toLowerCase().includes(query))&&(mark==='all'||(mark==='visited')===Boolean(state.marks[place.id]?.includes('visited'))));
}
function renderSaved(){
  const mealMode=state.savedScope==='meal';
  const foodFilters=mealMode || ['吃饭','咖啡'].includes($('#savedCategory').value);
  $('#savedMeal').hidden=!foodFilters;
  for(const id of ['savedFoodType','savedFoodBooking']){
    const select=$('#'+id);
    select.closest('label').hidden=!foodFilters;
    if(!foodFilters)select.value='all';
  }
  const mealQuery=foodFilters?savedMeals.read():null;
  const selected=[...$('#savedFilters').querySelectorAll('select')].filter(select=>select.value!=='all');
  $('#filterToggle').textContent=selected.length?'筛选 · '+selected.length:'筛选';
  $('#filterToggle').title=selected.map(select=>select.selectedOptions[0].textContent).join(' · ');
  $('#clearFilters').hidden=!selected.length&&!$('#savedSearch').value&&state.savedScope==='all';
  for(const button of $('#savedScopes').querySelectorAll('button')){
    button.setAttribute('aria-pressed',String(button.dataset.scope===state.savedScope));
  }
  const empty=state.savedScope==='want'&&selected.length===0&&!$('#savedSearch').value?'还没有特别想去的地点，点地点卡上的 ★ 即可加入。':'没有找到符合条件的地点。可以换个关键词，或清除筛选。';
  const candidates=filteredSaved();
  const available=candidates.filter(place=>fitsMeal(place,mealQuery));
  const items=foodFilters?preferWalkIn(available):available;
  const shown=items.slice(0,state.savedLimit);
  const unknown=mealQuery?.filter && mealQuery.time
    ? candidates.filter(place=>isDining(place) && !hasMealHours(place.id,mealQuery.date)) : [];
  const panel=$('#unknownHours');
  panel.hidden=!unknown.length;
  if(panel.hidden)panel.open=false;
  panel.querySelector('summary').textContent='另有 '+unknown.length+' 家营业时间待核';
  panel.querySelector('.card-list').innerHTML=unknown.map(place=>placeCard(place,mealQuery)).join('');
  $('#savedCount').textContent=(mealQuery?.filter ? '按常规时段可去 '+items.length+' 家' : '找到 '+items.length+' 个地点')+(foodFilters?' · 直接到店优先':'');
  $('#savedList').innerHTML=shown.length ? shown.map(place=>placeCard(place,mealQuery)).join('') :
    unknown.length ? '' : '<div class="privacy-card">'+empty+'</div>';
  $('#savedMore').hidden=shown.length>=items.length;
}
function distanceLabel(place){
  if(!hasCoordinate(place))return place.addressCheckedAt?'地址已核对 · 按地图导航':place.needsConfirmation?'原收藏地点需核对':'按名称在地图定位';
  const point=referencePosition();if(!point)return '有公开参考坐标';
  const distance=distanceKm(point,place.coordinate);
  return distance<1?`直线约 ${Math.round(distance*1000/50)*50} 米`:`直线约 ${distance.toFixed(1)} 公里`;
}
const cardSummaries={"WIFE & HUSBAND":"店内咖啡与野餐分开预约；详情可查看最新规则与入口。","太阳之塔":"塔内按官方预约规则参观，票务见卡片。","出町桝形商店街":"评论者建议与下鸭神社、河合神社及京都御苑连走。","河合神社":"作者喜欢鸭川附近的神社，另一篇评论者推荐与下鸭神社连走。","吉象カレー":"原帖提及京都站附近的咖喱店，地址匹配记录可在详情查看。","建仁寺":"作者实际游览并推荐，可与永观堂按兴趣二选一。","京都 いとおかし":"早餐可查看官方订座和可选套餐。","京の焼肉処 弘 京都駅前店":"京都站前分店支持网上选座，菜单重点看牛舌和和牛五花。","日之出乌冬面":"作者提及哲学之道附近的乌冬店；实体和营业状态待核。","三年坂":"清水寺至八坂神社间的街区路线。","焼肉 肉どうし 京都西院店":"西院店官网可查晚餐时段和菜单。","下鸭神社":"作者推荐从糺之森慢走入神社；另一篇评论者建议与河合神社连走。","COYOTE the ordinary shop":"京都站附近的咖啡店，点单和营业时段见详情。","Kurasu Kyoto Stand":"京都站附近可外带咖啡，营业时段见详情。","すしてつ 先斗町店":"先斗町店有官方菜单，候位按当天店面指示。","やきとり大吉 三条店":"原帖列出三条店，地址匹配记录可在详情查看。","中村藤吉本店":"宇治本店：作者记录等待约四小时，觉得甜品偏甜；不同于平等院店。","Saizeriya":"和歌山市的条目，具体分店与地址待确认。","Prince Smart Inn 大阪淀屋桥":"历史清单已有褒贬备注。","贵志站":"猫猫电车路线地点；此前地图提示无法添加。"};
function placeCard(place,mealQuery){const flags=state.marks[place.id] || [];return `<article class="place-card ${state.selectedId===place.id?'is-selected':''}" data-id="${place.id}"><div class="place-top"><div><h3><button class="place-title" data-action="detail">${esc(place.name)}</button></h3><div class="place-sub">${esc([place.city, place.region===place.city?'':place.region, place.category,...(tagsByPlace.get(place.id)||[])].filter(Boolean).join(' · '))}</div></div></div>${mealLine(place,mealQuery)}${ticketSummary(place)}${foodSummary(place)}<div class="distance">${distanceLabel(place)}</div><div class="card-actions">${state.map&&hasCoordinate(place)?'<button class="detail-btn" data-action="focus">地图定位</button>':''}<a class="map-btn" href="${esc(ticketMapSearch(place))}">Google 地图 ↗</a><div class="state-buttons"><button class="state-btn ${flags.includes('want')?'active':''}" data-action="mark" data-mark="want" aria-label="特别想去" aria-pressed="${flags.includes('want')}">★</button><button class="state-btn ${flags.includes('visited')?'active':''}" data-action="mark" data-mark="visited" aria-label="去过" aria-pressed="${flags.includes('visited')}">✓</button></div></div></article>`}
function handleCardAction(event){
  const button=event.target.closest('[data-action]');if(!button)return;
  const place=state.data.places.find(p=>p.id===button.closest('[data-id]')?.dataset.id);if(!place)return;
  const action=button.dataset.action;
  if(action==='detail'){state.selectedId=place.id;renderNearby();showDetail(place)}
  if(action==='ticket'){showDetail(place,true)}
  if(action==='food'){showDetail(place,false,true)}
  if(action==='focus'){
    state.nearbyCity=place.city;$('#nearbyCity').value=place.city;$('#areaQuery').value='';$('#radius').value='0';$('#viewportFilter').checked=false;
    setNearbyCategory('全部');
    showView('nearbyView');state.selectedId=place.id;renderNearby();state.map.focus(place);$('#tripMap').scrollIntoView({block:'center',behavior:'smooth'});
  }
  if(action==='mark'){
    const next=button.dataset.mark;
    const marks=normalizeMarks(readLocal('kansai-marks'));
    const flags=new Set(marks[place.id]);
    if(flags.has(next))flags.delete(next);else flags.add(next);
    if(flags.size)marks[place.id]=[...flags];else delete marks[place.id];
    if(!writeLocal('kansai-marks',marks))return;
    state.marks=marks;
    renderNearby();
    renderSaved();
  }
}
function selectPlace(id){
  state.selectedId=id;
  const index=filteredNearby().findIndex(p=>p.id===id);
  if(index<0){const place=state.data.places.find(p=>p.id===id);if(place)showDetail(place);return}
  renderNearby();
  $(`#nearbyList [data-id="${id}"]`)?.scrollIntoView({block:'center',behavior:'smooth'});
}
function showDetail(place,focusTickets=false,focusFood=false){
  const coordinate=place.coordinate;
  const link=(url,label)=>url?`<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`:'';
  $('#detailContent').innerHTML=`<div class="detail-inner"><button id="closeDetailTop" class="detail-close-top" aria-label="关闭详情">×</button><div class="eyebrow">${esc(place.city)} · ${esc(place.category)}</div><h2>${esc(place.name)}</h2><div class="place-sub">${esc(place.japaneseName||'日文名称待核')}</div><button id="detailTransit" class="route-action">查乘车路线 <span aria-hidden="true">→</span></button>${ticketDetails(place)}${foodDetails(place)}<dl><dt>区域</dt><dd>${esc(place.region)}</dd><dt>地址</dt><dd>${esc(place.id==='p099'?'京都市左京区大原来迎院町540（寺院官网地址）':place.address||'尚未核对完整地址，请在 Google Maps 确认')}${place.addressSourceUrl?`<br>${link(place.addressSourceUrl,'地址来源')} · ${esc(place.addressCheckedAt||'日期未记录')}`:''}</dd><dt>地点提示</dt><dd>${esc(practicalCardNote(place))}</dd>${practicalCardNote(place)===place.note?'':`<dt>收藏备注</dt><dd>${esc(place.id==='p099'?'三千院真实存在且正常开放；旧Google条目“院”的异常仍保留为历史关联问题，不能据此判断寺院关闭。':place.note||'暂无')}</dd>`}</dl><details class="trip-extra"><summary>来源和坐标核对记录</summary><dl><dt>收藏来源</dt><dd>${esc(place.sourceLabel)}；笔记经验不代表实时营业、价格或排队。${link(place.sourceUrl,'原笔记')}</dd><dt>记录状态</dt><dd>${esc(place.id==='p099'?'旧Google条目“院”的关联仍待确认；三千院寺院及票务已按官网另行核实。':place.evidence)}</dd><dt>坐标</dt><dd>${esc(place.coordinateStatus)}${coordinate?`<br>${coordinate.lat}, ${coordinate.lng}<br>${link(coordinate.sourceUrl,'公开资料来源')} · ${esc(coordinate.checkedAt||'日期未记录')} 匹配`:''}</dd></dl></details><div class="detail-actions">${place.officialUrl?link(place.officialUrl,'查看官网'):''}<a href="${esc(place.mapDirectionsUrl||ticketMapSearch(place))}">${coordinate?'Google 步行路线':'Google 搜索确认'}</a><button id="closeDetail">关闭</button></div></div>`;
  const bookingShortcut=$('#detailContent [data-visit-booking]');
  if(bookingShortcut)bookingShortcut.onclick=()=>{
    $('#detailDialog').close();
    showView('tripView');
    showTripPane($('#bookingSection'));
    $('#bookingSection').closest('.trip-folder').open=true;
    $('#bookingSection').scrollIntoView();
  };
  if(focusFood) requestAnimationFrame(()=>document.querySelector('.food-info')?.focus());
  $('#detailTransit').onclick=()=>{
    const destination=new URL(ticketMapSearch(place)).searchParams.get('query')||place.name+' '+place.city+' 日本';
    const from=$('#routeOrigin'),to=$('#routeDestination');
    if(!from||!to){window.open('https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',destination,travelmode:'transit'}),'_blank','noopener');return}
    to.value=destination;
    to.dispatchEvent(new Event('input',{bubbles:true}));
    $('#detailDialog').close();
    showView('transitView');
  };
  $('#detailDialog').showModal();$('#detailDialog').scrollTop=0;$('#closeDetail').onclick=()=>$('#detailDialog').close();$('#closeDetailTop').onclick=()=>$('#detailDialog').close();if(focusTickets)$('#detailContent .ticket-info')?.scrollIntoView({block:'start'});
}
function mapFailure(message){$('#mapFallback').hidden=false;$('#mapStatus').textContent=message;$('#loadMapBtn').hidden=false;$('#loadMapBtn').disabled=false;$('#loadMapBtn').textContent='重试地图';state.map?.dispose();state.map=null;$('#viewportFilter').checked=false;$('#viewportFilter').disabled=true;renderNearby();renderSaved()}
let mapAttempted=false;
function loadNearbyMap(){
  if(state.data&&!mapAttempted&&$('#nearbyView').classList.contains('active')&&!$('#nearbyMapPane').hidden)startMap();
}
async function startMap(){
  mapAttempted=true;
  const button=$('#loadMapBtn');button.disabled=true;$('#mapFallback').hidden=false;$('#mapStatus').textContent='正在打开地图…';
  try{
    state.map=await createFreeMap($('#tripMap'),{onSelect:selectPlace,onBounds:bounds=>{state.mapBounds=bounds;if($('#viewportFilter').checked)renderNearby()}});
    $('#mapFallback').hidden=true;$('#viewportFilter').disabled=false;renderNearby(true);renderSaved();centerOnPosition();
  }catch{mapFailure('地图暂时没能载入，可以重试；收藏列表和 Google 导航仍可使用。')}
}
let gpsSerial=0,gpsTimer,gpsExpiry,gpsNotice='',gpsRadius='0';
function cancelGps(){
  ++gpsSerial;clearTimeout(gpsTimer);gpsNotice='';gpsRadius='0';
}
function gpsLabel(){
  const p=state.position;
  const time=new Date(p.at).toTimeString().slice(0,8);
  const acc=Number.isFinite(p.accuracy)?'精度约 '+Math.ceil(p.accuracy)+' 米':'精度未知';
  return '已定位 · '+(state.positionCity||'远离收录地点')+' · '+time+'（手机时间） · '+acc+(p.accuracy>200?'，误差较大，请到室外重试。':'。移动后请重新定位，5 分钟后失效。');
}
function dropFix(message){
  gpsNotice=message;
  clearTimeout(gpsExpiry);
  state.position=null;
  state.positionCity=null;
  state.map?.clearLocation?.();
  renderNearby();renderSaved();
  if(selectedAnchor())$('#locationStatus').textContent=message+' 仍按'+selectedAnchor().name+'计算距离。';
}
function expireFix(){
  if(state.position&&Date.now()-state.position.at>=300000)dropFix('位置已超过 5 分钟，请重新定位。');
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)expireFix()});
window.addEventListener('pageshow',expireFix);
function locate(){
  if(!$('#radius').disabled)gpsRadius=$('#radius').value;
  const ticket=++gpsSerial;
  clearTimeout(gpsTimer);
  const button=$('#locateBtn');
  button.textContent='↻ 定位';
  dropFix('正在读取当前位置…');
  function finish(){
    if(ticket!==gpsSerial)return false;
    gpsSerial++;clearTimeout(gpsTimer);return true;
  }
  function fail(error){
    if(!finish())return;
    dropFix(error?.code===1?'定位被拒绝。请检查手机定位、浏览器和本站权限，或手动选车站。':error?.code===3?'定位超时。请到窗边或室外重试，或手动选车站。':'无法获取位置。请开启系统定位或手动选车站。');
  }
  gpsTimer=setTimeout(()=>fail({code:3}),20000);
  try{
    if(!navigator.geolocation){fail();return}
    navigator.geolocation.getCurrentPosition(pos=>{
      const c=pos.coords;
      const at=Math.min(Date.now(),pos.timestamp||Date.now());
      const point={lat:c.latitude,lng:c.longitude,accuracy:c.accuracy,at};
      if(!hasCoordinate({coordinate:point})||Date.now()-at>30000){fail({code:3});return}
      if(!finish())return;
      gpsNotice='';state.position=point;
      const closest=orderedPlaces(state.data.browsePlaces.filter(hasCoordinate),point)[0];
      state.positionCity=closest&&distanceKm(point,closest.coordinate)<80?closest.city:null;
      resetNearbyArea(state.positionCity||'all');
      $('#radius').value=gpsRadius;
      gpsExpiry=setTimeout(expireFix,300001-(Date.now()-at));
      renderNearby();renderSaved();centerOnPosition();
    },fail,{enableHighAccuracy:true,timeout:15000,maximumAge:0});
  }catch(e){fail(e)}
}
function restoreTrip(){renderJourney()}
function setupTrip(){
  const getPlace=id=>state.data?.places.find(place=>place.id===id);
  const onGuide=(booking,reference)=>openSuntoryGuide(booking,getPlace(booking.placeId),state.data?.places,{reference});
  setupJourney({
    getPlace,
    onBackup:showBackup,
    onGuide,
    onRoute:address=>{
      $('#routeDestination').value=address;
      $('#routeOrigin').value='';
      $('#routeDestination').dispatchEvent(new Event('input',{bubbles:true}));
      showView('transitView');
      $('#routeDestination').focus();
    }
  });
  document.addEventListener('click',event=>{
    if(!event.target.closest('[data-open-suntory]'))return;
    const {item,saved}=getTripSuntoryBooking();
    onGuide(item,!saved);
  });
}
function showBackup(){
  $('#detailContent').innerHTML='<div class="detail-inner backup-sheet"><div class="eyebrow">本机数据</div><h2>备份与恢复</h2><p class="intro">导出地点标记、机酒预约、准备事项、穿衣勾选、旅行账本和现金设置。恢复会替换对应的本机记录。旧备份缺少穿衣勾选、支出或现金设置时，会保留本机对应资料。</p><button id="exportBackup" class="primary-btn">导出 JSON 备份</button><button id="importBackup">从备份恢复</button><button id="closeBackup">取消</button></div>';
  $('#detailDialog').showModal();$('#closeBackup').onclick=()=>$('#detailDialog').close();$('#importBackup').onclick=()=>$('#restoreInput').click();$('#exportBackup').onclick=exportBackup;
}
function exportBackup(){const payload={schema:3,exportedAt:new Date().toISOString(),marks:state.marks,trip:readLocal('kansai-trip-card'),journey:getJourneyData()};const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));const anchor=document.createElement('a');anchor.href=url;anchor.download='kansai-pocket-backup.json';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function restoreBackup(event){
  const file=event.target.files[0];if(!file)return;if(file.size>1000000){alert('备份文件过大，请选择此应用导出的 JSON。');return}
  const reader=new FileReader();reader.onload=()=>{try{
    const payload=JSON.parse(reader.result);if(![1,2,3].includes(payload.schema)||!payload.marks||typeof payload.marks!=='object'||Array.isArray(payload.marks))throw Error('schema');
    if(!state.data){alert('请等地点清单加载后再恢复备份。');return}
    const incoming=normalizeMarks(payload.marks);
    const marks={};for(const place of state.data.places)if(incoming[place.id])marks[place.id]=incoming[place.id];
    const trip={};for(const key of ['flights','hotels','bookings','prep'])if(typeof payload.trip?.[key]==='string')trip[key]=payload.trip[key].slice(0,10000);
    if(payload.schema>=2&&(!payload.journey||typeof payload.journey!=='object'))throw Error('journey');
    const journey=sanitizeJourneyData(payload.journey);
    const localJourney=getJourneyData();
    if(!Object.hasOwn(payload.journey||{},'cashWallet'))journey.cashWallet=localJourney.cashWallet;
    if(!Array.isArray(payload.journey?.expenses))journey.expenses=localJourney.expenses;
    if(!payload.journey?.clothing||typeof payload.journey.clothing!=='object'||Array.isArray(payload.journey.clothing))journey.clothing=localJourney.clothing;
    if(!writeLocal('kansai-marks',marks)||!writeLocal('kansai-trip-card',trip)||!writeLocal('kansai-journey-v2',journey))return;
    state.marks=marks;restoreTrip();renderNearby();renderSaved();$('#detailDialog').close();
  }catch{alert('无法读取这个备份文件')}};reader.readAsText(file);event.target.value='';
}
document.querySelectorAll('.bottom-nav button').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.view)));
$('#restoreInput').addEventListener('change',restoreBackup);
setupTrip();
const rinkuPlaces=[{"id":"rinku-premium-outlets","name":"Rinku Premium Outlets","japaneseName":"りんくうプレミアム・アウトレット","city":"大阪","region":"临空城","category":"购物","address":"大阪府泉佐野市りんくう往来南3-28","officialUrl":"https://www.premiumoutlets.co.jp/rinku/information/info216.html","mapSearchUrl":"https://www.google.com/maps/search/?api=1&query=%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0%E3%83%BB%E3%82%A2%E3%82%A6%E3%83%88%E3%83%AC%E3%83%83%E3%83%88%20%E5%A4%A7%E9%98%AA%E5%BA%9C%E6%B3%89%E4%BD%90%E9%87%8E%E5%B8%82%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E5%BE%80%E6%9D%A5%E5%8D%973-28","note":"运动品牌、户外装备、服饰、鞋履。","sourceLabel":"临空城购物","sourceUrl":"https://www.navitime.co.jp/poi?spot=02301-1900671","coordinate":{"lat":34.406717,"lng":135.295406,"sourceUrl":"https://www.navitime.co.jp/poi?spot=02301-1900671","precision":"设施参考点"},"coordinateStatus":"设施参考点，入口以现场为准。"},{"id":"rinku-mega-trial","name":"MEGA CENTER TRIAL 临空城店","japaneseName":"メガセンタートライアル りんくうタウン店","city":"大阪","region":"临空城","category":"购物","address":"大阪府泉佐野市りんくう往来北1-10","officialUrl":"https://www.trial-net.co.jp/shops/319/","mapSearchUrl":"https://www.google.com/maps/search/?api=1&query=%E3%83%A1%E3%82%AC%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%88%E3%83%A9%E3%82%A4%E3%82%A2%E3%83%AB%20%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E3%82%BF%E3%82%A6%E3%83%B3%E5%BA%97%20%E5%A4%A7%E9%98%AA%E5%BA%9C%E6%B3%89%E4%BD%90%E9%87%8E%E5%B8%82%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E5%BE%80%E6%9D%A5%E5%8C%971-10","note":"食品、伴手礼和日用品。","sourceLabel":"临空城购物","sourceUrl":"https://mapfan.com/spots/SC5AQ%2CFFDD%2CNE","coordinate":{"lat":34.4134967,"lng":135.3006857,"sourceUrl":"https://mapfan.com/spots/SC5AQ%2CFFDD%2CNE","precision":"设施参考点"},"coordinateStatus":"设施参考点，入口以现场为准。"},{"name":"临空城 Seacle 购物中心","japaneseName":"りんくうプレジャータウンシークル","city":"大阪","region":"临空城","category":"购物","id":"rinku-seacle","mapSearchUrl":"https://www.google.com/maps/search/?api=1&query=%E3%82%8A%E3%82%93%E3%81%8F%E3%81%86%E3%83%97%E3%83%AC%E3%82%B8%E3%83%A3%E3%83%BC%E3%82%BF%E3%82%A6%E3%83%B3%E3%82%B7%E3%83%BC%E3%82%AF%E3%83%AB","note":"临空城站旁，按商场名称导航。","sourceLabel":"临空城购物","sourceUrl":"https://mapfan.com/spots/SAY5%2C0EI%2CVVF6T","coordinate":{"lat":34.4093443,"lng":135.2978959,"sourceUrl":"https://mapfan.com/spots/SAY5%2C0EI%2CVVF6T","precision":"设施参考点"},"coordinateStatus":"设施参考点，入口以现场为准。"}];
fetch('places.json?v=gojo1209',{cache:'no-cache'}).then(response=>{if(!response.ok)throw Error('data');return response.json()}).then(data=>{const places=[...data.places.filter(p=>!GOJO_PLACES.some(q=>q.id===p.id)).map(applyVerifiedFoodAddress),...GOJO_PLACES.map(applyVerifiedFoodAddress),...ADDITIONAL_ATTRACTIONS,...ADDITIONAL_FOOD_PLACES,...rinkuPlaces];const shrine=places.find(p=>p.city==="奈良"&&p.name==="冰室神社");if(shrine&&!shrine.coordinate){shrine.coordinate={lat:34.684517,lng:135.837878,sourceUrl:"https://geoshape.ex.nii.ac.jp/nrct-poi/resource/30/300000265600.html"};shrine.coordinateStatus="神社参考点"}const browsePlaces=places.filter(place=>place.category!=='住宿');data.anchors=[...(data.anchors||[]),...GOJO_ANCHORS,{name:'临空城站',city:'大阪',aliases:['临空城','临空城站','臨空城','臨空城站','りんくうタウン','りんくうタウン駅','rinku','rinku town','rinku town station'],coordinate:{lat:34.410823,lng:135.2994581},sourceUrl:'https://mapfan.com/spots/SCH%2CJ%2CDC0'}];
state.data={...data,places,browsePlaces,count:browsePlaces.length,coordinateCount:browsePlaces.filter(hasCoordinate).length};setup()}).catch(()=>{$('#nearbyList').innerHTML='<div class="privacy-card">地点数据加载失败，请稍后重新打开。</div>'});
