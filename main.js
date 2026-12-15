let data;

// ---- Score ----

// PLAYER 1 (screen-title) is left out: it's the landing page, so it's
// already been seen and doesn't score.
const SCREEN_POINTS = {
  'screen-quest':     250,
  'screen-stats':     300,
  'screen-inventory': 500,
  'screen-credits':   150,
};

// INVENTORY card links, scored once per project. Keys are '<kind>:<url>',
// e.g. 'page:budget/' for a title link or 'try:https://...' for [ TRY IT ].
const LINK_POINTS = {
  page: 200, // card title -> project landing page
  try:  400, // [ TRY IT ] -> live app
};

const pointsFor = (id) => SCREEN_POINTS[id] ?? LINK_POINTS[id.split(':')[0]];

const SCORE_STORAGE_KEY = 'fungus-scored-screens';

// Screens and links that have already awarded points. Saved so each one
// scores only once, even across reloads.
const scoredScreens = new Set(readScoredScreens());
let currentScreen = 'screen-title';

function readScoredScreens() {
  try {
    const saved = JSON.parse(localStorage.getItem(SCORE_STORAGE_KEY));
    return Array.isArray(saved)
      ? saved.filter((id) => typeof id === 'string' && pointsFor(id) !== undefined)
      : [];
  } catch (e) {
    return [];
  }
}

function saveScoredScreens() {
  try {
    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify([...scoredScreens]));
  } catch (e) {
    // Storage unavailable (private mode, blocked): score still works for this visit.
  }
}

function renderScore() {
  let score = 0;
  scoredScreens.forEach((id) => { score += pointsFor(id); });
  const el = document.getElementById('hi-score');
  if (el) el.textContent = String(score).padStart(5, '0');
}

// Returns true when points were awarded (first time only).
function addScore(id) {
  const points = pointsFor(id);
  if (points === undefined || scoredScreens.has(id)) return false;
  scoredScreens.add(id);
  saveScoredScreens();
  renderScore();
  showScorePop(points);
  return true;
}

// Card links open in a new tab, so the +points pop shows on the portfolio.
function scoreLinkOnClick(link, id) {
  link.addEventListener('click', () => addScore(id));
}

// Hidden reset: click the FUNGUS.EXE logo 3 times quickly to clear the score
// so every screen can score again.
const RESET_CLICKS = 3;
const RESET_CLICK_GAP_MS = 500;

function resetScore() {
  scoredScreens.clear();
  try {
    localStorage.removeItem(SCORE_STORAGE_KEY);
  } catch (e) {
    // Storage unavailable: the in-memory score is still cleared.
  }
  renderScore();
}

function initScoreReset() {
  const logo = document.querySelector('.nav-logo');
  if (!logo) return;
  let clicks = 0;
  let lastClick = 0;
  logo.addEventListener('click', () => {
    const now = Date.now();
    clicks = now - lastClick <= RESET_CLICK_GAP_MS ? clicks + 1 : 1;
    lastClick = now;
    if (clicks === RESET_CLICKS) {
      clicks = 0;
      resetScore();
    }
  });
}

// Floats a "+points" label under the hi-score that rises and fades out.
function showScorePop(points) {
  const scoreBox = document.querySelector('.nav-score');
  if (!scoreBox) return;
  const pop = document.createElement('span');
  pop.className = 'score-pop';
  pop.setAttribute('aria-hidden', 'true');
  pop.textContent = '+' + points;
  pop.addEventListener('animationend', () => pop.remove());
  scoreBox.appendChild(pop);
}

// ---- Screen Navigation ----

function showScreen(targetId) {
  if (targetId === currentScreen) return;

  const screens = document.querySelectorAll('.screen');
  const buttons = document.querySelectorAll('.nav-btn');

  screens.forEach((s) => s.classList.remove('active'));
  buttons.forEach((b) => b.classList.remove('active'));

  const targetScreen = document.getElementById(targetId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    if (targetId === 'screen-stats') animateStatBars();
  }

  const activeBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  currentScreen = targetId;
  addScore(targetId);
  revealScreenModel(targetId);
}

function initNav() {
  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => showScreen(btn.dataset.target));
  });
}

// ---- 3D Models ----

// Each viewer has loading="lazy" + reveal="manual", so its model doesn't
// download on the landing page. The first visit to its screen calls
// dismissPoster(), which loads the model behind the arcade loading bar.
const SCREEN_MODELS = {
  'screen-inventory': 'donut-model-viewer',
  'screen-credits':   'coin-model-viewer',
};

const revealedModels = new Set();

