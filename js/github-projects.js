(() => {
  'use strict';

  const owner = 'hldlnq-sec';
  const projects = [
    {
      name: 'CTF-Hub',
      category: 'security',
      domainRu: 'CTF WORKSPACE / OPEN SOURCE',
      domainEn: 'CTF WORKSPACE / OPEN SOURCE',
      descriptionRu: 'Терминальная рабочая среда для CTF. Проект объединяет каталог инструментов по типам задач, проверку локального окружения, работу со словарями и подготовленные сценарии запуска. Разработка продолжается.',
      descriptionEn: 'A terminal workspace for CTF tasks. It brings together a task-oriented tool catalog, local environment checks, wordlist management, and prepared launch workflows. The project is under active development.',
      pointsRu: ['Каталог инструментов по CTF-дисциплинам', 'Проверка локальных зависимостей и путей', 'Подготовка команд и запуск операций'],
      pointsEn: ['Tool catalog organized by CTF disciplines', 'Local dependency and path detection', 'Command preview and operation launch'],
      visual: 'ctf'
    },
    {
      name: 'Information-source-entropy-calculation',
      category: 'theory',
      domainRu: 'INFORMATION THEORY',
      domainEn: 'INFORMATION THEORY',
      descriptionRu: 'Проект посвящён вычислению энтропии источника информации. Иллюстрация показывает математическую тему, а не фактический вывод программы.',
      descriptionEn: 'A project about calculating the entropy of an information source. The visual illustrates the mathematical topic, not actual program output.',
      pointsRu: ['Энтропия источника', 'Информационная теория', 'Расчёт в битах'],
      pointsEn: ['Source entropy', 'Information theory', 'Calculation in bits'],
      visual: 'entropy'
    },
    {
      name: 'Hamming-Code-Error-Correction-Verification',
      category: 'theory',
      domainRu: 'ERROR-CORRECTING CODES',
      domainEn: 'ERROR-CORRECTING CODES',
      descriptionRu: 'Учебный проект, посвящённый проверке и коррекции ошибок с помощью кода Хэмминга. Схема показывает принцип кодирования, а не интерфейс самой программы.',
      descriptionEn: 'A learning project about error checking and correction with Hamming code. The visual explains the coding principle; it is not a screenshot of the application.',
      pointsRu: ['Код Хэмминга', 'Проверка кодовой последовательности', 'Обнаружение и коррекция ошибок'],
      pointsEn: ['Hamming code', 'Codeword verification', 'Error detection and correction'],
      visual: 'hamming'
    },
    {
      name: 'Applicant-Tracking-System',
      category: 'applications',
      domainRu: 'APPLICATION DEVELOPMENT',
      domainEn: 'APPLICATION DEVELOPMENT',
      descriptionRu: 'Проект Applicant Tracking System. Для понимания конкретных сценариев, структуры данных и устройства реализации смотри README и исходный код репозитория.',
      descriptionEn: 'An Applicant Tracking System project. See the repository README and source code for its specific workflows, data structures, and implementation details.',
      pointsRu: ['Applicant Tracking System', 'Проект по учёту кандидатов', 'Подробности — в исходном коде'],
      pointsEn: ['Applicant Tracking System', 'Applicant management project', 'Details in the source code'],
      visual: 'ats'
    }
  ];

  const root = document.querySelector('.project-cases');
  if (!root) return;
  let lastRepos = projects.map(() => null);
  let lastLoadedCount = 0;

  const locale = () => document.documentElement.lang === 'en' ? 'en' : 'ru';
  const labels = {
    ru: {
      source: 'ИСХОДНЫЙ КОД',
      readme: 'README',
      updated: 'ПОСЛЕДНЕЕ ОБНОВЛЕНИЕ',
      noLanguage: 'ЯЗЫК НЕ УКАЗАН',
      schematic: 'СХЕМА / ВИЗУАЛИЗАЦИЯ',
      openSource: 'ОТКРЫТЬ РЕПОЗИТОРИЙ',
      metadataLive: 'МЕТАДАННЫЕ GITHUB ПОЛУЧЕНЫ',
      metadataPartial: 'ЧАСТЬ МЕТАДАННЫХ GITHUB НЕДОСТУПНА',
      metadataFallback: 'СПИСОК РЕПОЗИТОРИЕВ / ЛОКАЛЬНАЯ КОНФИГУРАЦИЯ'
    },
    en: {
      source: 'SOURCE CODE',
      readme: 'README',
      updated: 'LAST UPDATED',
      noLanguage: 'LANGUAGE NOT SET',
      schematic: 'SCHEMATIC / VISUAL SUMMARY',
      openSource: 'OPEN REPOSITORY',
      metadataLive: 'GITHUB METADATA LOADED',
      metadataPartial: 'SOME GITHUB METADATA UNAVAILABLE',
      metadataFallback: 'REPOSITORY LIST / LOCAL CONFIGURATION'
    }
  };

  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const safeDate = (dateValue) => {
    if (!dateValue) return '—';
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(locale() === 'ru' ? 'ru-RU' : 'en-US', {
      day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC'
    }).format(date);
  };

  const addLink = (parent, className, text, url) => {
    const link = node('a', className, text);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    parent.append(link);
    return link;
  };

  function addCtfVisual(parent) {
    const top = node('div', 'artifact-topline');
    top.append(node('span', '', 'CTF HUB / WORKSPACE'), node('span', 'artifact-live', 'IN DEVELOPMENT'));
    const body = node('div', 'ctf-artifact-body');
    const side = node('div', 'ctf-artifact-side');
    side.append(node('b', '', 'DISCIPLINES'));
    ['WEB', 'PWN', 'REVERSE', 'CRYPTO', 'FORENSICS', 'OSINT', 'ASYNC', 'GEOINT', 'STEGO', 'AI SEC'].forEach((item, index) => {
      const line = node('span', index === 0 ? 'is-selected' : '', item);
      side.append(line);
    });
    const main = node('div', 'ctf-artifact-main');
    main.append(node('span', 'artifact-overline', 'TOOL CATALOG'), node('strong', '', 'Find a tool by task'), node('p', '', 'Search · Filter · Inspect · Launch'));
    const grid = node('div', 'ctf-artifact-tiles');
    ['LOCAL TOOLS', 'WORDLISTS', 'ENVIRONMENT', 'COMMAND BUILDER'].forEach((item, index) => {
      const tile = node('div', 'ctf-artifact-tile');
      tile.append(node('i', '', `0${index + 1}`), node('span', '', item));
      grid.append(tile);
    });
    main.append(grid);
    body.append(side, main);
    const foot = node('div', 'artifact-footline');
    foot.append(node('span', '', 'TASK-ORIENTED CATALOG'), node('span', '', 'CROSS-PLATFORM / TUI'));
    parent.append(top, body, foot);
  }

  function addHammingVisual(parent) {
    const top = node('div', 'artifact-topline');
    top.append(node('span', '', 'HAMMING CODE / CHECK'), node('span', '', 'ERROR CONTROL'));
    const body = node('div', 'hamming-artifact-body');
    body.append(node('span', 'artifact-overline', 'CODEWORD / ILLUSTRATIVE STRUCTURE'));
    const bits = node('div', 'hamming-bits');
    ['P', 'P', 'D', 'P', 'D', 'D', 'D'].forEach((label, index) => {
      const bit = node('div', `hamming-bit ${label === 'P' ? 'parity-bit' : ''}`);
      bit.append(node('small', '', label), node('strong', '', String((index * 3 + 1) % 2)));
      bits.append(bit);
    });
    body.append(bits);
    const status = node('div', 'hamming-status');
    status.append(node('span', '', 'PARITY CHECK'), node('b', '', 'SYNDROME / VERIFY'));
    body.append(status);
    const foot = node('div', 'artifact-footline');
    foot.append(node('span', '', 'DATA + REDUNDANCY'), node('span', '', 'DETECT / CORRECT'));
    parent.append(top, body, foot);
  }

  function addEntropyVisual(parent) {
    const top = node('div', 'artifact-topline');
    top.append(node('span', '', 'INFORMATION THEORY'), node('span', '', 'SOURCE ENTROPY'));
    const body = node('div', 'entropy-artifact-body');
    body.append(node('span', 'artifact-overline', 'ENTROPY OF A DISCRETE SOURCE'));
    body.append(node('div', 'entropy-equation', 'H(X) = − Σ p(x) log₂ p(x)'));
    const chart = node('div', 'entropy-chart');
    [34, 58, 43, 76, 52, 88, 64, 39].forEach((height, index) => {
      const bar = node('i', `entropy-bar ${index === 5 ? 'is-highlighted' : ''}`);
      bar.style.setProperty('--bar-height', `${height}%`);
      chart.append(bar);
    });
    body.append(chart, node('span', 'entropy-chart-caption', 'ILLUSTRATIVE SYMBOL DISTRIBUTION'));
    const foot = node('div', 'artifact-footline');
    foot.append(node('span', '', 'P(X)'), node('span', '', 'MEASURED IN BITS'));
    parent.append(top, body, foot);
  }

  function addAtsVisual(parent) {
    const top = node('div', 'artifact-topline');
    top.append(node('span', '', 'APPLICANT TRACKING'), node('span', '', 'WORKFLOW OVERVIEW'));
    const body = node('div', 'ats-artifact-body');
    body.append(node('span', 'artifact-overline', 'CANDIDATE RECORDS / SCHEMATIC'));
    const board = node('div', 'ats-board');
    [
      ['CANDIDATE', '01'],
      ['PROFILE', '02'],
      ['STATUS', '03']
    ].forEach(([label, number], index) => {
      const column = node('div', 'ats-column');
      const head = node('div', 'ats-column-head');
      head.append(node('b', '', label), node('span', '', number));
      const item = node('div', `ats-record ats-record-${index + 1}`);
      item.append(node('i', '', '— — —'), node('i', '', '————'));
      column.append(head, item, node('div', 'ats-record ats-record-muted'));
      board.append(column);
    });
    body.append(board);
    const foot = node('div', 'artifact-footline');
    foot.append(node('span', '', 'APPLICATION RECORDS'), node('span', '', 'STATUS TRACKING'));
    parent.append(top, body, foot);
  }

  const visualBuilders = {
    ctf: addCtfVisual,
    hamming: addHammingVisual,
    entropy: addEntropyVisual,
    ats: addAtsVisual
  };

  function buildCard(project, repo, index) {
    const t = labels[locale()];
    const card = node('article', `case-project case-project-${project.visual}${index % 2 ? ' case-project-reversed' : ''}${index === 0 ? ' case-project-featured' : ''}`);
    card.dataset.projectCategory = project.category;
    card.dataset.projectName = project.name;

    const media = node('div', 'case-media');
    media.setAttribute('role', 'img');
    media.setAttribute('aria-label', `${project.name} ${t.schematic.toLowerCase()}`);
    const visual = node('div', `case-artifact artifact-${project.visual}`);
    visualBuilders[project.visual](visual);
    media.append(visual, node('span', 'case-media-caption', t.schematic));

    const content = node('div', 'case-content');
    const meta = node('div', 'case-meta');
    meta.append(node('span', '', locale() === 'ru' ? project.domainRu : project.domainEn));
    meta.append(node('span', 'case-number', String(index + 1).padStart(2, '0')));

    const title = node('h3', '', project.name.replace(/[-_]/g, ' '));
    const description = node('p', 'case-description', locale() === 'ru' ? project.descriptionRu : project.descriptionEn);
    const githubDescription = typeof repo?.description === 'string' && repo.description.trim()
      ? node('p', 'case-github-description', repo.description.trim())
      : null;

    const points = node('ul', 'case-points');
    (locale() === 'ru' ? project.pointsRu : project.pointsEn).forEach((text, pointIndex) => {
      const item = node('li', '');
      item.append(node('span', 'case-point-index', String(pointIndex + 1).padStart(2, '0')), node('span', '', text));
      points.append(item);
    });

    const tags = node('div', 'case-tags');
    const repoTags = [...new Set([repo?.language, ...(repo?.topics || [])].filter(Boolean))].slice(0, 5);
    (repoTags.length ? repoTags : [project.category === 'theory' ? 'Information Theory' : project.category === 'applications' ? 'Application' : 'Cybersecurity']).forEach((tag) => tags.append(node('span', '', tag)));

    const footer = node('div', 'case-footer');
    const updatedLabel = node('div', 'case-updated');
    updatedLabel.append(node('span', '', t.updated), node('strong', '', safeDate(repo?.pushed_at || repo?.updated_at)));
    const branch = node('div', 'case-branch');
    branch.append(node('span', '', 'BRANCH'), node('strong', '', repo?.default_branch || '—'));
    footer.append(updatedLabel, branch);

    const actions = node('div', 'case-actions');
    addLink(actions, 'case-primary-link', `${t.openSource} ↗`, `https://github.com/${owner}/${project.name}`);
    addLink(actions, 'case-secondary-link', `${t.readme} ↗`, `https://github.com/${owner}/${project.name}#readme`);
    if (typeof repo?.homepage === 'string' && /^https:\/\//i.test(repo.homepage)) {
      addLink(actions, 'case-secondary-link', locale() === 'ru' ? 'ДЕМО ↗' : 'LIVE DEMO ↗', repo.homepage);
    }

    content.append(meta, title, description);
    if (githubDescription) {
      const sourceLabel = node('span', 'case-github-description-label', 'GITHUB DESCRIPTION');
      content.append(sourceLabel, githubDescription);
    }
    content.append(points, tags, footer, actions);
    card.append(media, content);
    return card;
  }

  function render(list, loadedCount = 0) {
    lastRepos = list;
    lastLoadedCount = loadedCount;
    const cards = projects.map((project, index) => buildCard(project, list[index], index));
    root.replaceChildren(...cards);
    const names = projects.map((project) => project.name);
    window.dispatchEvent(new CustomEvent('githubprojectsloaded', { detail: { names } }));
    const status = document.querySelector('[data-project-source-status]');
    if (status) {
      status.textContent = loadedCount === projects.length
        ? `${labels[locale()].metadataLive} · ${loadedCount}/${projects.length}`
        : loadedCount > 0
          ? `${labels[locale()].metadataPartial} · ${loadedCount}/${projects.length}`
          : labels[locale()].metadataFallback;
    }
    window.dispatchEvent(new CustomEvent('portfolio:projects-rendered'));
    return cards;
  }

  async function getRepository(project) {
    const response = await fetch(`https://api.github.com/repos/${owner}/${project.name}`, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(6500)
    });
    if (!response.ok) throw new Error(`GitHub API returned ${response.status} for ${project.name}`);
    return response.json();
  }

  async function load() {
    const fallback = projects.map(() => null);
    const status = document.querySelector('[data-project-source-status]');
    if (status) status.textContent = 'GITHUB / CHECKING';

    render(fallback, 0);
    const results = await Promise.allSettled(projects.map(getRepository));
    const loadedCount = results.filter((result) => result.status === 'fulfilled').length;
    const repos = results.map((result, index) => result.status === 'fulfilled' ? result.value : fallback[index]);
    return render(repos, loadedCount);
  }

  const promise = load().catch(() => render(projects.map(() => null), 0));
  window.__hldlnqProjectsPromise = promise;

  document.documentElement.addEventListener('langchange', () => {
    render(lastRepos, lastLoadedCount);
  });
})();
