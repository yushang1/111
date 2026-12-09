function microphoneCharm(name, character, jan) {
  const japaneseName = `ポケピース アイドルマイクチャーム ${character}`;
  return {
    name: `${name}麦克风挂件`,
    japaneseName,
    priceReference: '¥2,970',
    notes: '12/5 发售，店头库存待确认。',
    copy: `${japaneseName}はありますか？ JAN：${jan}`,
    url: `https://www.pokemoncenter-online.com/${jan}.html`
  };
}

const piplup = microphoneCharm('波加曼', 'ポッチャマ', '4904790189111');
const pikachu = microphoneCharm('皮卡丘', 'ピカチュウ', '4904790189104');
const helloKitty = {
  name: 'Hello Kitty 秘密房间迷你摆件',
  japaneseName: 'ハローキティ ひみつのROOM TOUR',
  priceReference: '¥1,650／盒',
  notes: '12/14 发售，全 6 款。梅田店到货未确认，顺路时可问玩具区。',
  copy: 'ハローキティ ひみつのROOM TOURはありますか？',
  url: 'https://www.re-ment.co.jp/product/r70129'
};
const skipQueue = '楼层或店门口要取号、预约或排队，就直接跳过。';

function sourceLink(label, url) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label + ' ↗';
  return link;
}

function productDetails(title, products) {
  const details = document.createElement('details');
  details.className = 'trip-extra';
  const summary = document.createElement('summary');
  summary.textContent = title;
  details.append(summary);
  for (const product of products) {
    const description = document.createElement('p');
    description.className = 'wallet-note';
    const name = document.createElement('strong');
    name.textContent = product.name;
    const japaneseName = document.createElement('span');
    japaneseName.lang = 'ja';
    japaneseName.textContent = product.japaneseName;
    description.append(name, ` · ${product.priceReference}。 ${product.notes} `, japaneseName);
    const actions = document.createElement('div');
    actions.className = 'wallet-actions';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'wallet-action';
    copy.dataset.copyText = product.copy;
    copy.textContent = '复制询问日文';
    actions.append(copy, sourceLink('看官方商品图', product.url));
    details.append(description, actions);
  }
  return details;
}

export function addCharacterItineraryNotes(itinerary) {
  if (!itinerary) return;
  const kyoto = itinerary.querySelector('a[href="#shop-pokemon-center-kyoto"]')?.closest('li');
  if (kyoto) {
    const note = document.createElement('li');
    note.append(
      '京都宝可梦中心在四条乌丸 SUINA 室町 2F，可找麦克风挂件和京都茶会皮卡丘。四条河原町 Kiddy Land 的 Chiikawa 普通周边可逛，诊所新品区须预约，直接略过。 ',
      sourceLink('诊所新品公告', 'https://chiikawa-info.jp/p26/chiikawaclinic/'),
      productDetails('波加曼、皮卡丘挂件｜商品图和询问日文', [piplup, pikachu])
    );
    kyoto.after(note);
  }

  const fushimi = itinerary.querySelector('#kyoto-fushimi-market-option .wallet-note');
  if (fushimi) {
    fushimi.replaceChildren(
      '伏见稻荷照常逛。参道的 Chiikawa Mogumogu 本铺周末须提前领 LINE 票，当天直接跳过店铺。 ',
      sourceLink('店铺入场公告', 'https://www.chiikawamogumogu.jp/2026/10/23/post-2472/')
    );
  }

  const osaka = itinerary.querySelector('#day-umeda-14 ul');
  if (osaka) {
    const note = document.createElement('li');
    note.append(
      'JOJO 12/14 起按商场当天和店头安排入场。', skipQueue,
      '路过心斋桥，再看大丸本馆 9F 宝可梦 DX 的波加曼挂件和夜行系列。Hello Kitty 房间摆件可在逛玩具区时顺手问。 ',
      sourceLink('宝可梦夜行系列', 'https://www.pokemon.co.jp/goods/2026/12/261204_go01.html'),
      productDetails('波加曼、Hello Kitty｜商品图和询问日文', [piplup, helloKitty])
    );
    osaka.append(note);
  }
}