function revealScreenModel(screenId) {
  const viewer = document.getElementById(SCREEN_MODELS[screenId]);
  if (!viewer || revealedModels.has(viewer.id)) return;
  revealedModels.add(viewer.id);
  // The model-viewer script is a module, so it may not be defined yet.
  customElements.whenDefined('model-viewer').then(() => viewer.dismissPoster());
}

// Drives each viewer's poster loading bar (10 blocks, 0-100%).
function initModelLoaders() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('model-viewer').forEach((viewer) => {
    if (reduceMotion) viewer.removeAttribute('auto-rotate');

    const label = viewer.querySelector('.mv-loader-label');
    const fill = viewer.querySelector('.mv-loader-fill');
    const pct = viewer.querySelector('.mv-loader-pct');
    if (!fill || !pct) return;

    viewer.addEventListener('progress', (event) => {
      const progress = Math.round(event.detail.totalProgress * 100);
      fill.style.width = Math.floor(progress / 10) * 10 + '%';
      pct.textContent = progress + '%';
    });

    viewer.addEventListener('error', () => {
      if (label) {
        label.textContent = 'LOAD FAILED';
        label.classList.remove('blink-text');
      }
      pct.textContent = 'TRY AGAIN LATER';
    });
  });
}

// ---- Stat Bar Animation ----

function animateStatBars() {
  const fills = document.querySelectorAll('.stat-bar-fill');
  // Reset first so animation re-triggers on each visit
  fills.forEach((fill) => { fill.style.width = '0%'; });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fills.forEach((fill) => {
        fill.style.width = (fill.dataset.value || 0) + '%';
      });
    });
  });
}

// ---- Data Loading ----

const loadJSON = (filepath) => {
  return new Promise((resolve, reject) => {
    const xobj = new XMLHttpRequest();
    xobj.overrideMimeType('application/json');
    xobj.open('GET', filepath, true);
    xobj.onreadystatechange = function () {
      if (xobj.readyState === 4) {
        if (xobj.status === 200 || xobj.status === 0) {
          try {
            resolve(JSON.parse(xobj.responseText));
          } catch (e) {
            reject(e);
          }
        } else {
          reject(new Error('Status: ' + xobj.status));
        }
      }
    };
    xobj.onerror = () => reject(new Error('Network error'));
    xobj.send(null);
  });
};

const loadExperience = () => {
  if (!data || !data.experience) return;

  const container = document.getElementById('experience-container');
  container.innerHTML = '';

  data.experience.forEach((exp) => {
    const dateFrom = new Date(exp.from);
    const dateTo = exp.to ? new Date(exp.to) : new Date();
    const timeString = timeSince(dateFrom, dateTo);
    const durationString =
      dateFrom.toLocaleDateString() + ' — ' +
      (exp.to ? dateTo.toLocaleDateString() : 'PRESENT');

    const card = document.createElement('article');
    card.className = 'experience-card';

    // Title row: job title + duration on same line
    const titleRow = document.createElement('div');
    titleRow.className = 'experience-title-row';

    const title = document.createElement('h2');
    title.className = 'experience-title';
    title.innerText = exp.content.title.toUpperCase();

    const timeDiv = document.createElement('span');
    timeDiv.className = 'second-text';
    timeDiv.innerHTML = `${timeString ? timeString + ' &mdash; ' : ''}${durationString}`;

    titleRow.appendChild(title);
    titleRow.appendChild(timeDiv);

    // Company row below
    const companyLink = document.createElement('a');
    companyLink.className = 'experience-company';
    companyLink.innerText = exp.content.company;
    if (exp.companyLink) {
      companyLink.href = exp.companyLink;
      companyLink.target = '_blank';
      companyLink.rel = 'noopener noreferrer';
    }

    const descList = document.createElement('ul');
    descList.className = 'experience-description';

    exp.description.forEach((d) => {
      const li = document.createElement('li');
      li.innerText = d;
      descList.appendChild(li);
    });

    card.appendChild(titleRow);
    card.appendChild(companyLink);
    card.appendChild(descList);
    container.appendChild(card);
  });
};

const createExternalLink = (className, href, text) => {
  const link = document.createElement('a');
  link.className = className;
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = text;
  return link;
};

