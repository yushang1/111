import {showTripPane} from './trip-panes.mjs';
import {ATTRACTION_VISITS, renderAttractionVisit} from './attraction-visits.mjs?v=20261201';
import './osaka-shops.mjs';
import {BADMINTON_SHOPS, addBadmintonItineraryNotes} from './badminton-shops.mjs';

const itinerary = document.querySelector('#itinerarySection');
addBadmintonItineraryNotes(itinerary);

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

itinerary.addEventListener('click', event => {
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
    const shops = new Map(places.map(place => [place.id, place]));
    for (const place of BADMINTON_SHOPS) shops.set(place.id, place);
    for (const place of shops.values()) {
      const group = place.region === '临空城' ? place.region : place.city;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(place);
    }
    list.innerHTML = [...groups].map(([group, items]) => `
      <h5>${escape(group)}</h5>
      <div class="wallet-grid itinerary-days">${items.map(shoppingCard).join('')}</div>
    `).join('');
    status.textContent = `${shops.size} 处购物地点`;
    openShoppingCard(location.hash)?.scrollIntoView();
  } catch {
    status.textContent = '购物地点加载失败，请刷新页面。';
  }
}

loadShoppingPlaces();

window.addEventListener('hashchange', () => openShoppingCard(location.hash)?.scrollIntoView());

