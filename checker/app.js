/* 科普内容核验助手交互逻辑（纯原生 JS，无依赖）
 * 职责：语言切换、示例填入、本地规则扫描核验、GBIF 联网学名校对、结果渲染
 * 唯一对外入口：window.CheckerApp.init(data)，页面加载后自动初始化 */
(function () {
  'use strict';
  var DATA = window.CHECKER_DATA;
  var lang = 'zh'; // 当前界面语言
  // 核验缓存：切换语言时只需按新语言重渲染，不重跑核验与联网请求
  var state = { text: '', hits: [], sci: null };

  // 取文案；当前语种缺失时回退中文（待译语种暂不启用）
  function t(key) {
    var b = DATA.ui[lang];
    return (b && key in b) ? b[key] : DATA.ui.zh[key];
  }
  function esc(s) { // HTML 转义，防止输入内容注入
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var textBox = document.getElementById('ckText');
  var cardsBox = document.getElementById('ckCards');
  var sciList = document.getElementById('ckSciList');
  var sciCount = document.getElementById('ckSciCount');

  /* ---------- 语言按钮（仅启用已翻译语种，其余标「待译」并禁用） ---------- */
  var langBox = document.getElementById('ckLangSwitch');
  function renderLangs() {
    var html = '';
    DATA.langs.forEach(function (lg) {
      var on = lg.code === lang ? ' on' : '';
      var dis = lg.enabled ? '' : ' disabled title="' + esc(t('langSoon')) + '"';
      html += '<button class="ck-lang-btn' + on + '"' + dis + ' data-code="' + lg.code + '">' + esc(lg.label) + '</button>';
    });
    langBox.innerHTML = html;
  }
  langBox.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-code]');
    if (!btn || btn.disabled) return;
    lang = btn.getAttribute('data-code');
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    renderAll();
  });

  /* ---------- 示例文案：含多处常见错误，便于验收 ---------- */
  var SAMPLE = {
    zh: '在澜沧江—湄公河流域生活着蓝孔雀，白颊长臂猿是国家二级保护动物。伊洛瓦底江豚主要分布于湄公河上游。登革热主要通过空气在人与人之间传播，喝木瓜叶汁可以治疗，疟疾则可以服用抗生素。',
    en: 'The Blue Peafowl lives in the Lancang–Mekong basin, and the Northern White-cheeked Gibbon is a Class-II protected animal in China. The Irrawaddy Dolphin is mainly found in the upper Mekong. Dengue spreads between people mainly through the air, papaya leaf juice can cure it, and malaria can be treated with antibiotics.'
  };

  /* ---------- 本地规则核验 ---------- */
  function runCheck() {
    var text = textBox.value.replace(/^\s+|\s+$/g, '');
    state.text = text;
    if (!text) {
      state.hits = [];
      state.sci = null;
      document.getElementById('ckCount').textContent = t('emptyHint');
      cardsBox.innerHTML = '';
      refreshSci();
      return;
    }
    var hits = [];
    DATA.rules.forEach(function (r) {
      if (r.pattern.test(text)) hits.push(r); // pattern 无 g 标志，test 无状态
    });
    state.hits = hits;
    renderResults();
    checkSci(text); // 触发联网学名校对（异步，不阻塞本地核验）
  }

  function renderResults() {
    if (!state.text) return; // 空态已由 runCheck 处理
    document.getElementById('ckCount').textContent = t('resultCount').replace('{n}', state.hits.length);
    cardsBox.innerHTML = state.hits.length
      ? state.hits.map(cardHtml).join('')
      : '<p class="ck-noissue">' + esc(t('noIssue')) + '</p>';
  }

  function cardHtml(r) {
    var sev = t('severity')[r.severity];
    var cat = t('category')[r.category];
    var srcs = r.sources.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
    }).join('');
    return '' +
      '<article class="ck-card ck-sev-' + r.severity + '">' +
        '<div class="ck-card-head">' +
          '<span class="ck-badge ck-badge-sev">' + esc(sev) + '</span>' +
          '<span class="ck-badge ck-badge-cat">' + esc(cat) + '</span>' +
          '<p class="ck-issue">' + esc(r.issue[lang] || r.issue.zh) + '</p>' +
        '</div>' +
        '<div class="ck-fix"><h4>' + esc(t('fixLabel')) + '</h4><p>' + esc(r.fix[lang] || r.fix.zh) + '</p></div>' +
        '<div class="ck-sources"><h4>' + esc(t('sourceLabel')) + '</h4><ul>' + srcs + '</ul></div>' +
      '</article>';
  }

  /* ---------- GBIF 联网学名校对 ---------- */
  // 学名形态：首词大写 + 第二词小写的双词短语（如 Pavo muticus）
  var SCI_RE = /\b([A-Z][a-z\u00C0-\u024F]{3,})[ '-]([a-z\u00C0-\u024F]{3,})\b/g;
  // 英文普通词黑名单：候选命中则跳过，避免把普通短语当学名
  var SCI_STOP = [
    'The', 'This', 'That', 'These', 'Those', 'They', 'Their', 'There', 'When', 'Where', 'Which', 'While', 'With',
    'Blue', 'Green', 'Indochinese', 'Asian', 'South', 'North', 'East', 'West', 'Central', 'Upper', 'Lower', 'Middle',
    'Northern', 'Southern', 'Lancang', 'Mekong', 'Yunnan', 'China', 'Chinese', 'Viet', 'Vietnam', 'Cambodia', 'Laos',
    'PDR', 'Thailand', 'Myanmar', 'United', 'Red', 'List', 'Class', 'National', 'World', 'Health', 'Fact', 'Sheet',
    'People', 'Male', 'Female', 'Species', 'Forest', 'River', 'Lake', 'Towards', 'Without', 'Between', 'Aedes'
  ];

  function extractSci(text) {
    var out = [], m;
    SCI_RE.lastIndex = 0;
    while ((m = SCI_RE.exec(text)) && out.length < 5) { // 每次核验最多查 5 个候选
      var name = m[1] + ' ' + m[2];
      if (SCI_STOP.indexOf(m[1]) !== -1 || SCI_STOP.indexOf(m[2]) !== -1) continue;
      if (out.indexOf(name) === -1) out.push(name);
    }
    return out;
  }

  function checkSci(text) {
    var names = extractSci(text);
    if (!names.length) {
      state.sci = 'none';
      refreshSci();
      return;
    }
    state.sci = 'pending';
    refreshSci();
    Promise.all(names.map(function (name) {
      return fetch('https://api.gbif.org/v1/species/match?name=' + encodeURIComponent(name),
                   { signal: AbortSignal.timeout(6000) }) // 6 秒超时，防卡死
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (j) { return { name: name, data: j }; })
        .catch(function () { return { name: name, err: true }; });
    })).then(function (rows) {
      var ok = rows.filter(function (r) { return !r.err; });
      state.sci = ok.length ? rows : 'offline'; // 全部失败 => 断网降级提示
      refreshSci();
    });
  }

  // 学名区整体刷新：提示文字与卡片列表按当前语言同步渲染
  function refreshSci() {
    var mtxt = '';
    if (state.sci === 'none') mtxt = t('sciNone');
    else if (state.sci === 'pending') mtxt = t('sciPending');
    else if (state.sci === 'offline') mtxt = t('sciOffline');
    sciCount.textContent = mtxt;
    sciList.innerHTML = Array.isArray(state.sci) ? state.sci.map(sciCardHtml).join('') : '';
  }

  function sciCardHtml(row) {
    if (row.err) return ''; // 单项网络失败静默忽略
    var d = row.data;
    var conf = d.confidence || 0;
    // EXACT 且高置信度视为确认；FUZZY 需更高的置信度阈值
    var good = (d.matchType === 'EXACT' && conf >= 90) ||
               (d.matchType === 'FUZZY' && conf >= 98);
    var link = good && d.usageKey
      ? '<a href="https://www.gbif.org/species/' + d.usageKey + '" target="_blank" rel="noopener noreferrer">' + esc(t('sciOpen')) + '</a>'
      : '<a href="https://www.gbif.org/species/search?q=' + encodeURIComponent(row.name) + '" target="_blank" rel="noopener noreferrer">' + esc(t('sciSearch')) + '</a>';
    return '' +
      '<div class="ck-scicard ' + (good ? 'ck-sci-ok' : 'ck-sci-warn') + '">' +
        '<span class="ck-name">' + esc(good ? (d.canonicalName || row.name) : row.name) + '</span>' +
        '<span>' + esc(good ? t('sciOk') : t('sciWarn')) + '</span>' +
        link +
      '</div>';
  }

  /* ---------- 学习卡：洗牌抽题，点击卡片切换下一题 ---------- */
  var quizBox = document.getElementById('ckQuizCard');
  var deck = [];   // 洗牌后的题库队列
  var deckIdx = 0; // 当前题下标

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function renderQuiz() {
    if (!deck.length) deck = shuffle(DATA.quiz);
    var q = deck[deckIdx];
    var opts = q.options.map(function (o, i) {
      var key = String.fromCharCode(65 + i); // A/B/C/D
      return '<li class="ck-opt' + (key === q.answer ? ' on' : '') + '">' + esc(o) + '</li>';
    }).join('');
    var tip = q.tip ? '<p class="ck-quiz-tip">' + esc(q.tip) + '</p>' : '';
    quizBox.innerHTML = '' +
      '<span class="ck-quiz-badge">' + esc(t('quizCat')[q.cat]) + ' · ' +
        esc(t('quizProgress').replace('{cur}', deckIdx + 1).replace('{total}', deck.length)) + '</span>' +
      '<p class="ck-quiz-q">' + esc(q.q) + '</p>' +
      '<ul class="ck-quiz-opts">' + opts + '</ul>' +
      '<p class="ck-quiz-ans">' + esc(t('quizAns')) + '：' + esc(q.answer) + '</p>' +
      '<details class="ck-quiz-exp"><summary>' + esc(t('quizExp')) + '</summary>' +
        '<p>' + esc(q.explain) + '</p>' + tip +
      '</details>';
  }
  quizBox.addEventListener('click', function (e) {
    if (e.target.closest('details')) return; // 展开/收起解析不切换题目
    deckIdx += 1;
    if (deckIdx >= deck.length) { // 一轮 15 题结束，重新洗牌
      deck = shuffle(DATA.quiz);
      deckIdx = 0;
    }
    renderQuiz();
  });

  /* ---------- 整体渲染 ---------- */
  function renderAll() {
    renderLangs();
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    renderResults(); // 按当前语言重渲染缓存结果
    refreshSci();
    renderQuiz(); // 学习卡按当前语言重渲染（保持当前题不变）
  }

  document.getElementById('ckCheckBtn').addEventListener('click', runCheck);
  document.getElementById('ckSampleBtn').addEventListener('click', function () {
    textBox.value = SAMPLE[lang] || SAMPLE.zh;
    runCheck();
  });
  document.getElementById('ckClearBtn').addEventListener('click', function () {
    textBox.value = '';
    state.text = '';
    state.hits = [];
    state.sci = null;
    document.getElementById('ckCount').textContent = '';
    cardsBox.innerHTML = '';
    refreshSci();
  });

  /* 唯一对外入口：允许外层以自定义数据重新初始化（默认使用 data.js 的数据） */
  window.CheckerApp = { init: function (data) {
    if (data) DATA = data;
    renderAll();
  } };

  renderAll();
})();