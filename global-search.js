(() => {
'use strict';
if (window.__AVP_GLOBAL_SEARCH_V4__) return;
window.__AVP_GLOBAL_SEARCH_V4__ = true;

const SUPABASE_URL = 'https://itnnbyhlpfredaqyhlpr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_MiK_gkzfQUwPn3_-TYZESg_FxuWYTV5';
const DATA_FILES = [
  'search-index-10.json',
  'search-deep-index.json',
  'search-content-01.json',
  'search-content-02.json',
  'search-content-03.json',
  'search-resources.json',
  'search-files.json'
];
const DATA_SCRIPTS = [
  ['excel-formula-library-data.js', () => Array.isArray(window.AVP_FORMULA_BANK)],
  ['excel-knowledge-library-data.js', () => Array.isArray(window.AVP_KNOWLEDGE_BANK)],
  ['excel-shortcut-library-data.js', () => Array.isArray(window.AVP_SHORTCUT_BANK)],
  ['excel-data-format-library-data.js', () => !!window.AVP_DATA_LIBRARY],
  ['excel-reference-library-data.js', () => !!window.AVP_REFERENCE_LIBRARY],
  ['excel-workbook-library-data.js', () => !!window.AVP_WORKBOOK_LIBRARY],
  ['practice-lessons.js', () => Array.isArray(window.AVP_PRACTICE_LESSONS)],
  ['chapter-lesson-procedures-v2.js', () => Array.isArray(window.AVP_LESSON_PROCEDURES_V2)],
  ['chapter-lesson-procedures-ch5-12.js', () => Array.isArray(window.AVP_LESSON_PROCEDURES_CH5_12)]
];
const $ = id => document.getElementById(id);
const norm = value => String(value || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd')
  .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));
const STOP_WORDS = new Set([
  'la','va','cua','trong','theo','voi','cho','mot','cac','nhung','khi',
  'thi','duoc','gi','nao','de','da','dang','co','can','toi','tu','tai',
  'tren','duoi','nay','do','nhu','ve','den'
]);
const SYNONYMS = [
  ['cong no','phai thu','phai tra','cong no phai thu','cong no phai tra','theo doi no','no khach hang','no nha cung cap','accounts receivable','accounts payable'],
  ['xoa dong trong','dong rong','blank rows','remove blank rows','go to special','lam sach du lieu','clean data'],
  ['power query gop file','combine files','combine folder','folder combine','gop nhieu file','append queries','append multiple files','merge queries'],
  ['doi soat','reconciliation','kiem tra chenh lech','so sanh du lieu','control total'],
  ['tim ham','cong thuc','excel function','formula','tra cuu ham'],
  ['phim tat','shortcut','keyboard shortcut','to hop phim'],
  ['bao cao qc','quality control','kiem soat chat luong','defect','loi san pham']
];

let catalog = [];
let loaded = false;
let loadingPromise = null;
let wrap = null;
let input = null;
let results = null;
let label = null;
let count = null;
let current = [];
let active = 0;
let visibleLimit = 25;
let searchTimer = 0;
let requestId = 0;
let returnFocus = null;
let previousOverflow = '';

function safeJson(text) {
  try { return typeof text === 'string' ? JSON.parse(text) : text; }
  catch (_) { return null; }
}

function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, {...options, signal: controller.signal}).finally(() => clearTimeout(timer));
}

function loadJson(file) {
  return fetchWithTimeout('./' + file, { cache: 'no-store' }, 8000)
    .then(response => response.ok ? response.json() : null)
    .catch(error => {
      console.warn('[AVP Global Search] Index unavailable:', file, error);
      return null;
    });
}

function loadScript(file, ready) {
  if (ready()) return Promise.resolve(true);
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = './' + file + '?v=20261227-all-search-v1';
    script.async = true;
    let settled = false;
    const finish = value => { if (settled) return; settled = true; clearTimeout(timer); resolve(value); };
    const timer = setTimeout(() => { script.remove(); finish(false); }, 8000);
    script.onload = () => finish(ready());
    script.onerror = () => finish(false);
    document.head.appendChild(script);
  });
}

