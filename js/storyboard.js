(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const headerOffset = () => (header?.getBoundingClientRect().height || 0) + 18;
  const gsapReady = !!(window.gsap && window.ScrollTrigger);
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    try {
      lenis = new window.Lenis({
        duration: 1.12,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.05,
        lerp: 0.085,
        anchors: false,
        autoRaf: false
      });
      window.__hldlnqLenis = lenis;
      if (gsapReady) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    } catch (error) {
      console.warn('Lenis initialization failed; native scrolling remains enabled.', error);
      lenis = null;
    }
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    event.preventDefault();
    event.stopImmediatePropagation();

    const isHome = link.classList.contains('brand') || link.classList.contains('back-top') || href === '#top';
    const target = isHome ? null : document.querySelector(href);
    if (isHome) {
      if (lenis) lenis.scrollTo(0, { duration: 1.15, force: true });
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      history.replaceState(null, '', location.pathname + location.search);
      return;
    }
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -headerOffset(), duration: 1.05, lock: true });
    else {
      const y = target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (target.matches('section')) history.replaceState(null, '', href);
    document.querySelector('.primary-nav')?.classList.remove('is-open');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }, true);

  const locale = () => document.documentElement.lang === 'en' ? 'en' : 'ru';
  const localeValue = (node, stem) => node?.dataset?.[`${stem}${locale() === 'en' ? 'En' : 'Ru'}`] || '';
  function initStoryModules() {
    document.querySelectorAll('[data-story-module]:not([data-story-module="projects"])').forEach((module) => {
      const choices = [...module.querySelectorAll('[data-module-choice]')];
      const title = module.querySelector('[data-detail-title]');
      const copy = module.querySelector('[data-detail-copy]');
      const tags = module.querySelector('[data-detail-tags]');
      const path = module.querySelector('.story-terminal-command');
      const footer = module.querySelector('[data-detail-footer-ru]');
      if (!choices.length || !title || !copy || !tags) return;
      let active = choices.find((button) => button.dataset.moduleChoice === 'identity' || button.dataset.moduleChoice === 'network' || button.dataset.moduleChoice === 'academic') || choices[0];

      const render = (button, animate = true) => {
        if (!button) return;
        active = button;
        choices.forEach((item) => {
          const selected = item === button;
          item.classList.toggle('is-active', selected);
          item.setAttribute('aria-pressed', String(selected));
          const hint = item.querySelector('[data-choice-hint]');
          if (hint) hint.textContent = localeValue(item, 'detailHint');
        });
        const update = () => {
          title.textContent = localeValue(button, 'detailTitle');
          copy.textContent = localeValue(button, 'detailCopy');
          if (path) path.textContent = button.querySelector('.story-choice-main b')?.textContent || 'inspect';
          const tagValues = localeValue(button, 'detailTags').split('|').map((value) => value.trim()).filter(Boolean);
          tags.replaceChildren(...tagValues.map((value) => {
            const node = document.createElement('span');
            node.textContent = value;
            return node;
          }));
          if (footer) footer.textContent = localeValue(footer, 'detailFooter');
        };
        if (animate && !reduceMotion) {
          const pane = module.querySelector('.story-detail-content');
          pane?.classList.add('is-changing');
          window.setTimeout(() => {
            update();
            requestAnimationFrame(() => pane?.classList.remove('is-changing'));
          }, 115);
        } else update();
      };
      choices.forEach((button) => button.addEventListener('click', () => render(button)));
      module.__renderStory = () => render(active, false);
      render(active, false);
    });
  }
  function initProjectShowcase() {
    const showcase = document.querySelector('[data-project-showcase]');
    const root = document.querySelector('.project-cases');
    if (!showcase || !root) return;
    const filters = [...showcase.querySelectorAll('[data-project-filter]')];
    let activeFilter = showcase.dataset.activeFilter || 'all';

    const applyFilter = (filter = activeFilter) => {
      activeFilter = filter;
      showcase.dataset.activeFilter = filter;
      const cards = [...root.querySelectorAll('.case-project')];
      cards.forEach((card, index) => {
        const visible = filter === 'all' || card.dataset.projectCategory === filter;
        card.hidden = !visible;
        card.classList.toggle('case-project-visible', visible);
        if (visible && !reduceMotion) {
          card.classList.remove('case-project-enter');
          void card.offsetWidth;
          card.classList.add('case-project-enter');
        }
      });
      filters.forEach((button) => {
        const selected = button.dataset.projectFilter === filter;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    };

    filters.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.projectFilter)));
    window.addEventListener('portfolio:projects-rendered', () => applyFilter(activeFilter));
    applyFilter(activeFilter);
  }
  function initContactWorkbench() {
    const module = document.querySelector('[data-contact-workbench]');
    if (!module) return;
    const list = module.querySelector('.contact-command-list');
    const sources = [...document.querySelectorAll('.contact-links [data-contact-social]:not([hidden])')];
    const title = module.querySelector('[data-contact-title]');
    const copy = module.querySelector('[data-contact-copy]');
    const handle = module.querySelector('[data-contact-handle]');
    const mark = module.querySelector('[data-contact-brand-mark]');
    const eyebrow = module.querySelector('[data-contact-eyebrow]');
    const action = module.querySelector('[data-contact-action]');
    const terminalStatus = module.querySelector('[data-contact-terminal-status]');
    const detailStatus = module.querySelector('[data-contact-detail-status]');
    if (!list || !sources.length) {
      if (list) list.innerHTML = '<p class="contact-empty">No public contact channels configured.</p>';
      return;
    }

    const descriptions = {
      github: {
        ru: 'Публичный профиль для просмотра кода, учебных репозиториев и проектов. Перейдите по ссылке, чтобы открыть GitHub.',
        en: 'Public profile for code, learning repositories, and project work. Follow the link to open GitHub.'
      },
      linkedin: {
        ru: 'Профессиональный профиль и канал для делового общения. Перейдите по ссылке, чтобы открыть LinkedIn.',
        en: 'Professional profile and a channel for career-related conversations. Follow the link to open LinkedIn.'
      },
      telegram: {
        ru: 'Прямой канал для сообщений и быстрой связи. Перейдите по ссылке, чтобы написать в Telegram.',
        en: 'A direct channel for messages and quick contact. Follow the link to message me on Telegram.'
      },
      instagram: {
        ru: 'Личный профиль в Instagram. Перейдите по ссылке, чтобы открыть страницу.',
        en: 'Personal Instagram profile. Follow the link to open the page.'
      },
      email: {
        ru: 'Свяжитесь со мной по электронной почте. Нажатие откроет новое письмо в почтовом приложении.',
        en: 'Reach me by email. Selecting the link opens a new message in your default mail application.'
      }
    };
    const labels = {
      ru: { open: 'Открыть канал', status: 'КАНАЛ ГОТОВ', selected: 'КАНАЛЫ ДОСТУПНЫ' },
      en: { open: 'Open channel', status: 'CHANNEL READY', selected: 'CHANNELS AVAILABLE' }
    };
    const short = { github: 'GH', linkedin: 'in', telegram: 'TG', instagram: 'IG', email: '@' };
    const entries = sources.map((source, index) => {
      const key = source.dataset.contactSocial;
      const name = source.querySelector('strong')?.textContent?.trim() || key;
      const meta = source.querySelector('small')?.textContent?.trim() || 'CONTACT';
      const value = source.querySelector('[data-contact-value]')?.textContent?.trim() || '';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'story-choice contact-choice';
      button.setAttribute('aria-pressed', 'false');
      button.innerHTML = `<span class="story-choice-index">${String(index + 1).padStart(2, '0')}</span><span class="contact-choice-brand" aria-hidden="true">${short[key] || '↗'}</span><span class="story-choice-main"><b></b><small></small></span><span class="story-choice-arrow" aria-hidden="true">↗</span>`;
      const strong = document.createElement('b');
      strong.textContent = `${key} --connect`;
      const small = button.querySelector('small');
      small.textContent = value || meta;
      button.querySelector('b').replaceWith(strong);
      button.setAttribute('aria-label', `${locale() === 'ru' ? 'Открыть канал' : 'Open channel'}: ${name}`);
      list.append(button);
      const entry = { key, name, meta, value, source, button };
      button.addEventListener('click', () => render(entry));
      return entry;
    });

    let activeEntry = null;
    function render(entry) {
      if (!entry) return;
      activeEntry = entry;
      entries.forEach((item) => {
        const active = item === entry;
        item.button.classList.toggle('is-active', active);
        item.button.setAttribute('aria-pressed', String(active));
      });
      const lang = locale();
      const word = labels[lang];
      const iconLabel = short[entry.key] || '↗';
      const currentMeta = entry.source.querySelector('small')?.textContent?.trim() || entry.meta;
      entry.button.setAttribute('aria-label', `${lang === 'ru' ? 'Открыть канал' : 'Open channel'}: ${entry.name}`);
      if (mark) mark.textContent = iconLabel;
      if (title) title.textContent = entry.name;
      if (copy) copy.textContent = descriptions[entry.key]?.[lang] || (lang === 'ru' ? 'Откройте выбранный контактный канал.' : 'Open the selected contact channel.');
      if (handle) handle.textContent = entry.value;
      if (eyebrow) eyebrow.textContent = `${entry.key.toUpperCase()} / ${currentMeta}`;
      if (action) {
        action.href = entry.source.href;
        action.textContent = '';
        action.append(document.createTextNode(`${word.open} · ${entry.name} `));
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        action.append(arrow);
        if (entry.key === 'email') {
          action.removeAttribute('target');
          action.removeAttribute('rel');
        } else {
          action.target = '_blank';
          action.rel = 'noopener noreferrer';
        }
      }
      if (terminalStatus) terminalStatus.textContent = `${String(entries.indexOf(entry) + 1).padStart(2, '0')} / ${entries.length} SELECTED`;
      if (detailStatus) detailStatus.textContent = word.status;
    }

    const initiallySelected = entries.find((entry) => entry.key === 'github') || entries[0];
    module.__renderContact = () => render(activeEntry || initiallySelected);
    render(initiallySelected);
  }

  initStoryModules();
  const startProjectShowcase = () => {
    initProjectShowcase();
    window.ScrollTrigger?.refresh?.();
  };
  startProjectShowcase();
  window.addEventListener('portfolio:projects-rendered', () => window.ScrollTrigger?.refresh?.());
  initContactWorkbench();
  const localeObserver = new MutationObserver(() => {
    document.querySelectorAll('[data-story-module]:not([data-story-module="projects"])').forEach((module) => module.__renderStory?.());
    document.querySelector('[data-contact-workbench]')?.__renderContact?.();
  });
  localeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  if (!gsapReady) {
    document.querySelectorAll('[data-scene] > .container, .story-module').forEach((node) => node.classList.add('story-visible'));
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  if (reduceMotion) {
    gsap.set('[data-scene] > .container, .story-module', { clearProps: 'all' });
    return;
  }
  const backdrop = document.querySelector('.cinematic-backdrop');
  if (backdrop) {
    const wash = backdrop.querySelector('.cinematic-wash');
    const grid = backdrop.querySelector('.cinematic-grid');
    const sceneLayers = gsap.utils.toArray('.cinematic-scene');
    gsap.set([wash, grid], { autoAlpha: 0.2 });
    gsap.set(sceneLayers, { autoAlpha: 0 });
    const activateScene = (key) => {
      const active = backdrop.querySelector(`.scene-${key}`) || backdrop.querySelector('.scene-profile');
      gsap.to(sceneLayers, { autoAlpha: 0, duration: 0.72, ease: 'power2.out', overwrite: 'auto' });
      if (active) gsap.to(active, { autoAlpha: 1, duration: 1.0, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(wash, { autoAlpha: key === 'projects' || key === 'terminal' ? 0.3 : 0.2, duration: 0.8 });
    };
    activateScene('intro');
    gsap.utils.toArray('[data-scene]').forEach((section) => {
      const key = section.dataset.scene || 'profile';
      ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        end: 'bottom 28%',
        onEnter: () => activateScene(key),
        onEnterBack: () => activateScene(key)
      });
    });
    gsap.to(grid, {
      backgroundPosition: '0px 90px', ease: 'none',
      scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1 }
    });
  }
  gsap.utils.toArray('[data-scene]').forEach((section) => {
    const group = section.querySelectorAll('.section-heading, .about-layout, .university-layout, .expertise-grid, .terminal-layout, .experience-layout, .resume-panel, .resume-layout, .contact-layout');
    if (!group.length) return;
    gsap.fromTo(group, { y: 28, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.78, stagger: 0.075, ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 78%', toggleActions: 'play none none reverse' }
    });
  });

  gsap.utils.toArray('.story-module:not(.projects-workbench)').forEach((module) => {
    gsap.fromTo(module, { y: 24, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.72, ease: 'power2.out',
      scrollTrigger: { trigger: module, start: 'top 88%', toggleActions: 'play none none reverse' }
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
})();
