const pools = [
  {id:'blade', name:'月光寶盒｜果核空間・秘刃', sourceName:'Hidden Self (Demon Blade)', title:'果核空間・秘刃', draws:[30,60,90,120,150,190,230,270,310,350,390,430], note:'展演期間單個寶盒內寶物不會重複；12 次內可集齊全部寶物。抽中月光特品（大獎）時，會直接獲得該寶盒中其餘未獲得寶物。', items:[
    {id:'b1',name:'果核蝴蝶結燕尾裙',en:'Apple Core Tuxedo Dress',type:'月光特品・大獎',icon:'👗',rate:[.111,.111,.111,.111,.1144,.1221,2.0799,4.3406,7.0248,10.2297,13.9814,100]},
    {id:'b2',name:'蘋果小惡魔背包',en:'Apple Demon Backpack',type:'月光臻品',icon:'🎒',rate:[1.2064,1.3399,1.5112,1.7415,2.1092,2.7544,4.5336,7.4076,10.6974,14.7208,42.9007,0]},
    {id:'b3',name:'小惡魔蝴蝶結頭巾',en:'Demon Bow Bandana',type:'月光臻品',icon:'🎀',rate:[6.0319,6.3652,6.7643,7.2538,8.0379,9.221,10.3648,11.3685,12.1984,12.7335,5.2763,0]},
    {id:'b4',name:'乖張齊劉海雙馬尾',en:'Sassy Twin Tails w/ Bangs',type:'月光臻品',icon:'💇',rate:[6.0319,6.3652,6.7643,7.2538,8.0379,9.221,10.3648,11.3685,12.1984,12.7335,5.2763,0]},
    {id:'b5',name:'秘刃削果',en:'Bow Apple Knife',type:'月光臻品',icon:'🗡️',rate:[6.0319,6.3652,6.7643,7.2538,8.0379,9.221,10.3648,11.3685,12.1984,12.7335,5.2763,0]},
    {id:'b6',name:'小惡魔果籃',en:'Demon Apple Basket',type:'月光臻品',icon:'🧺',rate:[12.0639,11.6861,11.2299,10.6636,10.3332,10.2152,9.7895,8.865,7.168,4.5682,1.144,0]},
    {id:'b7',name:'果核厚底小皮鞋',en:'Apple Core Platform Leather Shoes',type:'月光臻品',icon:'👢',rate:[12.0639,11.6861,11.2299,10.6636,10.3332,10.2152,9.7895,8.865,7.168,4.5682,1.144,0]},
    {id:'b8',name:'果核不對稱襪',en:'Apple Core Asym Socks',type:'月光臻品',icon:'🧦',rate:[12.0639,11.6861,11.2299,10.6636,10.3332,10.2152,9.7895,8.865,7.168,4.5682,1.144,0]},
    {id:'b9',name:'果核與蝴蝶結',en:'Apple Core & Bow',type:'普通寶物',icon:'🎀',rate:[8.879,9.5367,10.1944,10.8521,10.9324,10.2817,8.9269,7.5348,6.6179,6.484,7.1571,0]},
    {id:'b10',name:'蘋果片頭飾',en:'Apple Slice Headwear',type:'普通寶物',icon:'🍎',rate:[17.758,15.7849,13.8118,11.8387,9.8656,7.9697,6.1431,4.9468,4.3249,3.6924,2.3857,0]},
    {id:'b11',name:'小惡魔蝴蝶結頭飾',en:'Demon Bow Headwear',type:'普通寶物',icon:'😈',rate:[8.879,9.5367,10.1944,10.8521,10.9324,10.2817,8.9269,7.5348,6.6179,6.484,7.1571,0]},
    {id:'b12',name:'果核蝴蝶結長手套',en:'Apple Core Bow Long Gloves',type:'普通寶物',icon:'🧤',rate:[8.879,9.5367,10.1944,10.8521,10.9324,10.2817,8.9269,7.5348,6.6179,6.484,7.1571,0]}
  ]},
  {id:'book', name:'月光寶盒｜果核空間・詭典', sourceName:'Hidden Self (Demon Book)', title:'果核空間・詭典', draws:[30,60,90,120,150,190,230,270,310,350,390,430], note:'展演期間單個寶盒內寶物不會重複；12 次內可集齊全部寶物。抽中月光特品（大獎）時，會直接獲得該寶盒中其餘未獲得寶物。', items:[
    {id:'c1',name:'果核小惡魔帽衫（大獎）',en:'Apple Core Demon Hoodie',type:'月光特品・大獎',icon:'🧥',rate:[.111,.111,.111,.111,.1144,.1221,2.0799,4.3406,7.0248,10.2297,13.9814,100]},
    {id:'c2',name:'果核疊搭闊腿褲',en:'Apple Core Layered Cargo Pants',type:'月光臻品',icon:'👖',rate:[1.2064,1.3399,1.5112,1.7415,2.1092,2.7544,4.5336,7.4076,10.6974,14.7208,42.9007,0]},
    {id:'c3',name:'小惡魔鎖扣兜帽',en:'Demon Chain Hood',type:'月光臻品',icon:'⛓️',rate:[6.0319,6.3652,6.7643,7.2538,8.0379,9.221,10.3648,11.3685,12.1984,12.7335,5.2763,0]},
    {id:'c4',name:'詭典狼尾中長髮',en:'Wicked Medium-Length Wolf Cut',type:'月光臻品',icon:'💇',rate:[6.0319,6.3652,6.7643,7.2538,8.0379,9.221,10.3648,11.3685,12.1984,12.7335,5.2763,0]},
    {id:'c5',name:'蘋果小惡魔提燈',en:'Apple Demon Hand Lantern',type:'月光臻品',icon:'🏮',rate:[6.0319,6.3652,6.7643,7.2538,8.0379,9.221,10.3648,11.3685,12.1984,12.7335,5.2763,0]},
    {id:'c6',name:'小惡魔頭戴式耳機',en:'Demon Headphones',type:'月光臻品',icon:'🎧',rate:[12.0639,11.6861,11.2299,10.6636,10.3332,10.2152,9.7895,8.865,7.168,4.5682,1.144,0]},
    {id:'c7',name:'蘋果詭典',en:'Apple Demon Book',type:'月光臻品',icon:'📕',rate:[12.0639,11.6861,11.2299,10.6636,10.3332,10.2152,9.7895,8.865,7.168,4.5682,1.144,0]},
    {id:'c8',name:'果核厚底馬丁靴',en:'Apple Core Platform Martens Boots',type:'月光臻品',icon:'🥾',rate:[12.0639,11.6861,11.2299,10.6636,10.3332,10.2152,9.7895,8.865,7.168,4.5682,1.144,0]},
    {id:'c9',name:'小惡魔面飾',en:'Demon Face Decor',type:'普通寶物',icon:'👹',rate:[8.879,9.5367,10.1944,10.8521,10.9324,10.2817,8.9269,7.5348,6.6179,6.484,7.1571,0]},
    {id:'c10',name:'小惡魔單邊眼罩',en:'Demon One-Sided Eyepatch',type:'普通寶物',icon:'🩹',rate:[17.758,15.7849,13.8118,11.8387,9.8656,7.9697,6.1431,4.9468,4.3249,3.6924,2.3857,0]},
    {id:'c11',name:'詭典惡魔角',en:'Wicked Demon Horns',type:'普通寶物',icon:'😈',rate:[8.879,9.5367,10.1944,10.8521,10.9324,10.2817,8.9269,7.5348,6.6179,6.484,7.1571,0]},
    {id:'c12',name:'果核不對稱袖套',en:'Apple Core Asym Arm Warmers',type:'普通寶物',icon:'🧤',rate:[8.879,9.5367,10.1944,10.8521,10.9324,10.2817,8.9269,7.5348,6.6179,6.484,7.1571,0]}
  ]}
];