function categoryBucket(type) {
  const t = String(type || '');
  if (['Hàm Excel','Công thức'].includes(t)) return 'formula';
  if (t === 'Phím tắt') return 'shortcut';
  if (['Workbook','Tệp tải về','Tệp thực hành','Tài liệu Excel','Tài nguyên','Tài nguyên bài học'].includes(t) || t.startsWith('Tệp ')) return 'file';
  if (['Thực hành','Bài thực hành','Bài học theo chương','Quy trình bài học','Bài học'].includes(t)) return 'lesson';
  if (['Kho Tool','Công cụ Excel','Công cụ'].includes(t)) return 'tool';
  if (['Kiến thức Excel','Thư viện kiến thức','Thư viện công thức & kiến thức','Kiến thức','Định dạng & dữ liệu'].includes(t)) return 'knowledge';
  return norm(t) || 'other';
}

function addEntry(raw, priority = 1) {
  if (!raw) return;
  const title = String(raw.title || raw.name || raw.key || '').trim();
  if (!title) return;
  const type = String(raw.type || 'Nội dung').trim();
  const url = String(raw.url || 'index.html');
  const description = String(raw.description || raw.summary || raw.purpose || raw.application || '').trim();
  const content = [raw.content, raw.keywords, raw.searchText, raw.example, raw.syntax,
    raw.scenario, raw.goal, raw.summary, raw.purpose, raw.application, raw.topics,
    raw.file, raw.fileName, raw.category, raw.group, raw.level].filter(Boolean).join(' ').slice(0, 6500);
  const bucket = categoryBucket(type);
  const key = norm(title) + '|' + bucket;
  const previous = catalog.find(item => item._key === key);
  if (previous) {
    previous._bodySource = [previous._bodySource, description, content].filter(Boolean).join(' ').slice(0, 10000);
    previous._priority = Math.max(previous._priority, priority);
    if (priority >= previous._priority) {
      previous.description = description || previous.description;
      previous.url = url || previous.url;
      previous.type = type || previous.type;
      previous.icon = raw.icon || previous.icon;
    }
    return;
  }
  const bodySource = [description, content, title, type].filter(Boolean).join(' ');
  catalog.push({
    title, description, url, type, icon: raw.icon || iconFor(type),
    _key: key, _priority: priority, _bodySource: bodySource
  });
}

function iconFor(type) {
  const t = String(type || '');
  if (t === 'Hàm Excel' || t === 'Công thức') return 'ƒx';
  if (t === 'Phím tắt') return '⌨';
  if (t === 'Workbook' || t.includes('Tệp') || t.includes('Tài liệu')) return '📁';
  if (t.includes('Thực hành')) return '🧪';
  if (t.includes('Bài học') || t.includes('Quy trình')) return '📚';
  if (t.includes('Tool') || t.includes('Công cụ')) return '🧰';
  if (t.includes('Kiến thức')) return '📖';
  return '🔎';
}

function parseContentRecord(item) {
  const value = safeJson(item && item.content);
  return value && typeof value === 'object' ? value : null;
}

