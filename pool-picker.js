function bindPoolPicker(trigger, caption, listbox, groups) {
  const options = [];
  for (const [label, entries] of groups) {
    if (!entries.length) continue;
    const group = document.createElement('div');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const heading = document.createElement('div');
    heading.className = 'pool-option-group';
    heading.textContent = label;
    heading.setAttribute('aria-hidden', 'true');
    group.append(heading);
    for (const pool of entries) {
      const option = document.createElement('div');
      option.id = 'pool-option-' + pool.id;
      option.className = 'pool-option';
      option.dataset.pool = pool.id;
      option.dataset.title = pool.title || pool.name;
      option.setAttribute('role', 'option');
      option.textContent = pool.name || pool.title;
      group.append(option);
      options.push(option);
    }
    listbox.append(group);
  }

  const viewport = window.visualViewport;
  const selectedIndex = () => options.findIndex(option => option.dataset.pool === trigger.value);
  let activeIndex = -1;

  function updateSelection() {
    const selected = selectedIndex();
    caption.textContent = options[selected].dataset.title;
    for (const [index, option] of options.entries()) {
      option.setAttribute('aria-selected', String(index === selected));
    }
  }

  function placeListbox() {
    if (listbox.hidden) return;
    const anchor = trigger.getBoundingClientRect();
    const edge = 8;
    const gap = 6;
    const topEdge = (viewport?.offsetTop ?? 0) + edge;
    const bottomEdge = (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight) - edge;
    if (anchor.bottom < topEdge || anchor.top > bottomEdge) {
      close();
      return;
    }
    const roomBelow = bottomEdge - anchor.bottom - gap;
    const roomAbove = anchor.top - gap - topEdge;
    const desired = Math.min(376, listbox.scrollHeight + 2);
    const placeAbove = roomBelow < Math.min(220, desired) && roomAbove > roomBelow;
    listbox.style.left = anchor.left + 'px';
    listbox.style.width = anchor.width + 'px';
    listbox.style.maxHeight = Math.max(0, Math.min(desired, placeAbove ? roomAbove : roomBelow)) + 'px';
    // Keep the trigger outside the options so the opening press cannot select a row.
    const top = placeAbove ? anchor.top - gap - listbox.offsetHeight : anchor.bottom + gap;
    listbox.style.top = top + 'px';
  }

  function highlight(index) {
    options[activeIndex]?.classList.remove('is-active');
    activeIndex = Math.max(0, Math.min(options.length - 1, index));
    const option = options[activeIndex];
    option.classList.add('is-active');
    listbox.setAttribute('aria-activedescendant', option.id);
    const bounds = listbox.getBoundingClientRect();
    const row = option.getBoundingClientRect();
    if (row.top < bounds.top) listbox.scrollTop -= bounds.top - row.top + 5;
    if (row.bottom > bounds.bottom) listbox.scrollTop += row.bottom - bounds.bottom + 5;
  }

  function open() {
    listbox.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    placeListbox();
    if (listbox.hidden) return;
    highlight(selectedIndex());
    listbox.focus({preventScroll: true});
  }

  function close(restoreFocus = false) {
    if (listbox.hidden) return;
    listbox.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    listbox.removeAttribute('aria-activedescendant');
    options[activeIndex]?.classList.remove('is-active');
    activeIndex = -1;
    if (restoreFocus) trigger.focus({preventScroll: true});
  }

  function choose(option) {
    const value = option.dataset.pool;
    close(true);
    if (value === trigger.value) return;
    trigger.value = value;
    trigger.dispatchEvent(new Event('change', {bubbles: true}));
  }

  trigger.addEventListener('change', updateSelection);
  trigger.addEventListener('click', () => {
    if (listbox.hidden) open();
    else close();
  });
  trigger.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    open();
  });
  listbox.addEventListener('click', event => {
    const option = event.target.closest('[role="option"]');
    if (option) choose(option);
  });
  listbox.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowDown': highlight(activeIndex + 1); break;
      case 'ArrowUp': highlight(activeIndex - 1); break;
      case 'Home': highlight(0); break;
      case 'End': highlight(options.length - 1); break;
      case 'Enter':
      case ' ':
        if (!event.repeat) choose(options[activeIndex]);
        break;
      case 'Tab': close(true); return;
      case 'Escape': close(true); break;
      default: return;
    }
    event.preventDefault();
  });
  listbox.addEventListener('focusout', event => {
    if (event.relatedTarget && !listbox.contains(event.relatedTarget) && event.relatedTarget !== trigger) close();
  });
  document.addEventListener('pointerdown', event => {
    if (!listbox.contains(event.target) && !trigger.contains(event.target)) close();
  });
  window.addEventListener('resize', placeListbox);
  window.addEventListener('scroll', placeListbox, {passive: true});
  viewport?.addEventListener('resize', placeListbox);
  viewport?.addEventListener('scroll', placeListbox);
  updateSelection();
}
