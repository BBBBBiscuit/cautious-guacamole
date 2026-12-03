// 数据与展示逻辑分离：项目数据来自 data/projects.json
const state = {
  projects: [],
  categories: [],
  current: '全部',
};

const listEl = document.getElementById('project-list');
const filterEl = document.getElementById('filters');
const countEl = document.getElementById('project-count');
const themeBtn = document.getElementById('theme-toggle');

async function loadProjects() {
  const res = await fetch('./data/projects.json');
  if (!res.ok) throw new Error('加载 projects.json 失败：HTTP ' + res.status);
  const data = await res.json();
  state.projects = data.projects;
  state.categories = data.categories;
}

function renderFilters() {
  const all = ['全部', ...state.categories];
  filterEl.innerHTML = '';
  all.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn';
    btn.textContent = cat;
    btn.setAttribute('aria-pressed', String(cat === state.current));
    btn.addEventListener('click', () => {
      state.current = cat;
      renderFilters();
      renderCards();
    });
    filterEl.appendChild(btn);
  });
}

function renderCards() {
  const shown = state.current === '全部'
    ? state.projects
    : state.projects.filter((p) => p.category === state.current);

  listEl.innerHTML = '';
  shown.forEach((p) => {
    const li = document.createElement('li');
    li.className = 'card';

    const h3 = document.createElement('h3');
    h3.textContent = p.name;

    const desc = document.createElement('p');
    desc.textContent = p.summary;

    const meta = document.createElement('div');
    meta.className = 'meta';

    const cat = document.createElement('span');
    cat.className = 'badge';
    cat.textContent = p.category;
    meta.appendChild(cat);

    if (p.status) {
      const st = document.createElement('span');
      st.className = 'badge' + (p.status === '构想中' ? ' demo-badge' : '');
      st.textContent = p.status;
      meta.appendChild(st);
    }

    const link = document.createElement('a');
    if (p.link) {
      link.href = p.link;
      link.textContent = '查看';
    } else {
      link.textContent = '暂无链接';
      link.setAttribute('aria-disabled', 'true');
      link.className = 'muted';
    }
    meta.appendChild(link);

    li.append(h3, desc, meta);
    listEl.appendChild(li);
  });

  countEl.textContent = `当前显示 ${shown.length} 个项目`;
}

const THEME_KEY = 'theme';

function readTheme() {
  // localStorage 在隐私模式、被策略阻止或配额满时会抛异常，必须包住
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (err) {
    console.warn('localStorage 不可用，使用默认主题', err);
    return null;
  }
}

function saveTheme(dark) {
  try {
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  } catch (err) {
    console.warn('主题选择无法保存，仅本次会话生效', err);
  }
}

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.setAttribute('aria-pressed', String(dark));
  themeBtn.textContent = dark ? '切换浅色' : '切换深色';
}

function initTheme() {
  if (readTheme() === 'dark') {
    applyTheme(true);
  }
  themeBtn.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    saveTheme(dark);
  });
}

async function main() {
  initTheme();
  try {
    await loadProjects();
    renderFilters();
    renderCards();
  } catch (err) {
    countEl.textContent = '项目数据加载失败：' + err.message;
    console.error(err);
  }
}

main();
