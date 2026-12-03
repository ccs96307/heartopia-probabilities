const calculatorPools = [...pools, ...bakeryPools, ...ponyPools, ...heartopiaAnnouncedRates];
const previewPools = heartopiaUpcomingPools.filter(preview => !calculatorPools.some(pool => pool.id === preview.id));
const tabState = new Map();
function readSetting(name) {
  try { return localStorage.getItem(name) ?? tabState.get(name); }
  catch { return tabState.get(name); }
}
function writeSetting(name, value) {
  tabState.set(name, value);
  try {
    if (value == null) localStorage.removeItem(name);
    else localStorage.setItem(name, value);
  } catch {}
}

const $=s=>document.querySelector(s), poolSelect=$('#poolSelect');
const themeSelect=$('#themeSelect'), themeKey='heartopia-theme';
function applyTheme(value){document.documentElement.dataset.theme=value;const dark=value==='dark'||(value==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.style.colorScheme=dark?'dark':'light'}
let theme=readSetting(themeKey)||'system';themeSelect.value=theme;applyTheme(theme);
themeSelect.addEventListener('change',()=>{theme=themeSelect.value;writeSetting(themeKey,theme);applyTheme(theme)});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(theme==='system')applyTheme(theme)});
const key=p=>`heartopia-probability-${p.id}`;
function state(p) {
  let record;
  try { record = JSON.parse(readSetting(key(p))); } catch {}
  const ids = new Set(Array.isArray(record?.obtained) ? record.obtained : []);
  let obtained = p.items.map(item => item.id).filter(id => ids.has(id));
  const grand = p.grandPrizeId || p.items[0].id;
  if (obtained.length < p.items.length) obtained = obtained.filter(id => id !== grand);
  return {obtained, target:record?.target || grand};
}
function save(p,s){writeSetting(key(p),JSON.stringify(s))}
function escapeItemText(text) {
  return text.replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
}
const outfitTrailer = $('#outfitTrailer');
const trailerPlayer = $('#trailerPlayer');
let shownOutfit = null;

function renderAppearanceGuide(pool) {
  const outfit = pool && decemberOutfits[pool.id];
  $('#appearanceGuide').hidden = !outfit;
  if (outfit === shownOutfit) return;
  shownOutfit = outfit;
  outfitTrailer.open = false;
  trailerPlayer.replaceChildren();
  if (!outfit) return;

  $('#outfitColors').replaceChildren(...outfit.sets.map(([color, slug]) => {
    const link = document.createElement('a');
    link.href = getOutfitSetUrl(slug);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = color + '色';
    link.setAttribute('aria-label', pool.title + '・' + color + '色套裝（社群圖鑑）');
    return link;
  }));
  $('#trailerSource').href = 'https://www.youtube.com/watch?v=' + outfit.video + (outfit.start ? '&t=' + outfit.start + 's' : '');
}

outfitTrailer.addEventListener('toggle', () => {
  if (!outfitTrailer.open || !shownOutfit) {
    trailerPlayer.replaceChildren();
    return;
  }
  const player = document.createElement('iframe');
  player.title = '心動小鎮官方套裝影片';
  player.src = 'https://www.youtube-nocookie.com/embed/' + shownOutfit.video + (shownOutfit.start ? '?start=' + shownOutfit.start : '');
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  trailerPlayer.replaceChildren(player);
});

function appearanceLink(item, url) {
  return `<a class="item-appearance" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="查看${escapeItemText(item.name)}的遊戲外觀（社群圖鑑）">外觀</a>`;
}

