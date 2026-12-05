/* HLDLNQ-SEC interactive storyboard
 * Lenis handles smooth navigation, GSAP/ScrollTrigger drive the cinematic backdrop,
 * and each terminal/detail module remains interactive without either dependency.
 */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const headerOffset = () => (header?.getBoundingClientRect().height || 0) + 18;
  const gsapReady = !!(window.gsap && window.ScrollTrigger);
  let lenis = null;

  // Lenis is optional: native scrolling remains the fallback.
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

  // One navigation controller for header, footer, and in-page links.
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

  // Shared terminal -> detail-window behavior for profile, skills, and education.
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

  // Project workbench: the project list drives the right-side project window.
  function initProjectShowcase() {
    const showcase = document.querySelector('[data-project-showcase]');
    if (!showcase) return;
    const cards = [...showcase.querySelectorAll('.project-card')];
    const list = showcase.querySelector('.project-command-list');
    const stepsRoot = showcase.querySelector('#project-scroll-steps');
    const currentIndex = showcase.querySelector('[data-project-current-index]');
    const status = showcase.querySelector('[data-project-window-status]');
    const terminalStatus = showcase.querySelector('[data-project-terminal-status]');
    const previous = showcase.querySelector('[data-project-prev]');
    const next = showcase.querySelector('[data-project-next]');
    if (!cards.length || !list || !stepsRoot) return;

    const getText = (card, selector) => card.querySelector(selector)?.textContent?.trim() || '';
    const commands = cards.map((card, index) => {
      const title = getText(card, '.project-info h3');
      const summary = getText(card, '.project-info > p');
      const command = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `project-${index + 1}`;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'story-choice project-choice';
      button.dataset.projectSelect = String(index);
      button.setAttribute('aria-pressed', 'false');
      button.innerHTML = `<span class="story-choice-index">${String(index + 1).padStart(2, '0')}</span><span class="story-choice-main"><b></b><small></small></span><span class="story-choice-arrow" aria-hidden="true">↗</span>`;
      button.querySelector('b').textContent = command;
      button.querySelector('small').textContent = summary.length > 95 ? `${summary.slice(0, 92).trim()}…` : summary;
      button.setAttribute('aria-label', `Открыть проект ${index + 1}: ${title}`);
      button.addEventListener('click', () => navigateToProject(index));
      list.append(button);
      const step = document.createElement('div');
      step.className = 'project-scroll-step';
      step.dataset.projectStep = String(index);
      step.innerHTML = `<span>${String(index + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}</span>`;
      stepsRoot.append(step);
      card.dataset.projectIndex = String(index);
      card.hidden = true;
      return { button, step, title };
    });

    let activeIndex = 0;
    let pointerStartX = null;

    const render = (index) => {
      const safeIndex = Math.max(0, Math.min(cards.length - 1, Number(index) || 0));
      activeIndex = safeIndex;
      cards.forEach((card, i) => {
        const active = i === safeIndex;
        card.hidden = !active;
        card.classList.toggle('project-card-active', active);
        if (active) {
          card.classList.remove('project-card-enter');
          void card.offsetWidth;
          if (!reduceMotion) card.classList.add('project-card-enter');
        }
      });
      commands.forEach(({ button }, i) => {
        const active = i === safeIndex;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (currentIndex) currentIndex.textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
      if (status) status.textContent = `${commands[safeIndex].title.toUpperCase()} / OPEN`;
      if (terminalStatus) terminalStatus.textContent = `${String(safeIndex + 1).padStart(2, '0')} OF ${cards.length} PROJECTS SELECTED`;
      if (previous) previous.disabled = safeIndex === 0;
      if (next) next.disabled = safeIndex === cards.length - 1;
    };

    function scrollToStep(index) {
      const marker = commands[index]?.step;
      if (!marker) return;
      if (lenis) lenis.scrollTo(marker, { offset: -Math.round(window.innerHeight * 0.16), duration: 0.9, lock: false });
      else marker.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }
    function navigateToProject(index) {
      const safeIndex = Math.max(0, Math.min(cards.length - 1, Number(index) || 0));
      render(safeIndex);
      scrollToStep(safeIndex);
    }

    previous?.addEventListener('click', () => navigateToProject(activeIndex - 1));
    next?.addEventListener('click', () => navigateToProject(activeIndex + 1));

    const screen = showcase.querySelector('#project-preview-screen');
    screen?.addEventListener('pointerdown', (event) => { pointerStartX = event.clientX; });
    screen?.addEventListener('pointerup', (event) => {
      if (pointerStartX === null) return;
      const delta = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(delta) > 65) navigateToProject(activeIndex + (delta < 0 ? 1 : -1));
    });
    screen?.addEventListener('pointercancel', () => { pointerStartX = null; });

    const mobileLayout = () => window.matchMedia('(max-width: 760px)').matches;
    if (!mobileLayout() && 'IntersectionObserver' in window && !reduceMotion) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.projectStep);
          if (Number.isInteger(index)) render(index);
        });
      }, { rootMargin: '-44% 0px -44% 0px', threshold: 0.02 });
      commands.forEach(({ step }) => observer.observe(step));
    } else if (!mobileLayout()) {
      const updateByScroll = () => {
        if (mobileLayout()) return;
        const center = window.innerHeight * 0.52;
        let closest = 0;
        let distance = Infinity;
        commands.forEach(({ step }, index) => {
          const rect = step.getBoundingClientRect();
          const nextDistance = Math.abs((rect.top + rect.height / 2) - center);
          if (nextDistance < distance) { closest = index; distance = nextDistance; }
        });
        render(closest);
      };
      window.addEventListener('scroll', updateByScroll, { passive: true });
    }
    render(0);
  }


  // Contact workbench: the left terminal selects a real public channel;
  // the right panel exposes the validated link configured in PROFILE.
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
  initProjectShowcase();
  initContactWorkbench();

  // Refresh the active side windows after the RU/EN switch changes the document language.
  const localeObserver = new MutationObserver(() => {
    document.querySelectorAll('[data-story-module]:not([data-story-module="projects"])').forEach((module) => module.__renderStory?.());
    document.querySelector('[data-contact-workbench]')?.__renderContact?.();
    // Refresh project command summaries from already-translated project descriptions.
    document.querySelectorAll('.project-command-list .project-choice').forEach((button) => {
      const index = Number(button.dataset.projectSelect);
      const card = document.querySelector(`.project-card[data-project-index="${index}"]`);
      const summary = card?.querySelector('.project-info > p')?.textContent?.trim() || '';
      const small = button.querySelector('small');
      if (small) small.textContent = summary.length > 95 ? `${summary.slice(0, 92).trim()}…` : summary;
    });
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

  // Chapter ambience crossfades as the visitor moves through the portfolio.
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

  // Keep each section's primary content grouped; side terminal windows reveal as one unit.
  gsap.utils.toArray('[data-scene]').forEach((section) => {
    const group = section.querySelectorAll('.section-heading, .about-layout, .university-layout, .expertise-grid, .terminal-layout, .experience-layout, .resume-panel, .contact-layout');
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
