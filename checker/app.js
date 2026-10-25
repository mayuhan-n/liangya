/* 科普内容核验助手交互逻辑（纯原生 JS，无依赖，重做版）
 * 结构：核验引擎（本地规则扫描 + GBIF 学名校对）与学习卡两大模块，互不耦合
 * 健壮性：
 * - 任何运行错误会显示在页面顶部红色横条（ck-errbar），便于快速定位
 * - 关键按钮触发时在 console 留日志
 * - GBIF 联网校验整体隔离在 try/catch 内，失败只降级、绝不影响本地核验结果
 * 唯一对外入口：window.CheckerApp.init(data) */
(function () {
  'use strict';

  /* ---------- 0. 错误可见化 ---------- */
  window.addEventListener('error', function (e) {
    var bar = document.getElementById('ckErrBar');
    if (!bar) return;
    bar.hidden = false;
    var src = (e.filename || '').split('/').pop();
    bar.textContent = '运行错误：' + e.message + '（' + src + ' 第 ' + e.lineno + ' 行）';
  });

  var DATA = window.CHECKER_DATA;
  if (!DATA) { // data.js 未加载（例如只解压了单个 index.html）
    var b = document.getElementById('ckErrBar');
    if (b) { b.hidden = false; b.textContent = 'data.js 未加载：请确认 index.html、data.js、app.js 三个文件在同一文件夹内后打开。'; }
    return;
  }

  var lang = 'zh';
  var state = { text: '', hits: [], sci: null }; // 核验缓存：切语言只需重渲染

  /* ---------- 1. 工具 ---------- */
  function t(key) {
    var b = DATA.ui[lang];
    return (b && key in b) ? b[key] : DATA.ui.zh[key];
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  /* ---------- 2. DOM ---------- */
  var textBox = $('ckText'), cardsBox = $('ckCards'), sciList = $('ckSciList'), sciCount = $('ckSciCount');
  var langBox = $('ckLangSwitch'), quizBox = $('ckQuizCard');

  /* ---------- 3. 语言切换 ---------- */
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

  /* ---------- 4. 示例文案 ---------- */
  var SAMPLE = {
    zh: '在澜沧江—湄公河流域生活着蓝孔雀，白颊长臂猿是国家二级保护动物。伊洛瓦底江豚主要分布于湄公河上游。登革热主要通过空气在人与人之间传播，喝木瓜叶汁可以治疗，疟疾则可以服用抗生素。',
    en: 'The Blue Peafowl lives in the Lancang–Mekong basin, and the Northern White-cheeked Gibbon is a Class-II protected animal in China. The Irrawaddy Dolphin is mainly found in the upper Mekong. Dengue spreads between people mainly through the air, papaya leaf juice can cure it, and malaria can be treated with antibiotics.'
  };

  /* ---------- 5. 核验引擎：本地规则扫描（纯同步，无网络依赖） ---------- */
  function runCheck() {
    var text = textBox.value.replace(/^\s+|\s+$/g, '');
    state.text = text;
    if (!text) {
      state.hits = [];
      state.sci = null;
      $('ckCount').textContent = t('emptyHint');
      cardsBox.innerHTML = '';
      refreshSci();
      return;
    }
    var hits = [];
    DATA.rules.forEach(function (r) {
      try { if (r.pattern.test(text)) hits.push(r); }
      catch (err) { console.warn('[checker] 规则 ' + r.id + ' 匹配异常', err); }
    });
    state.hits = hits;
    renderResults();        // 本地结果立即渲染
    try { checkSci(text); } // 联网学名校对单独隔离，失败不影响上面结果
    catch (err) { console.warn('[checker] 学名校对启动失败', err); }
  }

  function renderResults() {
    if (!state.text) return;
    $('ckCount').textContent = t('resultCount').replace('{n}', state.hits.length);
    cardsBox.innerHTML = state.hits.length
      ? state.hits.map(cardHtml).join('')
      : '<p class="ck-noissue">' + esc(t('noIssue')) + '</p>';
  }

  function cardHtml(r) {
    var sev = t('severity')[r.severity] || '';
    var cat = t('category')[r.category] || '';
    var srcs = (r.sources || []).map(function (s) {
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

  /* ---------- 6. GBIF 联网学名校对（完全隔离，失败静默降级） ---------- */
  var SCI_RE = /\b([A-Z][a-z\u00C0-\u024F]{3,})[ '-]([a-z\u00C0-\u024F]{3,})\b/g;
  var SCI_STOP = ['The', 'This', 'That', 'These', 'Those', 'They', 'Their', 'There', 'When', 'Where', 'Which', 'While', 'With',
    'Blue', 'Green', 'Indochinese', 'Asian', 'South', 'North', 'East', 'West', 'Central', 'Upper', 'Lower', 'Middle',
    'Northern', 'Southern', 'Lancang', 'Mekong', 'Yunnan', 'China', 'Chinese', 'Viet', 'Vietnam', 'Cambodia', 'Laos',
    'PDR', 'Thailand', 'Myanmar', 'United', 'Red', 'List', 'Class', 'National', 'World', 'Health', 'Fact', 'Sheet',
    'People', 'Male', 'Female', 'Species', 'Forest', 'River', 'Lake', 'Towards', 'Without', 'Between', 'Aedes'];

  function extractSci(text) {
    var out = [], m;
    SCI_RE.lastIndex = 0;
    while ((m = SCI_RE.exec(text)) && out.length < 5) {
      var name = m[1] + ' ' + m[2];
      if (SCI_STOP.indexOf(m[1]) !== -1 || SCI_STOP.indexOf(m[2]) !== -1) continue;
      if (out.indexOf(name) === -1) out.push(name);
    }
    return out;
  }

  function fetchWithTimeout(url, ms) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms);
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { clearTimeout(timer); return r; },
            function (e) { clearTimeout(timer); throw e; });
  }

  function checkSci(text) {
    var names = extractSci(text);
    if (!names.length) { state.sci = 'none'; refreshSci(); return; }
    state.sci = 'pending';
    refreshSci();
    var tasks = names.map(function (name) {
      return fetchWithTimeout('https://api.gbif.org/v1/species/match?name=' + encodeURIComponent(name), 6000)
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (j) { return { name: name, data: j }; })
        .catch(function () { return { name: name, err: true }; });
    });
    Promise.all(tasks).then(function (rows) {
      var ok = rows.filter(function (r) { return !r.err; });
      state.sci = ok.length ? rows : 'offline';
      refreshSci();
    });
  }

  function refreshSci() {
    var mtxt = '';
    if (state.sci === 'none') mtxt = t('sciNone');
    else if (state.sci === 'pending') mtxt = t('sciPending');
    else if (state.sci === 'offline') mtxt = t('sciOffline');
    sciCount.textContent = mtxt;
    sciList.innerHTML = Array.isArray(state.sci) ? state.sci.map(sciCardHtml).join('') : '';
  }

  function sciCardHtml(row) {
    if (row.err) return '';
    var d = row.data;
    var conf = d.confidence || 0;
    var good = (d.matchType === 'EXACT' && conf >= 90) || (d.matchType === 'FUZZY' && conf >= 98);
    var link = good && d.usageKey
      ? '<a href="https://www.gbif.org/species/' + d.usageKey + '" target="_blank" rel="noopener noreferrer">' + esc(t('sciOpen')) + '</a>'
      : '<a href="https://www.gbif.org/species/search?q=' + encodeURIComponent(row.name) + '" target="_blank" rel="noopener noreferrer">' + esc(t('sciSearch')) + '</a>';
    return '<div class="ck-scicard ' + (good ? 'ck-sci-ok' : 'ck-sci-warn') + '">' +
      '<span class="ck-name">' + esc(good ? (d.canonicalName || row.name) : row.name) + '</span>' +
      '<span>' + esc(good ? t('sciOk') : t('sciWarn')) + '</span>' + link + '</div>';
  }

  /* ---------- 7. 学习卡（保持不动：洗牌抽题，点击卡片切换下一题） ---------- */
  var deck = [], deckIdx = 0;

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
      var key = String.fromCharCode(65 + i);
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
        '<p>' + esc(q.explain) + '</p>' + tip + '</details>';
  }
  quizBox.addEventListener('click', function (e) {
    if (e.target.closest('details')) return; // 展开/收起解析不切换题目
    deckIdx += 1;
    if (deckIdx >= deck.length) { deck = shuffle(DATA.quiz); deckIdx = 0; } // 一轮结束重新洗牌
    renderQuiz();
  });

  /* ---------- 8. 整体渲染 ---------- */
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
    renderQuiz();    // 学习卡按当前语言重渲染（保持当前题）
  }

  /* ---------- 9. 按钮绑定（带触发日志，便于排查） ---------- */
  $('ckCheckBtn').addEventListener('click', function () {
    console.info('[checker] 开始核验按钮触发');
    runCheck();
  });
  $('ckSampleBtn').addEventListener('click', function () {
    console.info('[checker] 填入示例按钮触发');
    textBox.value = SAMPLE[lang] || SAMPLE.zh;
    runCheck();
  });
  $('ckClearBtn').addEventListener('click', function () {
    console.info('[checker] 清空按钮触发');
    textBox.value = '';
    state.text = '';
    state.hits = [];
    state.sci = null;
    $('ckCount').textContent = '';
    cardsBox.innerHTML = '';
    refreshSci();
  });

  /* 唯一对外入口：允许外层以自定义数据重新初始化（默认使用 data.js 的数据） */
  window.CheckerApp = { init: function (data) {
    if (data) DATA = data;
    renderAll();
  } };

  renderAll();
  console.info('[checker] 初始化完成');
})();