function routeForIndexedDoc(doc, parsed) {
  const title = String(doc.title || '');
  const type = String((parsed && parsed.type) || doc.type || '');
  const encoded = encodeURIComponent;
  if (type === 'Hàm Excel' || type === 'Công thức') {
    const found = (window.AVP_FORMULA_BANK || []).find(x => norm(x.name || x.title) === norm(title));
    const id = found && (found.id || found.key);
    return id ? 'index.html?openSavedFormula=' + encoded(id) : 'index.html?openFormulaLibrary=1';
  }
  if (type === 'Phím tắt') {
    const found = (window.AVP_SHORTCUT_BANK || []).find(x => norm(x.key || x.name || x.title) === norm(title));
    return found ? 'index.html?openSavedShortcut=' + encoded(found.id) : 'index.html?openShortcutLibrary=1';
  }
  if (type === 'Kiến thức Excel' || type === 'Kiến thức') {
    const found = (window.AVP_KNOWLEDGE_BANK || []).find(x => norm(x.title) === norm(title));
    return found ? 'index.html?openSavedKnowledge=' + encoded(found.id) : 'index.html?openKnowledgeLibrary=1';
  }
  if (type === 'Thực hành' || type === 'Bài thực hành') {
    const key = parsed && (parsed.key || parsed.lessonKey);
    return key ? 'practice-grader.html?lesson=' + encoded(key) : (doc.url || 'practice-grader.html');
  }
  if (type === 'Bài học theo chương' || type === 'Quy trình bài học') {
    const id = (parsed && parsed.id) || '';
    return id ? 'index.html?openCourseLesson=' + encoded(id) : (doc.url || 'index.html');
  }
  if (type === 'Workbook') return doc.url || 'index.html?openWorkbookLibrary=1';
  if (type === 'Thư viện công thức & kiến thức') {
    if (parsed && parsed.type === 'Công thức') {
      const found = (window.AVP_FORMULA_BANK || []).find(x => norm(x.name || x.title) === norm(title));
      const id = found && (found.id || found.key);
      return id ? 'index.html?openSavedFormula=' + encoded(id) : 'index.html?openFormulaLibrary=1';
    }
    if (parsed && (parsed.type === 'Kiến thức Excel' || parsed.id)) {
      const found = (window.AVP_KNOWLEDGE_BANK || []).find(x => String(x.id) === String(parsed.id) || norm(x.title) === norm(title));
      if (found) return 'index.html?openSavedKnowledge=' + encoded(found.id);
    }
    return doc.url || 'index.html?openKnowledgeLibrary=1';
  }
  return doc.url || 'index.html';
}

function addIndexedDocuments(documents) {
  (Array.isArray(documents) ? documents : []).forEach(doc => {
    if (!doc || !doc.title) return;
    if (doc.type === 'Câu hỏi Excel Arena') return;
    const parsed = parseContentRecord(doc);
    let type = doc.type || 'Nội dung';
    if (parsed && ['Công thức','Phím tắt','Kiến thức Excel','Công cụ'].includes(parsed.type)) {
      type = parsed.type === 'Công cụ' ? 'Công cụ Excel' : parsed.type;
    }
    const content = parsed
      ? [parsed.title, parsed.description, parsed.purpose, parsed.keywords, parsed.syntax,
          parsed.example, parsed.advanced, parsed.scenario, parsed.concept, parsed.summary,
          parsed.location, parsed.related, parsed.category].flat(Infinity).filter(Boolean).join(' ')
      : String(doc.content || '').slice(0, 3000);
    addEntry({
      title: doc.title,
      description: doc.description || '',
      content,
      type,
      url: routeForIndexedDoc(doc, parsed),
      keywords: doc.keywords || ''
    }, 1);
  });
}

