(() => {
  'use strict';

  const owner = 'hldlnq-sec';
  const repository = 'hldlnq-sec.github.io';
  const folder = 'documents';
  const root = document.querySelector('[data-resume-list]');
  if (!root) return;

  const language = () => document.documentElement.lang === 'en' ? 'en' : 'ru';
  let currentFiles = null;
  let currentBranch = 'main';
  let currentFallback = false;
  const words = {
    ru: {
      fileLabel: 'РЕЗЮМЕ / PDF', open: 'ОТКРЫТЬ PDF', download: 'СКАЧАТЬ',
      folder: 'ПАПКА РЕЗЮМЕ', empty: 'В папке пока не найдены PDF-документы.',
      failed: 'Не удалось загрузить список документов.',
      general: 'Информационная безопасность',
      network: 'Сетевая безопасность',
      pentest: 'Тестирование на проникновение',
      soc: 'SOC и анализ безопасности',
      fallback: 'Профессиональное резюме'
    },
    en: {
      fileLabel: 'RESUME / PDF', open: 'OPEN PDF', download: 'DOWNLOAD',
      folder: 'RESUME FOLDER', empty: 'No PDF documents were found in this folder.',
      failed: 'The document list could not be loaded.',
      general: 'Information Security',
      network: 'Network Security',
      pentest: 'Penetration Testing',
      soc: 'SOC & Security Analysis',
      fallback: 'Professional Resume'
    }
  };

  const make = (tag, className, content) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content !== undefined) el.textContent = content;
    return el;
  };

  function cleanFilename(name) {
    return name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getTitle(filename) {
    const file = filename.toLowerCase();
    const t = words[language()];
    if (/network|networking/.test(file)) return t.network;
    if (/pentest|penetration|red.?team/.test(file)) return t.pentest;
    if (/soc|incident|blue.?team/.test(file)) return t.soc;
    if (/general|cybersecurity|information.?security|infosec|master/.test(file)) return t.general;
    const raw = cleanFilename(filename);
    return raw ? raw.replace(/\b\w/g, (letter) => letter.toUpperCase()) : t.fallback;
  }

  function makeLink(href, label, download = false) {
    const link = make('a', download ? 'resume-download' : 'resume-open', label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (download) link.setAttribute('download', '');
    return link;
  }

  function render(files, branch) {
    currentFiles = files;
    currentBranch = branch;
    currentFallback = false;
    const t = words[language()];
    const pdfs = files
      .filter((item) => item && item.type === 'file' && typeof item.name === 'string' && /\.pdf$/i.test(item.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

    if (!pdfs.length) {
      showFallback(t.empty, branch);
      return;
    }

    const cards = pdfs.map((file, index) => {
      const card = make('article', 'resume-card');
      const head = make('div', 'resume-card-top');
      head.append(make('span', 'resume-card-type', t.fileLabel));
      head.append(make('span', 'resume-card-index', String(index + 1).padStart(2, '0')));
      const title = make('h3', 'resume-card-title', getTitle(file.name));
      const filename = make('p', 'resume-filename', file.name);
      const actions = make('div', 'resume-card-actions');
      const viewUrl = typeof file.html_url === 'string' && /^https:\/\/github\.com\//i.test(file.html_url)
        ? file.html_url
        : `https://github.com/${owner}/${repository}/blob/${encodeURIComponent(branch)}/${folder}/${encodeURIComponent(file.name)}`;
      const downloadUrl = typeof file.download_url === 'string' && /^https:\/\/raw\.githubusercontent\.com\//i.test(file.download_url)
        ? file.download_url : viewUrl;
      actions.append(makeLink(viewUrl, `${t.open} ↗`), makeLink(downloadUrl, t.download, true));
      card.append(head, title, filename, actions);
      return card;
    });

    root.replaceChildren(...cards);
    root.dataset.fileCount = String(pdfs.length);
    const count = document.querySelector('[data-resume-count]');
    if (count) count.textContent = String(pdfs.length).padStart(2, '0');
  }

  function showFallback(message, branch = 'main') {
    currentFallback = true;
    currentBranch = branch;
    const t = words[language()];
    const panel = make('div', 'resume-fallback');
    panel.append(make('p', '', message));
    const folderLink = make('a', 'resume-open', `${t.folder} ↗`);
    folderLink.href = `https://github.com/${owner}/${repository}/tree/${encodeURIComponent(branch)}/${folder}`;
    folderLink.target = '_blank';
    folderLink.rel = 'noopener noreferrer';
    panel.append(folderLink);
    root.replaceChildren(panel);
  }

  async function fetchJson(url) {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(9000)
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    return response.json();
  }

  async function load() {
    let branch = 'main';
    try {
      const repo = await fetchJson(`https://api.github.com/repos/${owner}/${repository}`);
      branch = typeof repo.default_branch === 'string' ? repo.default_branch : branch;
      const files = await fetchJson(`https://api.github.com/repos/${owner}/${repository}/contents/${folder}?ref=${encodeURIComponent(branch)}`);
      render(Array.isArray(files) ? files : [], branch);
    } catch (error) {
      showFallback(words[language()].failed, branch);
    }
  }

  load();
  document.documentElement.addEventListener('langchange', () => {
    if (currentFiles) render(currentFiles, currentBranch);
    else if (currentFallback) showFallback(words[language()].failed, currentBranch);
  });
})();
