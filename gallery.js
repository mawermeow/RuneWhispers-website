(() => {
  const collection = document.getElementById('collection');
  const reflection = document.getElementById('reflection');
  const cards = runeCards;
  const cardIndex = new Map(cards.map((card, index) => [card.id, index]));
  const chevron = (right) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${right ? 'm9 5 7 7-7 7' : 'm15 5-7 7 7 7'}"/></svg>`;
  collection.innerHTML = `
    <div class="museum-section-intro">
      <div><p class="museum-caption" lang="en">The deck</p><h2>卡牌圖鑑</h2></div>
      <div class="museum-tools"><label class="museum-picker">選擇牌卡
        <select><option value="" selected disabled>依牌名開啟</option>${cards.map(c => `<option value="${c.id}">${c.id}　${c.chinese} · ${c.english}</option>`).join('')}</select></label>
        <button class="museum-round" data-rail="-1" aria-label="瀏覽前幾張牌">${chevron(false)}</button>
        <button class="museum-round" data-rail="1" aria-label="瀏覽後幾張牌">${chevron(true)}</button>
      </div>
    </div>
    <ul class="museum-rail" aria-label="二十五張盧恩神諭卡">${cards.map(c => `
      <li><button data-card="${c.id}" aria-label="閱讀第 ${c.id} 張，${c.chinese} ${c.english}">
        <img src="${c.artwork}" srcset="cards/thumb/${c.id}.webp 320w, ${c.artwork} 580w"
          sizes="(max-width: 680px) min(54vw, 15rem), clamp(11rem, 18.2vw, 18.5rem)"
          width="580" height="967" loading="lazy" decoding="async" alt="">
        <span class="museum-label"><small>${c.id}</small><b>${c.chinese}</b><i lang="en">${c.english}</i></span>
      </button></li>`).join('')}</ul>`;
  reflection.innerHTML = `
    <div class="museum-closing">
      <span class="museum-sigil" aria-hidden="true">ᛈ</span>
      <p class="museum-caption" lang="en">A moment of reflection</p>
      <h2>抽一張盧恩神諭卡</h2>
      <p>在心裡想定一件事，再翻牌閱讀符文與牌義。</p>
      <button class="museum-draw" data-draw>為此刻抽牌</button>
    </div>`;

  const rail = collection.querySelector('ul');
  const picker = collection.querySelector('select');
  const railButtons = [...collection.querySelectorAll('[data-rail]')];
  function updateRail() {
    railButtons[0].disabled = rail.scrollLeft < 2;
    railButtons[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  rail.addEventListener('scroll', updateRail, {passive: true});
  new ResizeObserver(updateRail).observe(rail);
  railButtons.forEach(button => button.addEventListener('click', () => {
    const stride = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    rail.scrollBy({left: stride * Math.max(1, Math.floor(rail.clientWidth / stride)) * Number(button.dataset.rail)});
  }));
  picker.addEventListener('change', () => {
    const index = cardIndex.get(picker.value);
    if (index !== undefined) openCard(index, false, picker);
    picker.value = '';
  });

  const dialog = document.createElement('dialog');
  dialog.className = 'museum-dialog';
  dialog.setAttribute('aria-labelledby','museum-title');
  dialog.innerHTML = `
    <button class="museum-close museum-round" aria-label="關閉牌卡閱讀"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="museum-view">
      <div class="museum-artwork">
        <button class="museum-flip"><span class="museum-faces"><img class="museum-face" width="580" height="967" alt=""><img class="museum-back" width="580" height="967" src="cards/back.webp" alt=""></span></button>
      </div>
      <div class="museum-scroll" role="region" aria-label="卡片內容" tabindex="0">
        <div class="museum-copy">
          <span class="museum-status" role="status"></span>
          <p class="museum-caption museum-count"></p><h2 id="museum-title"></h2>
          <p class="museum-latin" lang="en"></p>
          <p class="museum-before">在心裡想定一件事，準備好後翻開牌面。</p>
          <div class="museum-reading">
            <p class="museum-keywords"></p>
            <h3 class="museum-subhead">符文背景</h3><p class="museum-background"></p>
            <h3 class="museum-subhead">牌義解析</h3><p class="museum-interpretation"></p>
            <div class="museum-reversal"><h3 class="museum-subhead">逆位解讀</h3><p></p></div>
            <section class="museum-scholarship" aria-labelledby="museum-scholarship-title">
              <h3 class="museum-subhead" id="museum-scholarship-title">符文考據與古詩節譯</h3>
              <p class="museum-note"></p>
              <p class="museum-transliteration"></p>
              <p class="museum-verse-label"></p>
              <blockquote class="museum-verse"></blockquote>
              <p class="museum-references"><a class="museum-poem-source">詩文來源</a><a class="museum-script-source">符文字形與讀音研究</a></p>
              <p><a class="museum-related" hidden>延伸閱讀「石上之詩」</a></p>
            </section>
          </div>
          <button class="museum-reveal museum-draw">揭開此牌</button>
        </div>
      </div>
    </div>
    <div class="museum-paging"><button data-step="-1" aria-label="上一張">${chevron(false)}</button><button data-step="1" aria-label="下一張">${chevron(true)}</button></div>`;
  document.body.append(dialog);
  const el = selector => dialog.querySelector(selector);
  const scrollArea = el('.museum-scroll');
  const paging = el('.museum-paging');
  const flip = el('.museum-flip');
  const reveal = el('.museum-reveal');
  const poemSource = el('.museum-poem-source');
  const scriptSource = el('.museum-script-source');
  const related = el('.museum-related');
  let current = 0;
  let concealed = false;
  let lastDraw = -1;
  let opener;
  let returnFocus = true;
  function renderCard() {
    const card = cards[current];
    el('.museum-face').src = card.artwork;
    el('.museum-face').alt = concealed ? '' : card.description;
    flip.classList.toggle('turned', concealed);
    flip.setAttribute('aria-label', concealed ? '揭開此牌' : '翻看牌背');
    el('.museum-count').textContent = concealed ? 'Rune Oracle' : `第 ${card.id} 張，共 ${cards.length} 張`;
    el('#museum-title').textContent = concealed ? '此刻之牌' : card.chinese;
    el('.museum-latin').textContent = concealed ? '' : [card.rune,card.english].filter(Boolean).join('　');
    el('.museum-before').hidden = !concealed;
    el('.museum-reading').hidden = concealed;
    el('.museum-keywords').textContent = card.keywords.join(' · ');
    el('.museum-background').textContent = card.background;
    el('.museum-interpretation').textContent = card.interpretation;
    el('.museum-reversal').hidden = !card.reversed;
    el('.museum-reversal p').textContent = card.reversed ?? '';
    const study = card.scholarship;
    const isBlank = study.transliteration === '';
    el('.museum-transliteration').textContent = isBlank ? '' : `以拉丁字母記作 ${study.transliteration}`;
    el('.museum-transliteration').hidden = isBlank;
    el('.museum-verse-label').textContent = isBlank ? `${study.tradition} · 繁中節譯` : `${study.tradition}〈${study.name}〉 · 繁中節譯`;
    el('.museum-verse').textContent = study.verse;
    el('.museum-note').textContent = concealed ? '' : study.note;
    const poemUrl = study.tradition === '冰島符文詩' ? '#The_Icelandic_Rune_Poem' : '#The_Anglo-Saxon_Rune_Poem';
    poemSource.href = isBlank ? 'https://original.sacred-texts.com/neu/poe/poe04.htm' : `https://en.wikisource.org/wiki/Rune_poems${poemUrl}`;
    scriptSource.textContent = isBlank ? '現代盧恩占卜著作' : '符文字形與讀音研究';
    scriptSource.href = isBlank ? 'https://museumofwitchcraftandmagic.co.uk/library/4341-the-book-of-runes/' : 'https://lexlep.univie.ac.at/images/5/53/Salomon_2021b.pdf#page=3';
    related.hidden = !study.related;
    if (study.related) related.href = `#${study.related}`;
    reveal.hidden = !concealed;
    paging.hidden = concealed;
  }
  function openCard(index, hidden, trigger) {
    current = index;
    concealed = hidden;
    opener = trigger;
    returnFocus = true;
    el('.museum-status').textContent = '';
    renderCard();
    dialog.showModal();
    document.documentElement.classList.add('museum-open');
    scrollArea.scrollTop = 0;
    (hidden ? reveal : el('.museum-close')).focus({preventScroll: true});
  }
  function announceCard() {
    const card = cards[current];
    el('.museum-status').textContent = concealed ? '牌背' : `第 ${card.id} 張，${card.chinese} ${card.english}`;
  }
  function turnCard() {
    concealed = !concealed;
    renderCard();
    announceCard();
    scrollArea.scrollTop = 0;
    flip.focus({preventScroll: true});
  }
  function step(direction) {
    current = (current + direction + cards.length) % cards.length;
    renderCard();
    announceCard();
    scrollArea.scrollTop = 0;
    if (!paging.contains(document.activeElement)) el('.museum-close').focus({preventScroll: true});
  }
  related.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const exhibit = document.getElementById(cards[current].scholarship.related);
    returnFocus = false;
    dialog.close();
    document.documentElement.classList.remove('museum-open');
    exhibit.querySelector('h3').focus({preventScroll: true});
  });
  flip.addEventListener('click', turnCard);
  reveal.addEventListener('click', turnCard);
  el('.museum-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    document.documentElement.classList.remove('museum-open');
    if (returnFocus) opener?.focus({preventScroll: true});
    opener = undefined;
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) dialog.close();
    }
    const control = e.target.closest('[data-step]');
    if (control) step(Number(control.dataset.step));
  });
  dialog.addEventListener('keydown', e => {
    if (!concealed && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  document.addEventListener('click', e => {
    const target = e.target.closest('[data-card],[data-draw]');
    if (!target || dialog.open) return;
    if (target.hasAttribute('data-draw')) {
      const available = cards.map((_,i) => i).filter(i => i !== lastDraw);
      lastDraw = available[Math.floor(Math.random() * available.length)];
      openCard(lastDraw, true, target);
    } else {
      const index = cardIndex.get(target.dataset.card);
      if (index !== undefined) openCard(index, false, target);
    }
  });
})();