function addLiveLibraries() {
  (window.AVP_FORMULA_BANK || []).forEach(item => {
    const id = item.id || item.key || item.name;
    addEntry({
      title: item.name || item.title || item.id,
      description: item.description || item.purpose || item.usage,
      content: [item.level, item.formula, item.syntax, item.example, item.advanced,
        item.related, item.category, item.keywords].flat(Infinity).join(' '),
      type: 'Hàm Excel',
      url: id ? 'index.html?openSavedFormula=' + encodeURIComponent(id) : 'index.html?openFormulaLibrary=1'
    }, 4);
  });
  (window.AVP_NESTED_BANK || []).forEach(item => {
    const id = item.id || item.key || item.name;
    addEntry({
      title: item.name || item.title || item.id,
      description: item.description || item.explanation,
      content: [item.formula, item.question, item.options, item.explanation].flat(Infinity).join(' '),
      type: 'Công thức',
      url: id ? 'index.html?openSavedFormula=' + encodeURIComponent(id) : 'index.html?openFormulaLibrary=1'
    }, 4);
  });
  (window.AVP_KNOWLEDGE_BANK || []).forEach(item => {
    addEntry({
      title: item.title,
      description: item.summary || item.concept,
      content: [item.category, item.level, item.concept, item.principle, item.example,
        item.scenario, item.misconception, item.question, item.answer].join(' '),
      type: 'Kiến thức Excel',
      url: 'index.html?openSavedKnowledge=' + encodeURIComponent(item.id)
    }, 4);
  });
  (window.AVP_SHORTCUT_BANK || []).forEach(item => {
    addEntry({
      title: item.key || item.name,
      description: item.name || item.description,
      content: [item.category, item.level, item.description, item.scenario, item.question,
        item.answer, item.explanation, 'phím tắt Excel keyboard shortcut'].join(' '),
      type: 'Phím tắt',
      url: 'index.html?openSavedShortcut=' + encodeURIComponent(item.id)
    }, 4);
  });
  const formats = window.AVP_DATA_LIBRARY && window.AVP_DATA_LIBRARY.items;
  (Array.isArray(formats) ? formats : []).forEach(item => {
    addEntry({
      title: item.title,
      description: item.summary || item.concept,
      content: [item.category, item.level, item.when, item.concept, item.example,
        item.rules, item.check].flat(Infinity).join(' '),
      type: 'Định dạng & dữ liệu',
      url: 'index.html?openSavedFormat=' + encodeURIComponent(item.id)
    }, 4);
  });
  const workbooks = window.AVP_WORKBOOK_LIBRARY && window.AVP_WORKBOOK_LIBRARY.items;
  (Array.isArray(workbooks) ? workbooks : []).forEach(item => {
    addEntry({
      title: item.title,
      description: item.summary || item.purpose,
      content: [item.group, item.level, item.file, item.purpose, item.steps].flat(Infinity).join(' '),
      type: 'Workbook',
      url: item.id ? 'index.html?openSavedWorkbook=' + encodeURIComponent(item.id) : (item.file || 'index.html?openWorkbookLibrary=1')
    }, 4);
  });
  const references = window.AVP_REFERENCE_LIBRARY && window.AVP_REFERENCE_LIBRARY.items;
  (Array.isArray(references) ? references : []).forEach(item => {
    addEntry({
      title: item.title,
      description: item.summary || item.publisher,
      content: [item.group, item.level, item.publisher, item.topics, item.note].join(' '),
      type: 'Tài liệu tham khảo',
      url: item.url || 'index.html?openReferenceLibrary=1'
    }, 3);
  });
  (window.AVP_PRACTICE_LESSONS || []).filter(item => item && item.isActive !== false).forEach(item => {
    addEntry({
      title: item.title,
      description: item.description || item.topicLabel,
      content: [item.topic, item.topicLabel, item.difficulty, item.fileName, item.gradingMode,
        item.rules].flat(Infinity).join(' '),
      type: 'Thực hành',
      url: 'practice-grader.html?lesson=' + encodeURIComponent(item.key)
    }, 4);
  });
  const chapters = [
    ...(window.AVP_LESSON_PROCEDURES_V2 || []),
    ...(window.AVP_LESSON_PROCEDURES_CH5_12 || [])
  ];
  chapters.forEach(item => {
    const chapter = Number(String(item.id || '').match(/^C(\d+)L/i)?.[1] || 0);
    addEntry({
      title: item.title,
      description: item.goal || item.concept,
      content: [item.id, item.goal, item.steps, item.mouse, item.expected, item.practice,
        item.errors, item.selfCheck, item.answer, item.library, 'bài học học Excel'].flat(Infinity).join(' '),
      type: 'Bài học',
      url: 'index.html?openCourseLesson=' + encodeURIComponent(item.id) + '&chapter=' + chapter
    }, 4);
  });
}

function encodePath(path) {
  return String(path || '').trim().replace(/\s*\/\s*/g, '/').split('/').map(encodeURIComponent).join('/');
}

function addFileRows(rows, source) {
  (Array.isArray(rows) ? rows : []).forEach(row => {
    const rawPath = row.url || row.file_url || row.source_path || row.file || '';
    let url = row.file_url || row.url || '';
    if (!url && row.storage_path) {
      url = SUPABASE_URL + '/storage/v1/object/public/site-downloads/' + encodePath(row.storage_path);
    }
    if (!url && rawPath) url = encodePath(rawPath);
    const category = row.category || row.folder || row.group || '';
    const ext = row.file_type || (String(rawPath).match(/\.([a-z0-9]{2,5})$/i) || [,''])[1];
    addEntry({
      title: row.title || row.name || String(rawPath).split('/').pop().replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '),
      description: row.description || row.summary || category,
      content: [row.keywords, rawPath, row.fileName, ext, category].join(' '),
      type: row.type || (category ? 'Tệp ' + category : 'Tệp tải về'),
      url: url || 'index.html?openWorkbookLibrary=1'
    }, source === 'database' ? 5 : 4);
  });
}