const icons={
  b1:'https://media.tidebell.com/clothing/full-body/p_fullbody_fullbody152_1.webp',b2:'https://media.tidebell.com/clothing/bag/p_bag_backpack068_1.webp',b3:'https://media.tidebell.com/clothing/cap/p_cap_helmet143_1.webp',b4:'https://media.tidebell.com/clothing/hair/p_hair_hair186_1.webp',b5:'https://media.tidebell.com/toys/hand-toy/p_handtoy_softanim075_1.webp',b6:'https://media.tidebell.com/toys/hand-toy/p_handtoy_hardhold093_1.webp',b7:'https://media.tidebell.com/clothing/shoes/p_shoes_flatform047_1.webp',b8:'https://media.tidebell.com/clothing/socks/p_socks_socks105_1.webp',b9:'https://media.tidebell.com/clothing/accessory/p_accessory_accessory051_1.webp',b10:'https://media.tidebell.com/clothing/cap/p_cap_headwear146_1.webp',b11:'https://media.tidebell.com/clothing/cap/p_cap_headwear147_1.webp',b12:'https://media.tidebell.com/clothing/gloves/p_gloves_gloves135_1.webp',
  c1:'https://media.tidebell.com/clothing/top/p_top_top154_1.webp',c2:'https://media.tidebell.com/clothing/bottom/p_bottom_bottom140_1.webp',c3:'https://media.tidebell.com/clothing/cap/p_cap_helmet144_1.webp',c4:'https://media.tidebell.com/clothing/hair/p_hair_hair276_1.webp',c5:'https://media.tidebell.com/toys/hand-toy/p_handtoy_softanim076_1.webp',c6:'https://media.tidebell.com/clothing/cap/p_cap_headwear149_1.webp',c7:'https://media.tidebell.com/toys/hand-toy/p_handtoy_hardhold094_1.webp',c8:'https://media.tidebell.com/clothing/shoes/p_shoes_flatform042_1.webp',c9:'https://media.tidebell.com/clothing/accessory/p_accessory_accessory052_1.webp',c10:'https://media.tidebell.com/clothing/accessory/p_accessory_glasses067_1.webp',c11:'https://media.tidebell.com/clothing/cap/p_cap_headwear148_1.webp',c12:'https://media.tidebell.com/clothing/gloves/p_gloves_gloves136_1.webp'
};
const $=s=>document.querySelector(s), poolSelect=$('#poolSelect');
const themeSelect=$('#themeSelect'), themeKey='heartopia-theme';
function applyTheme(value){document.documentElement.dataset.theme=value;const dark=value==='dark'||(value==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.style.colorScheme=dark?'dark':'light'}
let theme=localStorage.getItem(themeKey)||'system';themeSelect.value=theme;applyTheme(theme);
themeSelect.addEventListener('change',()=>{theme=themeSelect.value;localStorage.setItem(themeKey,theme);applyTheme(theme)});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(theme==='system')applyTheme(theme)});
const key=p=>`heartopia-probability-${p.id}`;
function state(p){try{return JSON.parse(localStorage.getItem(key(p)))||{obtained:[],target:p.items[0].id}}catch{return{obtained:[],target:p.items[0].id}}}
function save(p,s){localStorage.setItem(key(p),JSON.stringify(s))}
function render(){const p=pools.find(x=>x.id===poolSelect.value)||pools[0],s=state(p), drawn=Math.min(p.items.length,s.obtained.length), draw=Math.min(p.items.length-1,drawn), remaining=p.items.filter(i=>!s.obtained.includes(i.id)),sum=remaining.reduce((a,i)=>a+i.rate[draw],0),special=p.items.find(i=>i.type.includes('大獎')),specialRate=special&&remaining.includes(special)?special.rate[draw]:0;
  if(!p.items.some(i=>i.id===s.target&&!s.obtained.includes(i.id)))s.target=remaining[0]?.id||null;
  save(p,s);
  $('#poolTitle').textContent=p.title;
  $('#nextDrawBadge').textContent=drawn>=p.items.length?'✦ 卡池已集齊':`✦ 下一抽・第 ${drawn+1} 抽`;
  $('#progressCount').innerHTML=`${drawn} <small>/ ${p.items.length}</small>`;
  $('#remainingCount').textContent=remaining.length?`尚有 ${remaining.length} 件待收集`:'這池的寶物已全部收集完成';
  $('#obtainedCaption').textContent=drawn;
  $('#progressPercent').textContent=`${Math.round(100*drawn/p.items.length)}%`;
  $('#progressBar').style.width=`${100*drawn/p.items.length}%`;
  $('#drawnCount').textContent=`${drawn} / ${p.items.length}`;
  $('#drawnCaption').textContent=drawn>=p.items.length?'恭喜，完成收集！':`下一抽：第 ${drawn+1} 抽`;
  const target=p.items.find(i=>i.id===s.target), ownRate=target&&sum>0?100*target.rate[draw]/sum:0, bonusRate=target&&target.id!==special?.id&&sum>0?100*specialRate/sum:0, chance=ownRate+bonusRate;
  $('#targetChance').textContent=drawn>=p.items.length?'完成！':target?`${chance.toFixed(4)}%`:'選一件目標';
  $('#chanceBreakdown').textContent=`當前抽到 ${ownRate.toFixed(4)}%　＋　大獎贈送 ${bonusRate.toFixed(4)}%`;
  $('#targetName').textContent=target?.name||'已集齊';
  $('#targetIcon').innerHTML=target&&icons[target.id]?`<img src="${icons[target.id]}" alt="">`:target?.icon||'✦';
  const rarity=i=>i.type.includes('大獎')?3:i.type.includes('臻品')?2:1;
  $('#itemList').innerHTML=[...p.items].sort((a,b)=>rarity(b)-rarity(a)).map(i=>{const got=s.obtained.includes(i.id), own=got||sum===0?0:100*i.rate[draw]/sum, bonus=got||sum===0||i.id===special?.id?0:100*specialRate/sum, withGift=own+bonus, badges=`${i.id===s.target?'<span class="item-status status-target">目標</span>':''}${got?'<span class="item-status status-obtained">已抽到</span>':''}`;return `<div class="item-row rarity-${rarity(i)} ${i.id===s.target?'is-target':''} ${got?'is-obtained':''}"><input class="target-radio" type="radio" name="target" value="${i.id}" aria-label="將${i.name}設為目標" ${i.id===s.target?'checked':''} ${got?'disabled':''}><span class="item-icon" aria-hidden="true">${icons[i.id]?`<img loading="lazy" src="${icons[i.id]}" alt="${i.name}">`:i.icon}</span><div class="item-name-wrap"><div class="item-name">${i.name}</div><div class="item-meta"><div class="item-type">${i.type}</div>${badges?`<span class="item-statuses">${badges}</span>`:''}</div></div><div class="item-prob own-prob"><span class="mobile-prob-label">當前抽到機率</span><span class="prob-value">${own.toFixed(4)}<small>%</small></span></div><div class="item-prob bonus-prob"><span class="mobile-prob-label">當前抽到（＋大獎贈送）</span><span class="prob-value">${withGift.toFixed(4)}<small>%</small></span></div><input class="obtained" type="checkbox" data-id="${i.id}" aria-label="${i.name}已抽到" ${got?'checked':''}></div>`}).join('');
  $('#itemList').querySelectorAll('.item-icon img').forEach(img=>img.addEventListener('error',()=>{img.parentElement.textContent=p.items.find(i=>i.name===img.alt)?.icon||'✦';img.parentElement.classList.add('icon-fallback')},{once:true}));
  $('#targetIcon img')?.addEventListener('error',()=>{$('#targetIcon').textContent=target?.icon||'✦'},{once:true});
  $('#itemList').querySelectorAll('[name=target]').forEach(el=>el.addEventListener('change',()=>{s.target=el.value;save(p,s);render()}));
  $('#itemList').querySelectorAll('.obtained').forEach(el=>el.addEventListener('change',()=>{if(el.checked&&el.dataset.id===p.items[0].id)s.obtained=p.items.map(i=>i.id);else s.obtained=el.checked?[...new Set([...s.obtained,el.dataset.id])]:s.obtained.filter(id=>id!==el.dataset.id);save(p,s);render()}));
}
pools.forEach(p=>poolSelect.add(new Option(p.name,p.id)));
poolSelect.addEventListener('change',render);
$('#resetButton').addEventListener('click',()=>{const p=pools.find(x=>x.id===poolSelect.value);localStorage.removeItem(key(p));render()});
poolSelect.value=pools[0].id;render();