// Builds the INVENTORY project cards. The featured donut card stays in index.html.
const loadProjects = () => {
  if (!data || !Array.isArray(data.projects)) return;

  const grid = document.getElementById('inventory-grid');
  if (!grid) return;
  grid.querySelectorAll('.item-slot--project').forEach((card) => card.remove());

  data.projects.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'item-slot item-slot--project';

    const tag = document.createElement('p');
    tag.className = 'item-tag';
    tag.textContent = project.tag;
    card.appendChild(tag);

    const name = document.createElement('p');
    name.className = 'item-name';
    if (project.pageUrl) {
      const pageLink = createExternalLink('', project.pageUrl, project.name + ' ►');
      scoreLinkOnClick(pageLink, 'page:' + project.pageUrl);
      name.appendChild(pageLink);
    } else {
      name.textContent = project.name;
    }
    card.appendChild(name);

    const desc = document.createElement('p');
    desc.className = 'item-desc';
    desc.textContent = project.description;
    card.appendChild(desc);

    if (Array.isArray(project.features) && project.features.length) {
      const list = document.createElement('ul');
      list.className = 'item-features';
      project.features.forEach((feature) => {
        const li = document.createElement('li');
        li.textContent = '▪ ' + feature;
        list.appendChild(li);
      });
      card.appendChild(list);
    }

    if (project.liveUrl || project.repoUrl) {
      const links = document.createElement('div');
      links.className = 'item-links';
      if (project.liveUrl) {
        const tryLink = createExternalLink('item-link', project.liveUrl, '[ TRY IT ]');
        scoreLinkOnClick(tryLink, 'try:' + project.liveUrl);
        links.appendChild(tryLink);
      }
      if (project.repoUrl) {
        links.appendChild(createExternalLink('item-link', project.repoUrl, '[ GITHUB ]'));
      }
      card.appendChild(links);
    }

    grid.appendChild(card);
  });
};

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// "2017-09" -> "SEP 2017"; empty -> "PRESENT"
const formatMonth = (value) => {
  if (!value) return 'PRESENT';
  const [year, month] = String(value).split('-');
  return (MONTHS[Number(month) - 1] || '') + ' ' + year;
};

const loadEducation = () => {
  if (!data || !Array.isArray(data.education)) return;

  const container = document.getElementById('edu-list');
  if (!container) return;
  container.innerHTML = '';

  const addLine = (card, className, text) => {
    const p = document.createElement('p');
    p.className = className;
    p.textContent = text;
    card.appendChild(p);
  };

  data.education.forEach((edu) => {
    const card = document.createElement('div');
    card.className = 'edu-card';

    addLine(card, 'edu-degree', edu.degree);
    if (edu.major) addLine(card, 'edu-major', '(' + edu.major + ')');
    addLine(card, 'edu-detail', '🏛 ' + edu.school + ' — ' + formatMonth(edu.from) + ' to ' + formatMonth(edu.to));
    if (edu.cgpa) addLine(card, 'edu-detail', '◈ CGPA: ' + edu.cgpa + ' / 4.00');
    (edu.awards || []).forEach((award) => addLine(card, 'edu-award', '🏅 ' + award));

    container.appendChild(card);
  });
};

const loadSkills = () => {
  if (!data || !Array.isArray(data.skills)) return;

  const container = document.getElementById('stat-bars');
  if (!container) return;
  container.innerHTML = '';

  data.skills.forEach((skill) => {
    const level = Math.max(0, Math.min(100, Number(skill.level) || 0));

    const row = document.createElement('div');
    row.className = 'stat-row';

    const label = document.createElement('span');
    label.className = 'stat-label';
    label.textContent = skill.name;
    row.appendChild(label);

    const track = document.createElement('div');
    track.className = 'stat-bar-track';
    const fill = document.createElement('div');
    fill.className = 'stat-bar-fill';
    fill.dataset.value = level;
    track.appendChild(fill);
    row.appendChild(track);

    const value = document.createElement('span');
    value.className = 'stat-value';
    value.textContent = level;
    row.appendChild(value);

    container.appendChild(row);
  });

  // Data can arrive after CHAR STATS is already open
  const stats = document.getElementById('screen-stats');
  if (stats && stats.classList.contains('active')) animateStatBars();
};

const loadData = async () => {
  try {
    data = await loadJSON('data/data.json');
    loadExperience();
    loadProjects();
    loadEducation();
    loadSkills();
  } catch (e) {
    console.error('Failed to load data:', e);
    data = {
      experience: [
        {
          content: { title: 'Software Engineer', company: 'Fallback Company' },
          description: ['Loaded from fallback due to error'],
          from: '2022-01-01',
          to: '2022-12-31',
          companyLink: '#',
        },
      ],
    };
    loadExperience();
  }
};

function timeSince(dateFrom, dateTo) {
  const seconds = Math.floor((dateTo - dateFrom) / 1000);
  let interval = seconds / 31536000;
  const modulus = seconds % 31536000;
  let tmp = '';
  if (interval >= 1) tmp += Math.floor(interval) + ' YRS';
  interval = modulus / 2592000;
  if (interval >= 1) {
    if (tmp) tmp += ' ';
    tmp += Math.floor(interval) + ' MO';
  }
  return tmp;
}

// ---- Init ----

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScoreReset();
  initModelLoaders();
  renderScore();
  loadData();
});
