(() => {
  const collection = document.getElementById('collection');
  const {cards, copy, assets} = galleryContent;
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
  dialog.setAttribute('aria-labelledby','museum-title');
  dialog.innerHTML = `
    <button class="museum-close museum-round" aria-label="${copy.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="museum-view">
      <div class="museum-artwork">
        <button class="museum-flip"><span class="museum-faces"><img class="museum-face" width="580" height="967" alt=""><img class="museum-back" width="580" height="967" src="${assets}cards/back.webp" alt=""></span></button>
        <span class="museum-status" id="museum-artwork-description"></span>
      </div>
      <div class="museum-scroll" role="region" aria-label="${copy.reading}" tabindex="0">
        <div class="museum-copy">
          <span class="museum-status" role="status"></span>
          <p class="museum-caption museum-count"></p><h2 id="museum-title"></h2>
          <p class="museum-latin"></p>
          <p class="museum-before">${copy.before}</p>
          <div class="museum-reading">
            <p class="museum-keywords"></p>
            <h3 class="museum-subhead">${copy.upright}</h3><p class="museum-upright"></p>
            <h3 class="museum-subhead">${copy.meaning}</h3><div class="museum-meaning"></div>
            <div class="museum-reversal"><h3 class="museum-subhead">${copy.reversed}</h3><p></p></div>
            <section class="museum-correspondences" aria-labelledby="museum-correspondences-title">
              <h3 class="museum-subhead" id="museum-correspondences-title">${copy.attributes}</h3>
              <dl></dl>
            </section>
          </div>
          <button class="museum-reveal museum-draw">${copy.show}</button>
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
  let current = 0;
  let concealed = false;
  let lastDraw = -1;
  let opener;
  function renderCard() {
    const card = cards[current];
    el('.museum-face').src = assets + card.artwork;
    el('#museum-artwork-description').textContent = concealed ? '' : card.artworkDescription;
    if (concealed) flip.removeAttribute('aria-describedby');
    else flip.setAttribute('aria-describedby', 'museum-artwork-description');
    flip.classList.toggle('turned', concealed);
    flip.setAttribute('aria-label', concealed ? copy.show : copy.hide);
    el('.museum-count').textContent = concealed ? copy.brand : copy.count.replace('{id}', card.id).replace('{total}', cards.length);
    el('#museum-title').textContent = concealed ? copy.unrevealed : card.name;
    el('.museum-latin').textContent = concealed ? '' : [card.rune, card.runeName].filter(Boolean).join('　');
    el('.museum-before').hidden = !concealed;
    el('.museum-reading').hidden = concealed;
    el('.museum-keywords').textContent = card.keywords.join(' · ');
    el('.museum-upright').textContent = card.divination.upright;
    const paragraphs = card.divination.meaning.split(/\n\s*\n/).map(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    });
    el('.museum-meaning').replaceChildren(...paragraphs);
    el('.museum-reversal').hidden = !card.divination.reversed;
    el('.museum-reversal p').textContent = card.divination.reversed ?? '';
    const attributes = Object.entries(card.attributes);
    el('.museum-correspondences').hidden = attributes.length === 0;
    el('.museum-correspondences dl').replaceChildren(...attributes.map(([key, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      term.textContent = copy[key];
      definition.textContent = value;
      row.append(term, definition);
      return row;
    }));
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
  flip.addEventListener('click', turnCard);
  reveal.addEventListener('click', turnCard);
  el('.museum-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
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
      const available = cards.map((_,i) => i).filter(i => i !== lastDraw);
      lastDraw = available[Math.floor(Math.random() * available.length)];
      openCard(lastDraw, true, target);
    } else {
      const index = cardIndex.get(target.dataset.card);
      if (index === undefined) return;
      e.preventDefault();
      openCard(index, false, target);
    }
  });
})();