function render() {
  const preview = previewPools.find(pool => pool.id === poolSelect.value);
  const announcement = heartopiaUpcomingPools.find(pool => pool.id === poolSelect.value);
  $('#releaseSummary').hidden = !announcement || Boolean(preview);

  if (announcement) {
    $('#releaseStatus').textContent = heartopiaPoolOpeningStatus(announcement);
    $('#releaseDates').textContent = heartopiaDecemberExhibition.scheduleLabel;
    $('#releaseSource').href = announcement.source;
  }
  $('#previewPanel').hidden = !preview;
  $('#calculatorResults').hidden = Boolean(preview);
  $('#toSimulator').href = 'simulator.html?pool=' + encodeURIComponent(poolSelect.value);
  if (preview) {
    renderAppearanceGuide(null);
    $('#poolTitle').textContent = preview.series;
    $('#nextDrawBadge').textContent = heartopiaPoolOpeningStatus(preview);
    $('#previewTitle').textContent = preview.title;
    $('#previewDate').textContent = heartopiaDecemberExhibition.scheduleLabel;
    $('#previewCurrency').textContent = preview.currency;
    $('#previewLimit').textContent = `每抽取得一件未擁有的展品，最多 ${preview.limit} 抽集齊。`;
    $('#previewGrand').textContent = `抽中${preview.grandPrize || '大獎'}時，一併取得本池所有剩餘展品。`;
    $('#previewSource').href = preview.source;
    return;
  }
  const p=calculatorPools.find(x=>x.id===poolSelect.value)||calculatorPools[0],s=state(p), drawn=Math.min(p.items.length,s.obtained.length), draw=Math.min(p.items.length-1,drawn), remaining=p.items.filter(i=>!s.obtained.includes(i.id)),sum=remaining.reduce((a,i)=>a+i.rate[draw],0),special=p.items.find(i=>i.id===p.grandPrizeId)||p.items[0],specialRate=special&&remaining.includes(special)?special.rate[draw]:0;
  if(!p.items.some(i=>i.id===s.target&&!s.obtained.includes(i.id)))s.target=remaining[0]?.id||null;
  save(p,s);
  $('#poolTitle').textContent=p.title;
  renderAppearanceGuide(p);
  const lastSmall = remaining.length===2 && remaining.includes(special) && remaining.find(item=>item!==special);
  $('#progressHint').textContent=lastSmall
    ? '只剩大獎和「'+lastSmall.name+'」。下一抽一定能取得「'+lastSmall.name+'」，直接抽中或由大獎贈送都算。'
    : '標記已抽到的物品後，清單與下一抽估算會同步更新。';
  const art=simPoolArt[p.id] || ponyPoolArt[p.id];
  $('#rateSource').href=p.probabilitySource || art?.probabilitySource || 'https://heartopia.xd.com/news?id=6i1qrv28wuDx';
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
  const targetIcon = target && getSimItemIcon(p,target);
  const targetAppearance = target && getItemAppearanceUrl(p,target);
  if (targetAppearance) $('#targetIcon').innerHTML = appearanceLink(target, targetAppearance);
  else if (targetIcon) $('#targetIcon').innerHTML = `<img src="${targetIcon}" alt="">`;
  else $('#targetIcon').textContent = target?.icon || '✦';
  const rarity=i=>i.id===special.id?3:/上品|異寶/.test(i.type)?2:1;
  $('#itemList').innerHTML=[...p.items].sort((a,b)=>rarity(b)-rarity(a)).map(i=>{const icon=getSimItemIcon(p,i), appearance=getItemAppearanceUrl(p,i), got=s.obtained.includes(i.id), own=got||sum===0?0:100*i.rate[draw]/sum, bonus=got||sum===0||i.id===special?.id?0:100*specialRate/sum, withGift=own+bonus, badges=`${i.id===s.target?'<span class="item-status status-target">目標</span>':''}${got?'<span class="item-status status-obtained">已抽到</span>':''}`;return `<div class="item-row rarity-${rarity(i)} ${i.id===s.target?'is-target':''} ${got?'is-obtained':''}"><input class="target-radio" type="radio" name="target" value="${i.id}" aria-label="將${escapeItemText(i.name)}設為目標" ${i.id===s.target?'checked':''} ${got?'disabled':''}>${appearance ? appearanceLink(i, appearance) : `<span class="item-icon" aria-hidden="true">${icon?`<img loading="lazy" src="${icon}" alt="${escapeItemText(i.name)}">`:i.icon||'✦'}</span>`}<div class="item-name-wrap"><div class="item-name">${escapeItemText(i.name)}</div><div class="item-meta"><div class="item-type">${escapeItemText(i.type)}</div>${badges?`<span class="item-statuses">${badges}</span>`:''}</div></div><div class="item-prob own-prob"><span class="mobile-prob-label">當前抽到機率</span><span class="prob-value">${own.toFixed(4)}<small>%</small></span></div><div class="item-prob bonus-prob"><span class="mobile-prob-label">當前抽到（＋大獎贈送）</span><span class="prob-value">${withGift.toFixed(4)}<small>%</small></span></div><input class="obtained" type="checkbox" data-id="${i.id}" aria-label="${escapeItemText(i.name)}已抽到" ${got?'checked':''}></div>`}).join('');
  $('#itemList').querySelectorAll('.item-icon img').forEach(img=>img.addEventListener('error',()=>{img.parentElement.textContent=p.items.find(i=>i.name===img.alt)?.icon||'✦';img.parentElement.classList.add('icon-fallback')},{once:true}));
  $('#targetIcon img')?.addEventListener('error',()=>{$('#targetIcon').textContent=target?.icon||'✦'},{once:true});
  $('#itemList').querySelectorAll('[name=target]').forEach(el=>el.addEventListener('change',()=>{s.target=el.value;save(p,s);render()}));
  $('#itemList').querySelectorAll('.obtained').forEach(el=>el.addEventListener('change',()=>{if(el.checked&&el.dataset.id===special.id)s.obtained=p.items.map(i=>i.id);else s.obtained=el.checked?[...new Set([...s.obtained,el.dataset.id])]:s.obtained.filter(id=>id!==el.dataset.id && id!==special.id);save(p,s);render()}));
}
function addPoolGroup(label, entries) {
  if (!entries.length) return;
  const group = document.createElement('optgroup');
  group.label = label;
  for (const pool of entries) group.append(new Option(pool.name || pool.title, pool.id));
  poolSelect.append(group);
}
addPoolGroup('12/3 新展演', heartopiaAnnouncedRates);
addPoolGroup('逐抽機率待公布', previewPools);
addPoolGroup('可查詢機率', [...pools, ...bakeryPools, ...ponyPools]);
poolSelect.addEventListener('change',render);
$('#resetButton').addEventListener('click',()=>{const p=calculatorPools.find(x=>x.id===poolSelect.value);writeSetting(key(p),null);render()});
const searchPool=new URLSearchParams(location.search).get('pool');
poolSelect.value = [...calculatorPools, ...previewPools].find(pool => pool.id === searchPool)?.id || calculatorPools[0].id;
render();
