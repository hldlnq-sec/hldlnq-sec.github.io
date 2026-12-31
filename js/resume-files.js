(() => {
  'use strict';

  const owner = 'hldlnq-sec';
  const repository = 'hldlnq-sec.github.io';
  const folders = ['documents', 'assets/documents'];
  const root = document.querySelector('[data-resume-list]');
  if (!root) return;

  const language = () => document.documentElement.lang === 'en' ? 'en' : 'ru';
  let currentFiles = null;
  let currentBranch = 'main';
  let currentFolder = folders[0];
  let currentFallback = false;
  const words = {
    ru: {
      fileLabel: 'РЕЗЮМЕ / PDF', open: 'ОТКРЫТЬ PDF', download: 'СКАЧАТЬ', preview: 'ПРЕДПРОСМОТР НА САЙТЕ',
      folder: 'ПАПКА РЕЗЮМЕ', empty: 'В папках documents и assets/documents не найдены PDF-документы.',
      failed: 'Не удалось загрузить список документов. Откройте папку с резюме в GitHub.',
      general: 'Информационная безопасность', network: 'Сетевая безопасность',
      pentest: 'Тестирование на проникновение', soc: 'SOC и анализ безопасности',
      fallback: 'Профессиональное резюме'
    },
    en: {
      fileLabel: 'RESUME / PDF', open: 'OPEN PDF', download: 'DOWNLOAD', preview: 'PREVIEW ON THIS SITE',
      folder: 'RESUME FOLDER', empty: 'No PDF documents were found in documents or assets/documents.',
      failed: 'The resume list could not be loaded. Open the resume folder on GitHub.',
      general: 'Information Security', network: 'Network Security',
      pentest: 'Penetration Testing', soc: 'SOC & Security Analysis',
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
    return raw || t.fallback;
  }

  function safePdfUrl(url) {
    return typeof url === 'string' && /^https:\/\/(raw\.githubusercontent\.com|github\.com)\//i.test(url);
  }

  function makeLink(href, label, download = false) {
    const link = make('a', download ? 'resume-download' : 'resume-open', label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (download) link.setAttribute('download', '');
    return link;
  }

  function makePreview(url, title) {
    const details = make('details', 'resume-preview');
    const summary = make('summary', '', words[language()].preview);
    const frame = make('iframe', 'resume-preview-frame');
    frame.title = `${title} — PDF`;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer';
    frame.src = url;
    details.append(summary, frame);
    return details;
  }

  function render(files, branch, folder) {
    currentFiles = files;
    currentBranch = branch;
    currentFolder = folder;
    currentFallback = false;
    const t = words[language()];
    const pdfs = files
      .filter((item) => item && item.type === 'file' && typeof item.name === 'string' && /\.pdf$/i.test(item.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

    if (!pdfs.length) {
      showFallback(t.empty, branch, folder);
      return;
    }

    const cards = pdfs.map((file, index) => {
      const card = make('article', 'resume-card');
      const head = make('div', 'resume-card-top');
      head.append(make('span', 'resume-card-type', t.fileLabel));
      head.append(make('span', 'resume-card-index', String(index + 1).padStart(2, '0')));

      const titleText = getTitle(file.name);
      const title = make('h3', 'resume-card-title', titleText);
      const filename = make('p', 'resume-filename', `${cleanFilename(file.name)}.pdf`);
      filename.title = file.name;
      const actions = make('div', 'resume-card-actions');

      const encodedPath = file.path
        ? file.path.split('/').map(encodeURIComponent).join('/')
        : `${folder.split('/').map(encodeURIComponent).join('/')}/${encodeURIComponent(file.name)}`;
      const branchPath = branch.split('/').map(encodeURIComponent).join('/');
      const rawFallback = `https://raw.githubusercontent.com/${owner}/${repository}/${branchPath}/${encodedPath}`;
      const viewUrl = typeof file.html_url === 'string' && /^https:\/\/github\.com\//i.test(file.html_url)
        ? file.html_url
        : `https://github.com/${owner}/${repository}/blob/${branchPath}/${encodedPath}`;
      const downloadUrl = safePdfUrl(file.download_url) ? file.download_url : rawFallback;

      actions.append(makeLink(viewUrl, `${t.open} ↗`), makeLink(downloadUrl, t.download, true));
      card.append(head, title, filename, actions);
      if (safePdfUrl(downloadUrl) && downloadUrl.startsWith('https://raw.githubusercontent.com/')) {
        card.append(makePreview(downloadUrl, titleText));
      }
      return card;
    });

    root.replaceChildren(...cards);
    root.dataset.fileCount = String(pdfs.length);
    const count = document.querySelector('[data-resume-count]');
    if (count) count.textContent = String(pdfs.length).padStart(2, '0');
  }

  function showFallback(message, branch = 'main', folder = folders[0]) {
    currentFallback = true;
    currentBranch = branch;
    currentFolder = folder;
    const t = words[language()];
    const panel = make('div', 'resume-fallback');
    panel.append(make('p', '', message));
    folders.forEach((path) => {
      const link = make('a', 'resume-open', `${t.folder}: ${path} ↗`);
      link.href = `https://github.com/${owner}/${repository}/tree/${encodeURIComponent(branch)}/${path.split('/').map(encodeURIComponent).join('/')}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      panel.append(link);
    });
    root.replaceChildren(panel);
  }

  async function fetchJson(url) {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    return response.json();
  }

  async function load() {
    let branch = 'main';
    try {
      const repo = await fetchJson(`https://api.github.com/repos/${owner}/${repository}`);
      branch = typeof repo.default_branch === 'string' ? repo.default_branch : branch;
      let lastError;

      for (const folder of folders) {
        try {
          const files = await fetchJson(`https://api.github.com/repos/${owner}/${repository}/contents/${folder.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(branch)}`);
          if (Array.isArray(files)) {
            const pdfs = files.filter((item) => item && item.type === 'file' && typeof item.name === 'string' && /\.pdf$/i.test(item.name));
            if (pdfs.length) {
              render(pdfs, branch, folder);
              return;
            }
            lastError = new Error(`No PDF files in ${folder}`);
          }
        } catch (error) {
          lastError = error;
        }
      }
      showFallback(lastError ? words[language()].empty : words[language()].failed, branch);
    } catch (error) {
      showFallback(words[language()].failed, branch);
    }
  }

  load();
  document.documentElement.addEventListener('langchange', () => {
    if (currentFiles) render(currentFiles, currentBranch, currentFolder);
    else if (currentFallback) showFallback(words[language()].failed, currentBranch, currentFolder);
  });
})();
