const root = document.documentElement;
const byId = id => document.getElementById(id);
const theme = byId('theme');
const menu = byId('menu');
const navigation = byId('navigation');
const citation = byId('citation');
const filters = byId('filters');
const language = document.querySelector('.language-switch');
const chinese = root.lang.startsWith('zh');
if (language) {
  const syncFragment = () => {
    language.hash = byId(location.hash.slice(1)) ? location.hash : '';
  };
  syncFragment();
  addEventListener('hashchange', syncFragment);
}

function setTheme(mode) {
  root.dataset.theme = mode;
  theme.setAttribute('aria-pressed', String(mode === 'dark'));
}
setTheme(root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
theme.hidden = menu.hidden = false;
theme.onclick = () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};

function toggleMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!navigation.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const sections = [...navigation.querySelectorAll('a')]
  .map(link => [link, byId(link.hash.slice(1))]).filter(item => item[1]);
if (sections.length) {
  const update = () => {
    const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 3;
    let visible = sections[0][0];
    for (const [link, section] of sections) {
      if (atBottom || section.getBoundingClientRect().top <= 124) visible = link;
    }
    for (const [link] of sections) {
      if (link === visible) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', update, {passive:true});
  update();
}

if (citation.showModal) {
  for (const link of document.querySelectorAll('[data-cite]')) {
    link.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      citation.querySelector('pre').textContent = link.nextElementSibling.content.textContent.trim();
      const download = byId('download-bib');
      download.download = link.href.split('/').slice(-2, -1)[0] + '.bib';
      download.href = location.protocol === 'file:'
        ? 'data:application/x-bibtex;charset=utf-8,' + encodeURIComponent(citation.querySelector('pre').textContent + '\n')
        : link.href;
      byId('status').textContent = '';
      citation.showModal();
    };
  }
  byId('close').onclick = () => citation.close();
  byId('copy').onclick = async () => {
    const source = citation.querySelector('pre');
    try {
      await navigator.clipboard.writeText(source.textContent);
      byId('status').textContent = byId('status').dataset.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      byId('status').textContent = byId('status').dataset.fallback;
    }
  };
}

if (filters) {
  const query = filters.querySelector('input');
  const year = byId('year');
  const role = byId('role');
  const normalize = str => str.toLowerCase().replace(/王锐/g, 'rui wang').replace(/[-‑–.,:]/g, ' ');
  const papers = [...document.querySelectorAll('[data-role]')].map(el => ({
    el, role: el.dataset.role, venue: el.dataset.venue, year: el.closest('.year').dataset.year,
    text: normalize([...el.querySelectorAll('h3,p')].map(p => p.textContent).join(' '))
  }));
  // A venue link selects the exact abbreviation (TSP and JSTSP are distinct).
  const url = new URL(location.href);
  let linkedVenue = url.searchParams.get('venue');
  if (linkedVenue && papers.some(p => p.venue === linkedVenue)) {
    query.value = linkedVenue;
    if (language) language.search = new URLSearchParams({venue: linkedVenue});
  }
  function filter() {
    if (linkedVenue && query.value !== linkedVenue) {
      linkedVenue = null;
      if (language) language.search = '';
      url.searchParams.delete('venue');
      if (location.protocol !== 'file:') history.replaceState(history.state, '', url);
    }
    let count = 0;
    const words = normalize(query.value.trim()).split(/\s+/);
    for (const paper of papers) {
      const matchesRole = !role.value || role.value === paper.role ||
        (role.value === 'lead' && paper.role !== 'other');
      const matchesQuery = linkedVenue ? paper.venue === linkedVenue : words.every(word => paper.text.includes(word));
      const show = matchesQuery && matchesRole && (!year.value || year.value === paper.year);
      paper.el.hidden = !show;
      if (show) count++;
    }
    for (const group of document.querySelectorAll('[data-year]')) {
      group.hidden = !group.querySelector('article:not([hidden])');
    }
    const active = query.value.trim() || role.value || year.value;
    byId('patent').hidden = Boolean(active);
    byId('empty').hidden = count > 0;
    byId('results').textContent = chinese ? '显示 ' + count + ' 篇论文' :
      'Showing ' + count + (count === 1 ? ' paper' : ' papers');
  }
  filters.hidden = false;
  filter();
  filters.oninput = filters.onchange = filter;
  filters.onsubmit = e => e.preventDefault();
  filters.onreset = () => requestAnimationFrame(() => { filter(); query.focus(); });
  addEventListener('pageshow', filter);
}