function enhanceTaxRefundGuide() {
  const shoppingGuide = document.getElementById('storeTax');
  if (shoppingGuide) {
    shoppingGuide.setAttribute('aria-labelledby', 'storeTaxTitle');
    shoppingGuide.innerHTML = `
      <h4 id="storeTaxTitle">购物退税速查</h4>
      <p><strong>堂食烤肉、现打啤酒、在日本吃的面包牛奶，即使花满 ¥5,000 也照常付。</strong>要带回国、登记退税的东西另结。同一次退税登记里，吃掉、用完或少带一件，可能影响整笔退款。</p>
      <ol class="trip-line"><li><b>今晚吃</b><span>便当、饮料直接按含税价付。和带回国的伴手礼分开结账。</span></li><li><b>带回国</b><span>认准 TAX FREE。同一参加门店、同一天，合资格商品合计至少 ¥5,000 未税。能否合并小票先问店员。出示护照原件，按店方指引以含税价付款、登记。</span></li><li><b>选收款方式</b><span>扫码登记收款方式，确认能看到这笔购物记录，留小票到退款到账。平台看店家的码，微信或支付宝以页面实际选项为准。</span></li><li><b>离境时</b><span>关西 T1 四楼，带护照和商品做海关确认，再托运行李。电子退款随后按所选渠道发放。</span></li></ol>
      <div class="wallet-actions"><a class="wallet-action" href="#p2Tax">关西机场 T1 怎么办</a></div>
      <details class="trip-extra" id="refundPlatformNotes">
        <summary>京都门店实测｜退款平台、要不要装 App</summary>
        <p>结账时扫码，按小票或店员给的指引操作。几个名字相似的平台各用各的入口。</p>
        <table class="trip-compare">
          <colgroup><col style="width:31%"><col></colgroup>
          <thead><tr><th scope="col">平台</th><th scope="col">作者用过的店 · 怎么登记</th></tr></thead>
          <tbody>
            <tr><th scope="row">J‑TaxRefund</th><td><strong>网页。</strong>京都四条河原町 KIDDY LAND（吉伊卡哇）、三条河原町松本清、京都 BAL 无印良品。用邮箱注册后，记下系统给的 <strong>登录 ID</strong>，之后查进度会用到；忘了可在登录页找回。 <a href="https://www.kiddyland.co.jp/shoplist/kyoto_kawaramachi/" target="_blank" rel="noopener noreferrer">KIDDY LAND</a> · <a href="https://www.matsumotokiyoshi.cn/tax-free" target="_blank" rel="noopener noreferrer">松本清指引</a></td></tr>
            <tr><th scope="row">JPrefund</th><td><strong>网页。</strong>京都站南边永旺 KYOTO 的 LOFT（2F）、京都 BAL 的 Salomon。用店家给的码登记订单、选收款方式。 <a href="https://kyoto.aeonmall.jp/shop/55dba4bb-53ad-487b-805c-0ffc39fc0a1a" target="_blank" rel="noopener noreferrer">LOFT 楼层</a> · <a href="https://aoki-global.com/pages/taxfree-refund-method" target="_blank" rel="noopener noreferrer">网页操作示例</a></td></tr>
            <tr><th scope="row">Global Blue</th><td>SOU・SOU 布袋、京都 BAL 的 lululemon。按店员指引登记，留好单上的 <strong>DOC ID</strong>；可用 Shop Tax Free App 查进度。 <a href="https://www.globalblue.com/ja/shoppers/how-to-shop-tax-free" target="_blank" rel="noopener noreferrer">平台说明</a></td></tr>
            <tr><th scope="row">PIE VAT</th><td>作者在 mont-bell 用过。若店家给的是 PIE VAT，官方流程是用 App 扫店家的码或输入 6 位申领码，再按提示选退款方式。 <a href="https://pievat.com/tourists/japan/process-for-shopping" target="_blank" rel="noopener noreferrer">平台步骤</a></td></tr>
          </tbody>
        </table>
        <p class="wallet-note"><strong>到账实测。</strong>作者那次扫护照很快，现金退款队伍较长。JPrefund 和 Global Blue 在登机前到账，J‑TaxRefund 周六离境、周一中午到账，PIE VAT 更新时仍在等。</p>
        <p class="wallet-note">门店平台和到账经验来自小红书 momo《霓虹新政策后的一些退税记录》。实际请看门店小票和平台提示，单次体验不代表其他人的到账时间。</p>
      </details>
      <h5>去哪买、在哪登记、钱退到哪？</h5>
      <table class="trip-compare"><colgroup><col style="width:33%"><col></colgroup><thead><tr><th scope="col">门店</th><th scope="col">登记和退款办法</th></tr></thead><tbody>
      <tr><th scope="row">京都站南永旺<br><small>KOHYO 超市</small></th><td><strong>能办</strong> · Sakura 馆 1 楼。带回国的食品到门店登记。同楼无印良品、优衣库等也各自在店内办。</td></tr>
      <tr><th scope="row">临空城 TRIAL</th><td><strong>24 小时能办</strong> · 买伴手礼时，结账出示护照，让店员指给你退款入口。</td></tr>
      <tr><th scope="row">大阪超级玉出<br><small>周防町店</small></th><td><strong>按含税价预算</strong> · 门店官网未确认游客免税。买当晚的便当直接结账即可。</td></tr>
      <tr><th scope="row">临空奥莱</th><td><strong>按品牌门店办</strong> · Gap Outlet、PLAZA OUTLET 已确认。同一品牌门店算自己的 ¥5,000 门槛。<a href="https://www.premiumoutlets.co.jp/chs/rinku/brands/" target="_blank" rel="noopener noreferrer">中文品牌页勾「免税」</a></td></tr>
      <tr><th scope="row">Bic Camera</th><td><strong>扫小票码</strong> · 店内先办免税，再用 J-TaxRefund 网页登记收款方式。</td></tr>
      <tr><th scope="row">高岛屋百货<br><small>京都／大阪难波</small></th><td>当天带护照、商品和小票到 <strong>7F 免税柜台</strong>。可退到信用卡、支付宝或微信支付，通常扣税额的 23%。京都 T8 专门店按品牌指引。<a href="https://www.takashimaya.co.jp/kyoto/specialtystores/service/taxfree/" target="_blank" rel="noopener noreferrer">京都</a> · <a href="https://www.takashimaya.co.jp/osaka/service/" target="_blank" rel="noopener noreferrer">大阪</a></td></tr>
      <tr><th scope="row">JR 京都伊势丹</th><td>当天去 <strong>2F 免税柜台</strong>登记，收款方式和手续费按柜台说明。<a href="https://www.mistore.jp/store/kyoto/service.html" target="_blank" rel="noopener noreferrer">柜台位置</a> · <a href="https://www.mistore.jp/store/kyoto/important_news/importantnews_detail018.html" target="_blank" rel="noopener noreferrer">新规</a></td></tr>
      <tr><th scope="row">唐吉诃德</th><td>出示护照、走退税柜台，按店方指引登记 <strong>J-TaxRefund</strong>。电子退款免申请手续费，机场领现金由退款服务商收费。<a href="https://www.donki-global.com/cn/tax_free/" target="_blank" rel="noopener noreferrer">中文指南</a></td></tr>
      <tr><th scope="row">松本清药妆</th><td>参加门店结账前出示护照，扫 <strong>J-TaxRefund</strong> 网页码，离境前核对购买记录。手续费以店内为准。<a href="https://www.matsumotokiyoshi.cn/tax-free" target="_blank" rel="noopener noreferrer">中文指南</a></td></tr>
      <tr><th scope="row">友都八喜<br><small>京都站／大阪梅田</small></th><td>可用信用卡登记、在店预领现金。离境仍须完成海关确认，未完成会向登记的卡扣回。<a href="https://www.yodobashi.com/ec/support/news/2610280032675/index.html" target="_blank" rel="noopener noreferrer">门店公告</a></td></tr>
      <tr><th scope="row">便利店<br><small>7‑Eleven／全家／罗森</small></th><td>先看分店是否参加。<strong>7‑Eleven 单笔满 ¥5,000 未税</strong>，与全家一样用退税小票码；罗森按申请单操作，扣税额的 16.5%。<a href="https://www.sej.co.jp/in/en/services/taxfree/" target="_blank" rel="noopener noreferrer">7‑Eleven</a> · <a href="https://www.family.co.jp/services/other/taxfree.html" target="_blank" rel="noopener noreferrer">全家</a> · <a href="https://www.lawson.co.jp/service/others/in/lang/en.html" target="_blank" rel="noopener noreferrer">罗森</a></td></tr>
      <tr><th scope="row">社区超市／小店</th><td>付款前认准 <strong>Tax Free／免税</strong>，问这家分店和要买的东西能否登记。普通小票无法到机场补办。<a href="https://taxfree.jp/en/shop-map/" target="_blank" rel="noopener noreferrer">参加门店地图</a></td></tr>
      <tr><th scope="row">关西机场免税店</th><td>过出境审查后，到 KIX DUTY FREE 出示护照和登机牌，结账直接按免税价。<a href="https://www.kixdutyfree.jp/en/airport_tax_refund_guide_info.html" target="_blank" rel="noopener noreferrer">机场购物说明</a></td></tr>
      </tbody></table>
      <details class="trip-extra"><summary>食品和衣服，各买多少够退？</summary><p>「税込」是实付，「税抜／本体価格」是税前价。多数普通食品和非酒精饮料按 8% 算，税前 ¥5,000 = 实付 ¥5,400，其中税 ¥400。衣服、日用品或酒通常按 10% 算，税前 ¥5,000 = 实付 ¥5,500，其中税 ¥500。混合买直接看小票的税前合计；实际退款还要扣门店手续费。</p></details>
      <h5>含税 ¥11,000 能退多少？</h5>
      <table class="trip-compare"><thead><tr><th scope="col">免税店</th><th scope="col">占实付</th><th scope="col">预计退回</th></tr></thead><tbody><tr><th scope="row">唐吉诃德</th><td>9.09%<span aria-hidden="true" class="refund-track"><i style="width:100%"></i></span></td><td><strong>¥1,000</strong></td></tr><tr><th scope="row">优衣库／GU</th><td>8.18%<span aria-hidden="true" class="refund-track"><i style="width:90%"></i></span></td><td><strong>¥900</strong></td></tr><tr><th scope="row">罗森</th><td>7.59%<span aria-hidden="true" class="refund-track"><i style="width:83.5%"></i></span></td><td><strong>¥835</strong></td></tr><tr><th scope="row">高岛屋</th><td>7.00%<span aria-hidden="true" class="refund-track"><i style="width:77%"></i></span></td><td><strong>¥770</strong></td></tr></tbody></table>
      <p class="wallet-note">按 10% 税率、电子退款估算。百分比按实付金额算，换汇另计。</p>
      <details class="trip-extra"><summary>优衣库／GU 的退款步骤、高岛屋要带什么</summary><ul>
      <li><strong>优衣库／GU</strong>　手机相机扫店内退款码 → 打开 J-TaxRefund 中文网页 → 建账户、验证护照 → 选收款方式。手续费约为税额的 10%。<a href="https://j-taxrefund.com" target="_blank" rel="noopener noreferrer">退款网页</a> · <a href="https://faq.gu-global.com/articles/Knowledge/100015812/" target="_blank" rel="noopener noreferrer">GU 说明</a></li>
      <li><strong>大阪高岛屋</strong>　当天带商品、小票和护照去 7 楼免税柜台，登记邮箱，可选支付宝或微信。普通金额扣税额的 23%。官网材料清单含信用卡，只带现金或手机时先向柜台确认。<a href="https://www.takashimaya.co.jp/osaka/service/" target="_blank" rel="noopener noreferrer">大阪店说明</a></li></ul></details>
      <details class="trip-extra"><summary>给店员看日语</summary><p lang="ja">この店で免税手続きはできますか？ どこで手続きしますか？</p><p>这家能办退税吗？去哪里登记？</p><p lang="ja">アリペイで返金を受け取れますか？</p><p>可以退到支付宝吗？</p></details>
      <details class="trip-extra"><summary>核对门店与规则</summary><p><a href="https://kyoto.aeonmall.jp/news/mallnews/80ac3758-a406-4fa5-bd0a-cbda4ab9dbf1" target="_blank" rel="noopener noreferrer">京都永旺门店名单</a> · <a href="https://www.trial-net.co.jp/shops/319/" target="_blank" rel="noopener noreferrer">临空城 TRIAL</a> · <a href="https://supertamade.co.jp/store/周防町/" target="_blank" rel="noopener noreferrer">玉出周防町店</a> · <a href="https://www.premiumoutlets.co.jp/en/rinku/service/" target="_blank" rel="noopener noreferrer">临空奥莱规则</a> · <a href="https://www.gap.co.jp/stores/?storeID=3276" target="_blank" rel="noopener noreferrer">Gap</a> · <a href="https://www.plazastyle.com/contents/store/detail/outlet_rinkuu" target="_blank" rel="noopener noreferrer">PLAZA</a> · <a href="https://www.biccamera.com/bc/c/super/okaimono/oshiharai/taxfree/index.jsp" target="_blank" rel="noopener noreferrer">Bic Camera</a> · <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6902.htm" target="_blank" rel="noopener noreferrer">日本价签规则</a> · <a href="https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00023.html" target="_blank" rel="noopener noreferrer">观光厅退税问答</a></p></details>
    `;
  }

  const returnDayLink = document.querySelector('.day-brief .wallet-actions a[href="#p2Tax"]');
  if (returnDayLink && shoppingGuide) {
    returnDayLink.textContent = '机场退税步骤';
    returnDayLink.insertAdjacentHTML('afterend', '<a class="wallet-action" href="#storeTax">购物退税速查</a>');
  }

  const airportShoppingLink = document.querySelector('#p2Tax > a[href="#storeTax"]');
  if (airportShoppingLink) {
    airportShoppingLink.outerHTML = `<div class="wallet-actions">${link('https://www.taxfree.jp/en/customs/kix/', '看 T1 机器位置图')}<a class="wallet-action" href="#storeTax">购物退税速查</a></div>`;
  }
}

enhanceTaxRefundGuide();
