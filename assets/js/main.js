(() => {
  'use strict';

  document.documentElement.classList.add('js');
  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  const header = document.querySelector('#cabecalho');
  if (header) {
    const nav = header.querySelector('nav');
    const toggle = header.querySelector('.menu-toggle');
    const progress = header.querySelector('.reading-progress');
    const navLinks = [...nav.querySelectorAll('a[href^="#"]')];

    const setMenu = open => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };

    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || !nav.classList.contains('is-open')) return;
      setMenu(false);
      if (link.hash) {
        const target = document.getElementById(link.hash.slice(1));
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('pointerdown', event => {
      if (!header.contains(event.target)) setMenu(false);
    });
    matchMedia('(min-width: 1001px)').addEventListener('change', () => setMenu(false));

    let scheduled = false;
    const updateHeader = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 65);
      const pageHeight = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${pageHeight > 0 ? y / pageHeight : 0})`;
      let active = navLinks[0];
      for (const link of navLinks.slice(1)) {
        const section = document.querySelector(link.hash);
        if (section && section.getBoundingClientRect().top < 156) active = link;
      }
      for (const link of navLinks) {
        if (link === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
      scheduled = false;
    };
    const scheduleUpdate = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(updateHeader);
    };
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    updateHeader();
  }

  document.querySelectorAll('[data-tabs]').forEach(widget => {
    const tablist = widget.querySelector('[data-tablist]');
    const tabs = [...tablist.querySelectorAll('[data-tab]')];
    const panels = [...widget.querySelectorAll('[data-panel]')];
    tablist.setAttribute('role', 'tablist');

    const syncOrientation = () => {
      const timeline = tablist.classList.contains('phase-options');
      const vertical = !timeline || matchMedia('(max-width: 530px)').matches;
      tablist.setAttribute('aria-orientation', vertical ? 'vertical' : 'horizontal');
    };
    syncOrientation();
    window.addEventListener('resize', syncOrientation);

    const activate = (index, focus = false) => {
      tabs.forEach((tab, position) => {
        const isActive = index === position;
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        panels[position].hidden = !isActive;
        panels[position].classList.toggle('panel-enter', isActive);
      });
      if (focus) tabs[index].focus();
    };

    tabs.forEach((tab, index) => {
      const panel = panels[index];
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.addEventListener('click', event => {
        event.preventDefault();
        activate(index);
      });
      tab.addEventListener('keydown', event => {
        const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
        const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
        const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
        const actions = {
          [nextKey]: (index + 1) % tabs.length,
          [previousKey]: (index + tabs.length - 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
          ' ': index
        };
        if (!(event.key in actions)) return;
        event.preventDefault();
        activate(actions[event.key], true);
      });
    });
    const initial = panels.findIndex(panel => '#' + panel.id === location.hash);
    activate(Math.max(0, initial));
  });

  document.querySelectorAll('[data-dialog]').forEach(summary => {
    const dialog = document.getElementById(summary.dataset.dialog);
    if (typeof dialog?.showModal !== 'function') return;
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = summary.className;
    trigger.innerHTML = summary.innerHTML;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    const details = summary.parentElement;
    details.before(trigger);
    details.hidden = true;
    trigger.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const slides = [...carousel.querySelectorAll('[data-slide]')];
    const controls = carousel.querySelector('.review-controls');
    const status = controls.querySelector('[data-slide-status]');
    let index = 0;
    controls.hidden = false;
    carousel.setAttribute('role', 'region');

    const show = offset => {
      index = (index + offset + slides.length) % slides.length;
      slides.forEach((slide, position) => {
        slide.hidden = position !== index;
        slide.classList.toggle('panel-enter', position === index);
      });
      status.textContent = `${index + 1} de ${slides.length}`;
    };
    controls.querySelector('[data-prev]').addEventListener('click', () => show(-1));
    controls.querySelector('[data-next]').addEventListener('click', () => show(1));
    carousel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        show(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    show(0);
  });

  const mapButton = document.querySelector('[data-load-map]');
  if (mapButton) {
    mapButton.hidden = false;
    mapButton.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.title = 'Mapa da região do atendimento em Campo Grande, Rio de Janeiro';
      frame.width = '480';
      frame.height = '265';
      frame.referrerPolicy = 'no-referrer';
      frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent('Av. Maria Teresa, Campo Grande, Rio de Janeiro - RJ, 23050-160') + '&output=embed';
      mapButton.closest('[data-map]').append(frame);
      mapButton.hidden = true;
      frame.focus();
    }, { once: true });
  }
})();
