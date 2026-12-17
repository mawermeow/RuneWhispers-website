(() => {
  const collection = document.getElementById('collection');
  const {cards, birthRunes = [], copy, assets} = galleryContent;
  const cardIndex = new Map(cards.map((card, index) => [card.id, index]));
  const chevron = (right) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${right ? 'm9 5 7 7-7 7' : 'm15 5-7 7 7 7'}"/></svg>`;
  const cardLabel = card => copy.cardLabel.replace('{id}', card.id).replace('{name}', card.name).replace('{rune}', card.runeName);
  collection.querySelector('.museum-tools').hidden = false;
  document.querySelectorAll('[data-card], [data-draw]').forEach(control => {
    control.setAttribute('aria-haspopup', 'dialog');
  });

  const rail = collection.querySelector('ul');
  const picker = collection.querySelector('select');
  const railButtons = [...collection.querySelectorAll('[data-rail]')];
  function updateRail() {
    railButtons[0].disabled = rail.scrollLeft < 2;
    railButtons[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  rail.addEventListener('scroll', updateRail, {passive: true});
  updateRail();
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
  dialog.setAttribute('aria-labelledby', 'museum-title');
  dialog.innerHTML = `
    <button class="museum-close museum-round" aria-label="${copy.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="museum-view">
      <div class="museum-artwork">
        <div class="museum-aura" aria-hidden="true"></div>
        <button class="museum-flip" type="button">
          <span class="museum-faces">
            <img class="museum-face" width="580" height="967" alt="">
            <span class="museum-motion" aria-hidden="true" hidden>
              <video preload="auto" muted playsinline width="540" height="900"></video>
              <img class="museum-motion-frame" alt="" width="540" height="900">
              <img class="museum-motion-text" alt="" width="540" height="900">
            </span>
            <img class="museum-back" width="580" height="967" src="${assets}cards/back.webp" alt="">
          </span>
        </button>
        <span class="museum-status" id="museum-artwork-description"></span>
      </div>
      <div class="museum-scroll" role="region" aria-label="${copy.reading}" tabindex="0">
        <div class="museum-copy">
          <span class="museum-status" role="status"></span>
          <span class="museum-ritual-sigil" aria-hidden="true">✧</span>
          <p class="museum-caption museum-count"></p><h2 id="museum-title"></h2>
          <p class="museum-latin"></p>
          <p class="museum-before">${copy.before}</p>
          <div class="museum-reading">
            <div class="museum-kw-pills"></div>

            <section class="museum-detail-box">
              <h3 class="museum-box-title"><span aria-hidden="true">✦</span> ${copy.divinationSection}</h3>
              <div class="museum-labeled-block is-highlight">
                <span class="museum-block-label">${copy.upright}</span>
                <p class="museum-upright"></p>
              </div>
              <div class="museum-labeled-block museum-reversal">
                <span class="museum-block-label">${copy.reversed}</span>
                <p></p>
              </div>
              <div class="museum-meaning-wrap">
                <span class="museum-block-label">${copy.meaning}</span>
                <p class="museum-meaning-teaser"></p>
              </div>
            </section>

            <section class="museum-detail-box museum-correspondences" aria-labelledby="museum-correspondences-title">
              <h3 class="museum-box-title" id="museum-correspondences-title"><span aria-hidden="true">◇</span> ${copy.attributes}</h3>
              <dl class="museum-attr-grid"></dl>
            </section>

            <section class="museum-detail-box museum-talisman">
              <h3 class="museum-box-title"><span aria-hidden="true">🛡</span> ${copy.talismanSection}</h3>
              <p class="museum-talisman-teaser"></p>
              <p class="museum-locked-note"><span aria-hidden="true">🔒</span> ${copy.talismanLocked}</p>
            </section>

            <section class="museum-detail-box museum-lore">
              <h3 class="museum-box-title"><span aria-hidden="true">📖</span> ${copy.loreSection}</h3>
              <p class="museum-story-badge" hidden></p>
              <p class="museum-lore-teaser"></p>
              <p class="museum-locked-note"><span aria-hidden="true">🔒</span> ${copy.loreLocked}</p>
            </section>

            <div class="app-teaser-cta is-compact">
              <img src="${assets}artwork/miya-icon-a2.webp" width="40" height="40" loading="lazy" alt="">
              <div class="app-teaser-text">
                <strong>${copy.modalCtaTitle}</strong>
                <p>${copy.modalCtaBody}</p>
              </div>
              <a class="app-teaser-btn museum-to-app" href="#app-experience">${copy.modalCtaAction}</a>
            </div>
          </div>
          <button class="museum-reveal museum-draw"><span aria-hidden="true">✧</span> ${copy.show}</button>
        </div>
      </div>
    </div>
    <div class="museum-paging"><button data-step="-1" aria-label="${copy.previous}">${chevron(false)}</button><button data-step="1" aria-label="${copy.next}">${chevron(true)}</button></div>`;
  document.body.append(dialog);
  const el = selector => dialog.querySelector(selector);
  const scrollArea = el('.museum-scroll');
  const paging = el('.museum-paging');
  const flip = el('.museum-flip');
  const reveal = el('.museum-reveal');
  const motion = el('.museum-motion');
  const video = motion.querySelector('video');
  const frame = el('.museum-motion-frame');
  const motionText = el('.museum-motion-text');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const motionAssets = `${assets}cards/motion`;
  const language = document.documentElement.lang;
  let playback = null;
  let current = 0;
  let concealed = false;
  let lastDraw = -1;
  let opener;

  function stopMotion() {
    if (!playback) return;
    playback = null;
    motion.hidden = true;
    video.pause();
    video.removeAttribute('src');
    video.load();
    frame.removeAttribute('src');
    motionText.removeAttribute('src');
  }

  async function startMotion() {
    if (concealed || !dialog.open || reduceMotion.matches) return;
    const id = cards[current].id;
    const request = {};
    playback = request;
    frame.src = `${motionAssets}/frame/${id}.webp`;
    motionText.src = `${motionAssets}/text/${language}/${id}.webp`;
    video.muted = true;
    video.src = `${motionAssets}/video/${id}.mp4?v=2`;
    try {
      await Promise.all([frame.decode(), motionText.decode()]);
      if (playback !== request || !dialog.open) return;
      await video.play();
      if (playback === request && dialog.open) motion.hidden = false;
    } catch {
      if (playback === request) stopMotion();
    }
  }
  video.addEventListener('error', () => {
    if (video.error) stopMotion();
  });
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) stopMotion();
  });

  function renderCard() {
    stopMotion();
    const card = cards[current];
    el('.museum-face').src = assets + card.artwork;
    el('#museum-artwork-description').textContent = concealed ? '' : card.artworkDescription;
    if (concealed) flip.removeAttribute('aria-describedby');
    else flip.setAttribute('aria-describedby', 'museum-artwork-description');
    dialog.classList.toggle('is-concealed', concealed);
    flip.classList.toggle('turned', concealed);
    flip.setAttribute('aria-label', concealed ? copy.show : copy.hide);
    el('.museum-count').textContent = concealed ? copy.brand : copy.count.replace('{id}', card.id).replace('{total}', cards.length);
    el('#museum-title').textContent = concealed ? copy.unrevealed : card.name;
    el('.museum-latin').textContent = concealed ? '' : [card.rune || '○', card.runeName].filter(Boolean).join('　');
    el('.museum-latin').hidden = concealed;
    el('.museum-before').hidden = !concealed;
    el('.museum-reading').hidden = concealed;

    el('.museum-kw-pills').replaceChildren(...card.keywords.map(kw => {
      const span = document.createElement('span');
      span.className = 'museum-kw-pill';
      span.textContent = kw;
      return span;
    }));

    el('.museum-upright').textContent = card.divination.upright;
    el('.museum-meaning-teaser').textContent = card.divination.meaning;
    el('.museum-reversal').hidden = !card.divination.reversed;
    el('.museum-reversal p').textContent = card.divination.reversed ?? '';

    const attributes = Object.entries(card.attributes);
    el('.museum-correspondences').hidden = attributes.length === 0;
    el('.museum-correspondences dl').replaceChildren(...attributes.map(([key, value]) => {
      const row = document.createElement('div');
      row.className = 'museum-attr-pill';
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      term.textContent = copy[key];
      definition.textContent = value;
      row.append(term, definition);
      return row;
    }));

    if (card.talisman && card.talisman.power) {
      el('.museum-talisman').hidden = false;
      el('.museum-talisman-teaser').textContent = card.talisman.power;
    } else {
      el('.museum-talisman').hidden = true;
    }

    if (card.lore && (card.lore.teaser || card.lore.storyTitle)) {
      el('.museum-lore').hidden = false;
      const badge = el('.museum-story-badge');
      if (card.lore.storyTitle) {
        badge.hidden = false;
        badge.textContent = card.lore.storyTitle;
      } else {
        badge.hidden = true;
      }
      el('.museum-lore-teaser').textContent = card.lore.teaser;
    } else {
      el('.museum-lore').hidden = true;
    }

    reveal.hidden = !concealed;
    paging.hidden = concealed;
  }

  function openCard(index, hidden, trigger) {
    current = index;
    concealed = hidden;
    opener = trigger;
    el('[role=status]').textContent = '';
    renderCard();
    dialog.showModal();
    startMotion();
    document.documentElement.classList.add('museum-open');
    scrollArea.scrollTop = 0;
    (hidden ? reveal : el('.museum-close')).focus({preventScroll: true});
  }
  function announceCard() {
    const card = cards[current];
    el('[role=status]').textContent = concealed ? copy.back : cardLabel(card);
  }
  function turnCard() {
    concealed = !concealed;
    renderCard();
    startMotion();
    announceCard();
    scrollArea.scrollTop = 0;
    flip.focus({preventScroll: true});
  }
  function step(direction) {
    current = (current + direction + cards.length) % cards.length;
    renderCard();
    startMotion();
    announceCard();
    scrollArea.scrollTop = 0;
    if (!paging.contains(document.activeElement)) el('.museum-close').focus({preventScroll: true});
  }
  flip.addEventListener('click', turnCard);
  reveal.addEventListener('click', turnCard);
  el('.museum-close').addEventListener('click', () => dialog.close());
  el('.museum-to-app').addEventListener('click', () => {
    opener = undefined;
    dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    stopMotion();
    document.documentElement.classList.remove('museum-open');
    opener?.focus({preventScroll: true});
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
    if (!target || dialog.open || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (target.hasAttribute('data-draw')) {
      const available = cards.map((_, i) => i).filter(i => i !== lastDraw);
      lastDraw = available[Math.floor(Math.random() * available.length)];
      openCard(lastDraw, true, target);
    } else {
      const index = cardIndex.get(target.dataset.card);
      if (index === undefined) return;
      e.preventDefault();
      openCard(index, false, target);
    }
  });

  // Birth Rune interactive teaser
  const monthSelect = document.getElementById('birth-month');
  const daySelect = document.getElementById('birth-day');
  if (monthSelect && daySelect && birthRunes.length > 0) {
    const daysPerMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const traitLabels = [copy.traitPersonality, copy.traitWork, copy.traitLove, copy.traitSocial];
    const traitButtons = [...document.querySelectorAll('#birth-rune [data-trait]')];
    const birthFace = document.getElementById('birth-face');
    const birthSymbol = document.getElementById('birth-symbol');
    const birthName = document.getElementById('birth-name');
    const birthRange = document.getElementById('birth-range');
    const birthExcerpt = document.getElementById('birth-excerpt');
    const birthOpenBtn = document.getElementById('birth-open-card');
    let activeTrait = 0;
    let activeBirthRune = birthRunes[0];

    for (let m = 1; m <= 12; m++) {
      const opt = document.createElement('option');
      opt.value = String(m);
      opt.textContent = copy.birthMonthFormat.replace('{m}', m);
      monthSelect.append(opt);
    }

    function populateDays(month, preferredDay) {
      const maxDay = daysPerMonth[month - 1] || 31;
      const selected = Math.min(preferredDay, maxDay);
      daySelect.replaceChildren();
      for (let d = 1; d <= maxDay; d++) {
        const opt = document.createElement('option');
        opt.value = String(d);
        opt.textContent = copy.birthDayFormat.replace('{d}', d);
        if (d === selected) opt.selected = true;
        daySelect.append(opt);
      }
    }

    function findBirthRune(month, day) {
      const target = month * 100 + day;
      return birthRunes.find(br => {
        const start = br.dateRange.startMonth * 100 + br.dateRange.startDay;
        const end = br.dateRange.endMonth * 100 + br.dateRange.endDay;
        return start <= end ? (target >= start && target <= end) : (target >= start || target <= end);
      }) || birthRunes[0];
    }

    function renderBirthTrait() {
      traitButtons.forEach((btn, idx) => {
        btn.setAttribute('aria-selected', idx === activeTrait ? 'true' : 'false');
      });
      if (activeTrait === 0) {
        birthExcerpt.classList.remove('is-locked');
        birthExcerpt.textContent = activeBirthRune.personalityTeaser;
      } else {
        birthExcerpt.classList.add('is-locked');
        birthExcerpt.textContent = `🔒 ${copy.birthLockedNotice.replace('{trait}', traitLabels[activeTrait])}`;
      }
    }

    function updateBirthRune() {
      const m = Number(monthSelect.value);
      const d = Number(daySelect.value);
      activeBirthRune = findBirthRune(m, d);
      birthFace.src = assets + activeBirthRune.artwork;
      birthFace.alt = `${activeBirthRune.name} · ${activeBirthRune.runeName}`;
      birthSymbol.textContent = activeBirthRune.rune;
      birthName.textContent = `${copy.birthPrefix} · ${activeBirthRune.name}`;
      birthRange.textContent = `${activeBirthRune.runeName} · ${activeBirthRune.dateRangeText}`;
      renderBirthTrait();
    }

    const today = new Date();
    const initMonth = today.getMonth() + 1;
    const initDay = today.getDate();
    monthSelect.value = String(initMonth);
    populateDays(initMonth, initDay);
    updateBirthRune();

    monthSelect.addEventListener('change', () => {
      populateDays(Number(monthSelect.value), Number(daySelect.value) || 1);
      activeTrait = 0;
      updateBirthRune();
    });
    daySelect.addEventListener('change', () => {
      activeTrait = 0;
      updateBirthRune();
    });
    traitButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        activeTrait = Number(btn.dataset.trait);
        renderBirthTrait();
      });
    });
    birthOpenBtn.addEventListener('click', () => {
      const idx = cardIndex.get(activeBirthRune.id);
      if (idx !== undefined) openCard(idx, false, birthOpenBtn);
    });
  }
})();