async function fetchRemoteCatalog() {
  const headers = { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' };
  const [assetsResult, toolsResult] = await Promise.all([
    fetchWithTimeout(SUPABASE_URL + '/rest/v1/download_assets?select=id,title,category,description,file_type,source_path,file_url,storage_path,created_at&is_active=eq.true&category=neq.Kho%20Tool&order=created_at.desc&limit=1000', {
      headers, cache: 'no-store'
    }, 8000).then(r => r.ok ? r.json() : []).catch(() => []),
    fetchWithTimeout(SUPABASE_URL + '/rest/v1/rpc/tool_catalog_v2', {
      method: 'POST', headers, body: JSON.stringify({ p_search: '' }), cache: 'no-store'
    }, 8000).then(r => r.ok ? r.json() : []).catch(() => [])
  ]);
  addFileRows(assetsResult, 'database');
  (Array.isArray(toolsResult) ? toolsResult : []).forEach(item => {
    addEntry({
      title: item.title,
      description: [item.application, item.description].filter(Boolean).join(' · '),
      content: [item.file_type, item.release_date, item.source_path, 'công cụ Excel tiện ích tải về'].join(' '),
      type: 'Kho Tool',
      url: 'index.html?openToolSearch=' + encodeURIComponent(item.id) + '&toolQuery=' + encodeURIComponent(item.title || '')
    }, 5);
  });
}

function finalizeCatalog() {
  catalog.forEach(item => {
    item._title = norm(item.title);
    item._titleTokens = new Set(item._title.split(' ').filter(Boolean));
    item._body = norm(item._bodySource);
    item._bodyTokens = new Set(item._body.split(' ').filter(Boolean));
    item._bodyTokenList = [...item._bodyTokens].slice(0, 260);
  });
  catalog.sort((a,b) => a.title.localeCompare(b.title, 'vi'));
}

async function loadData() {
  if (loaded) return;
  if (loadingPromise) return loadingPromise;
  loadingPromise = (async () => {
    const scriptPromises = DATA_SCRIPTS.map(item => loadScript(item[0], item[1]));
    const jsonPromises = DATA_FILES.map(loadJson);
    const [, ...jsonData] = await Promise.all([
      Promise.allSettled(scriptPromises),
      ...jsonPromises
    ]);
    const indexed = [];
    jsonData.forEach(data => {
      if (!data) return;
      if (Array.isArray(data.documents)) indexed.push(...data.documents);
      if (Array.isArray(data.records)) indexed.push(...data.records);
      if (Array.isArray(data.resources)) addFileRows(data.resources, 'static');
      if (Array.isArray(data.files)) addFileRows(data.files, 'static');
    });
    addIndexedDocuments(indexed);
    addLiveLibraries();
    finalizeCatalog();
    loaded = true;

    // Remote catalogs are optional: never block the local search index on Supabase.
    fetchRemoteCatalog().then(() => {
      finalizeCatalog();
      if (wrap && wrap.classList.contains('open') && input && input.value.trim()) {
        draw(searchRows(input.value), input.value, false);
      }
    }).catch(error => {
      console.warn('[AVP Global Search] Remote catalog unavailable:', error);
    });
  })().catch(error => {
    console.error('[AVP Global Search] Cannot build search catalog', error);
    finalizeCatalog();
    loaded = true;
  });
  return loadingPromise;
}

function levenshtein(a, b, maxDistance) {
  if (Math.abs(a.length - b.length) > maxDistance) return maxDistance + 1;
  let previous = Array.from({length:b.length + 1}, (_,i) => i);
  for (let i = 1; i <= a.length; i++) {
    const currentRow = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const value = Math.min(currentRow[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost);
      currentRow[j] = value;
      if (value < rowMin) rowMin = value;
    }
    if (rowMin > maxDistance) return maxDistance + 1;
    previous = currentRow;
  }
  return previous[b.length];
}

function termMatch(term, item) {
  if (item._titleTokens.has(term)) return {score: 48, title: true};
  if (term.length >= 3) {
    for (const token of item._titleTokens) {
      if (token.startsWith(term) || (term.length >= 4 && term.startsWith(token) && token.length >= 3)) {
        return {score: 31, title: true};
      }
    }
    const titleLimit = term.length >= 8 ? 2 : 1;
    for (const token of item._titleTokens) {
      if (token.length >= 4 && levenshtein(term, token, titleLimit) <= titleLimit) {
        return {score: 25, title: true};
      }
    }
  }
  if (item._bodyTokens.has(term)) return {score: 15, title: false};
  if (term.length >= 3) {
    for (const token of item._bodyTokenList) {
      if (token.startsWith(term)) return {score: 9, title: false};
    }
    const bodyLimit = term.length >= 9 ? 1 : 0;
    if (bodyLimit) {
      for (const token of item._bodyTokenList) {
        if (token.length >= 4 && levenshtein(term, token, bodyLimit) <= bodyLimit) {
          return {score: 7, title: false};
        }
      }
    }
  }
  return null;
}

function scoreItem(item, query) {
  const q = norm(query);
  if (q.length < 2) return 0;
  const queryTokens = q.split(' ').filter(token => token && !STOP_WORDS.has(token));
  if (!queryTokens.length) return 0;
  let score = 0;
  let matched = 0;
  let titleMatches = 0;
  if (item._title === q) score += 165;
  else if (item._title.includes(q)) score += 105;
  else if (item._body.includes(q)) score += 28;
  for (const term of queryTokens) {
    const match = termMatch(term, item);
    if (match) {
      matched++;
      score += match.score;
      if (match.title) titleMatches++;
    }
  }
  const required = queryTokens.length === 1 ? 1 : Math.max(2, Math.ceil(queryTokens.length * 0.66));
  if (matched < required) return 0;
  if (queryTokens.length === 1 && !titleMatches && score < 18) return 0;
  if (queryTokens.length > 1) score += matched === queryTokens.length ? 22 : 0;
  if (!titleMatches && score < 32) return 0;
  return score;
}

function synonymAliases(query) {
  const q = norm(query);
  const terms = q.split(' ').filter(Boolean);
  if (terms.length < 2) return [];
  const group = SYNONYMS.find(items => items.some(alias => {
    const a = norm(alias);
    return a === q || terms.every(term => a.split(' ').includes(term));
  }));
  return group ? group.filter(alias => norm(alias) !== q) : [];
}

function searchRows(query) {
  const q = String(query || '').trim();
  const aliases = synonymAliases(q);
  const rows = [];
  for (const item of catalog) {
    let score = scoreItem(item, q);
    for (const alias of aliases) {
      const aliasScore = scoreItem(item, alias) * 0.74;
      if (aliasScore > score) score = aliasScore;
    }
    if (score >= 18) rows.push({...item, _score:score});
  }
  rows.sort((a,b) => b._score - a._score || a.title.localeCompare(b.title, 'vi'));
  return rows.slice(0, 120);
}

function makeUi() {
  if (wrap) return;
  wrap = document.createElement('div');
  wrap.className = 'avp-spotlight-backdrop';
  wrap.id = 'avpSpotlightBackdrop';
  wrap.innerHTML = '<div class="avp-spotlight" role="dialog" aria-modal="true" aria-label="Tìm toàn bộ LearnExcelwithme">' +
    '<div class="avp-spotlight-head"><span class="icon">⌕</span>' +
    '<input id="avpSpotlightInput" class="avp-spotlight-input" type="search" autocomplete="off" placeholder="Tìm file, bài học, hàm, phím tắt, công cụ...">' +
    '<span class="avp-esc">ESC</span></div>' +
    '<div class="avp-search-meta"><span id="avpSearchLabel">Tìm trong toàn bộ thư viện</span><span id="avpSearchCount"></span></div>' +
    '<div class="avp-search-results" id="avpSearchResults"></div>' +
    '<div class="avp-search-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> di chuyển</span><span><kbd>Enter</kbd> mở kết quả</span><span><kbd>Esc</kbd> đóng</span></div></div>';
  (document.body || document.documentElement).appendChild(wrap);
  input = $('avpSpotlightInput');
  results = $('avpSearchResults');
  label = $('avpSearchLabel');
  count = $('avpSearchCount');
}

function saveRecent(item) {
  try {
    const old = JSON.parse(localStorage.getItem('avpSearchRecent') || '[]');
    localStorage.setItem('avpSearchRecent', JSON.stringify([item, ...old.filter(x => x !== item)].slice(0, 8)));
  } catch (_) {}
}

function resultUrl(item) {
  const url = String(item.url || 'index.html').trim();
  if (/^https?:\/\//i.test(url)) return url;
  const siteRoot = new URL('/LearnExcelwithme/', location.origin);
  if (url.startsWith('/')) return new URL(url, location.origin).href;
  return new URL(url, siteRoot).href;
}

function renderVisible() {
  const shown = current.slice(0, visibleLimit);
  results.innerHTML = shown.map((item,i) =>
    '<a class="avp-search-result ' + (i === active ? 'active' : '') + '" data-index="' + i +
    '" href="' + esc(resultUrl(item)) + '"><span class="avp-search-result-icon">' + esc(item.icon || '🔎') +
    '</span><span><strong>' + esc(item.title) + '</strong><small>' + esc(item.description || item.type || '') +
    '</small></span><span class="avp-search-type">' + esc(item.type || 'Nội dung') + '</span></a>'
  ).join('');
  if (current.length > visibleLimit) {
    results.insertAdjacentHTML('beforeend', '<button class="avp-search-more" type="button">Xem thêm ' +
      Math.min(25,current.length-visibleLimit) + ' / ' + current.length + ' kết quả</button>');
  }
  results.querySelectorAll('.avp-search-result').forEach(el => {
    el.addEventListener('mouseenter', () => setActive(Number(el.dataset.index)));
    el.addEventListener('click', () => saveRecent(current[Number(el.dataset.index)]?.title || ''));
  });
  results.querySelector('.avp-search-more')?.addEventListener('click', () => {
    visibleLimit = Math.min(visibleLimit + 25, current.length);
    renderVisible();
  });
}

function draw(items, query, isLoading = false) {
  current = items;
  active = 0;
  visibleLimit = 25;
  label.textContent = query ? 'Kết quả phù hợp nhất trong thư viện' : 'Tìm trong toàn bộ LearnExcelwithme';
  count.textContent = isLoading ? 'Đang lập chỉ mục…' : (items.length ? items.length + ' kết quả' : '');
  if (isLoading && !items.length) {
    results.innerHTML = '<div class="avp-search-empty"><b>Đang tải thư viện tìm kiếm</b>Đang gom file, bài học, hàm, phím tắt và công cụ.</div>';
    return;
  }
  if (!items.length) {
    results.innerHTML = '<div class="avp-search-empty"><b>Chưa tìm thấy nội dung phù hợp</b>Thử một cụm ngắn hơn hoặc từ gần nghĩa. Không hiển thị nội dung không khớp chỉ để lấp kết quả.</div>';
    return;
  }
  renderVisible();
}

function setActive(index) {
  const elements = [...results.querySelectorAll('.avp-search-result')];
  if (!elements.length) return;
  active = (index + elements.length) % elements.length;
  elements.forEach((el,i) => el.classList.toggle('active', i === active));
  elements[active].scrollIntoView({block:'nearest'});
}

async function search(query) {
  const id = ++requestId;
  if (!String(query || '').trim()) {
    draw([], '');
    return;
  }
  draw([], query, true);
  await loadData();
  if (id !== requestId) return;
  draw(searchRows(query), query, false);
}

function open(initialQuery = '') {
  makeUi();
  if (wrap.classList.contains('open')) {
    if (initialQuery && input.value !== initialQuery) {
      input.value = initialQuery;
      search(initialQuery);
    }
    input.focus();
    return;
  }
  returnFocus = document.activeElement;
  previousOverflow = document.body.style.overflow;
  wrap.classList.add('open');
  document.body.style.overflow = 'hidden';
  input.value = String(initialQuery || '');
  draw([], input.value);
  if (input.value) search(input.value);
  else loadData().catch(() => {});
  setTimeout(() => { if (wrap.classList.contains('open')) input.focus(); }, 20);
}

function close() {
  if (!wrap || !wrap.classList.contains('open')) return;
  wrap.classList.remove('open');
  document.body.style.overflow = previousOverflow;
  if (returnFocus && returnFocus.id !== 'avpDashSearch' && returnFocus.isConnected) returnFocus.focus();
  else if (returnFocus && returnFocus.id === 'avpDashSearch') returnFocus.blur();
  returnFocus = null;
}

function bindSearchControls() {
  const headerInput = $('avpDashSearch');
  if (headerInput && !headerInput.dataset.avpSearchBound) {
    headerInput.dataset.avpSearchBound = '1';
    headerInput.setAttribute('aria-label', 'Tìm trong tất cả file, bài học, hàm, phím tắt và công cụ');
    headerInput.setAttribute('placeholder', 'Tìm tất cả: file, bài học, hàm, phím tắt…');
    headerInput.addEventListener('focus', () => open(headerInput.value));
    headerInput.addEventListener('click', () => open(headerInput.value));
    headerInput.addEventListener('input', () => {
      if (!wrap || !wrap.classList.contains('open')) open(headerInput.value);
      else {
        input.value = headerInput.value;
        search(headerInput.value);
      }
    });
  }
  const topbar = document.querySelector('.topbar');
  if (topbar && !headerInput && !topbar.querySelector('.avp-search-trigger')) {
    const button = document.createElement('button');
    button.className = 'avp-search-trigger';
    button.type = 'button';
    button.innerHTML = '<span>⌕</span> Tìm kiếm toàn bộ <kbd>Ctrl K</kbd>';
    button.addEventListener('click', () => open());
    topbar.appendChild(button);
  }
}

function handleDeepLinks() {
  const params = new URLSearchParams(location.search);
  const lessonId = params.get('openCourseLesson');
  const toolId = params.get('openToolSearch');
  const toolQuery = params.get('toolQuery') || '';
  if (lessonId) {
    let attempts = 0;
    const timer = setInterval(() => {
      if (typeof window.AVPResumeLearningLesson === 'function') {
        clearInterval(timer);
        window.AVPResumeLearningLesson(lessonId, params.get('chapter'));
        params.delete('openCourseLesson');
        params.delete('chapter');
        history.replaceState(history.state, '', location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash);
      } else if (++attempts > 40) clearInterval(timer);
    }, 100);
  }
  if (toolId) {
    let attempts = 0;
    const timer = setInterval(async () => {
      if (window.AVPToolLibrary && typeof window.AVPToolLibrary.openSearch === 'function') {
        clearInterval(timer);
        await window.AVPToolLibrary.openSearch(toolQuery, toolId);
        params.delete('openToolSearch');
        params.delete('toolQuery');
        history.replaceState(history.state, '', location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash);
      } else if (++attempts > 50) clearInterval(timer);
    }, 100);
  }
}

function init() {
  makeUi();
  bindSearchControls();
  document.addEventListener('click', event => {
    const trigger = event.target?.closest?.('#avpSearchTrigger');
    if (trigger) { event.preventDefault(); open(); }
  });
  wrap.addEventListener('click', event => { if (event.target === wrap) close(); });
  input.addEventListener('input', () => {
    clearTimeout(searchTimer);
    const query = input.value;
    searchTimer = setTimeout(() => search(query), 90);
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(active + 1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(active - 1); }
    else if (event.key === 'Enter') {
      event.preventDefault();
      const item = current[active];
      if (item) { saveRecent(item.title); location.href = resultUrl(item); }
    } else if (event.key === 'Escape') close();
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
    } else if (event.key === 'Escape' && wrap.classList.contains('open')) close();
  });
  handleDeepLinks();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
else init();
window.openGlobalSearch = open;
window.closeGlobalSearch = close;
window.AVPGlobalSearch = {
  open,
  close,
  search,
  diagnostics: () => ({
    loaded,
    loading: !!loadingPromise && !loaded,
    indexedItems: catalog.length,
    categories: catalog.reduce((out, item) => {
      out[item.type] = (out[item.type] || 0) + 1;
      return out;
    }, {}),
    searchInputFound: !!$('avpDashSearch'),
    scriptLoaded: true
  })
};
})();