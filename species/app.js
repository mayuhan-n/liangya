/* 科普页交互逻辑：语言切换、筛选、卡片渲染（纯原生 JS，无依赖） */
(function () {
  'use strict';
  var DATA = window.SPECIES_DATA;
  var lang = 'zh';                              // 当前界面语言
  var state = { group: 'all', iucn: 'all' };    // 筛选状态

  // 取文案；当前语种缺失时回退到中文，保证新增 key（如搜索框）在旧语种下不报 undefined
  function t(key) {
    var b = DATA.ui[lang];
    return (b && key in b) ? b[key] : DATA.ui.zh[key];
  }

  /* ---------- 工具 ---------- */
  function esc(s) {                              // HTML 转义，防止意外注入
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function gbifUrl(sci) { return 'https://www.gbif.org/species/search?q=' + encodeURIComponent(sci); }
  function iucnUrl(sci) { return 'https://www.iucnredlist.org/search?query=' + encodeURIComponent(sci); }

  /* ---------- 权威资料搜索框 ---------- */
  // 中国生物物种名录官方检索端点：按关键词是否含中文选择中文名/拉丁名接口，显示语言仅支持 zh/en
  function chinaUrl(kw) {
    var seg = /[\u4e00-\u9fff]/.test(kw) ? 'chineseName' : 'scientificName';
    return 'http://www.sp2000.org.cn/pageservices/species/' + seg + '/' + encodeURIComponent(kw) + '/zh';
  }
  var SEARCH_SITES = [
    { key: 'gbif',  labelKey: 'siteGbif',  url: function (kw) { return 'https://www.gbif.org/species/search?q=' + encodeURIComponent(kw); } },
    { key: 'iucn',  labelKey: 'siteIucn',  url: function (kw) { return 'https://www.iucnredlist.org/search?query=' + encodeURIComponent(kw); } },
    { key: 'china', labelKey: 'siteChina', url: chinaUrl }
  ];
  var searchForm = document.getElementById('searchForm');
  var searchInput = document.getElementById('searchInput');
  var searchSelect = document.getElementById('searchSelect');
  var siteResults = document.getElementById('siteResults');

  function renderSearch() {
    var opts = SEARCH_SITES.map(function (s) {
      return '<option value="' + s.key + '">' + esc(t(s.labelKey)) + '</option>';
    }).join('');
    searchSelect.innerHTML = opts;
    searchSelect.value = 'gbif';
    siteResults.hidden = true;
  }
  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var kw = searchInput.value.replace(/^\s+|\s+$/g, '');
    if (!kw) return;
    var site = SEARCH_SITES.filter(function (s) { return s.key === searchSelect.value; })[0] || SEARCH_SITES[0];
    window.open(site.url(kw), '_blank', 'noopener,noreferrer');
  });

  /* 站内动植物实时匹配：输入关键词即时列出本页匹配卡片（学名/各语种名称均可命中） */
  searchInput.addEventListener('input', function () { renderSiteResults(searchInput.value); });
  var ALL_LANGS = ['zh', 'en', 'lo', 'th', 'my', 'km', 'vi'];
  function renderSiteResults(raw) {
    var kw = raw.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (!kw) { siteResults.hidden = true; siteResults.innerHTML = ''; return; }
    var hits = [];
    DATA.species.forEach(function (sp) {
      var names = ALL_LANGS.map(function (lg) { return sp.l10n[lg] ? sp.l10n[lg].name : ''; });
      names.push(sp.sci);
      var matched = names.some(function (n) { return n && n.toLowerCase().indexOf(kw) !== -1; });
      if (!matched) return;
      var sciHead = sp.sci && sp.sci.toLowerCase().indexOf(kw) === 0;
      var nameHead = names.some(function (n) { return n && n.toLowerCase().indexOf(kw) === 0; });
      hits.push({ sp: sp, score: sciHead ? 0 : (nameHead ? 1 : 2) });
    });
    hits.sort(function (a, b) { return a.score - b.score; });
    if (!hits.length) {
      siteResults.innerHTML = '<div class="site-empty">' + esc(t('searchNoResult')) + '</div>';
      siteResults.hidden = false;
      return;
    }
    siteResults.innerHTML = hits.slice(0, 8).map(function (h) {
      var sp = h.sp;
      var name = sp.l10n[lang] ? sp.l10n[lang].name : sp.l10n.zh.name;
      return '<div class="site-item" data-id="' + sp.id + '">' +
        '<span class="badge badge-grp">' + esc(t('groups')[sp.group]) + '</span>' +
        '<span class="si-name">' + esc(name) + '</span>' +
        '<span class="si-sci">' + esc(sp.sci) + '</span>' +
        '<span class="badge iucn-' + sp.iucn + '">' + esc(t('iucnShort')[sp.iucn]) + '</span>' +
        '</div>';
    }).join('');
    siteResults.hidden = false;
  }
  siteResults.addEventListener('click', function (e) {
    var item = e.target.closest('.site-item');
    if (!item) return;
    var card = document.querySelector('.card[data-id="' + item.getAttribute('data-id') + '"]');
    if (!card) return;
    siteResults.hidden = true;
    card.classList.add('flash');
    setTimeout(function () { card.classList.remove('flash'); }, 1600);
    try {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      card.scrollIntoView(true);
    }
  });
  document.addEventListener('click', function (e) {
    if (siteResults.hidden) return;
    if (e.target.closest('.search-wrap')) return;
    siteResults.hidden = true;
  });

  /* ---------- 语言按钮 ---------- */
  var langBox = document.getElementById('langSwitch');
  function renderLangs() {
    var html = '';
    DATA.langs.forEach(function (lg) {
      var on = lg.code === lang ? ' on' : '';
      var dis = lg.enabled ? '' : ' disabled title="' + esc(t('langSoon')) + '"';
      html += '<button class="lang-btn' + on + '"' + dis + ' data-code="' + lg.code + '">' + esc(lg.label) + '</button>';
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

  /* ---------- 筛选按钮 ---------- */
  function renderChips(boxId, items, cur) {
    var box = document.getElementById(boxId);
    var html = '';
    if (items[0] && items[0].key !== 'all') {
      html += '<button class="chip' + (cur === 'all' ? ' on' : '') + '" data-key="all">' + esc(t('all')) + '</button>';
    }
    items.forEach(function (it) {
      var on = cur === it.key ? ' on' : '';
      html += '<button class="chip' + on + '" data-key="' + it.key + '">' + esc(it.label) + '</button>';
    });
    box.innerHTML = html;
  }
  function chipItems() {
    var groups = [];
    Object.keys(t('groups')).forEach(function (k) {
      groups.push({ key: k, label: t('groups')[k] });
    });
    return groups;
  }
  function iucnItems() {
    return ['CR', 'EN', 'VU', 'LC'].map(function (k) {
      return { key: k, label: t('iucnShort')[k] };
    });
  }

  var gBox = document.getElementById('filterGroup');
  var iBox = document.getElementById('filterIucn');
  gBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-key]');
    if (!b) return;
    state.group = b.getAttribute('data-key');
    renderChips('filterGroup', chipItems(), state.group);
    renderCards();
  });
  iBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-key]');
    if (!b) return;
    state.iucn = b.getAttribute('data-key');
    renderChips('filterIucn', iucnItems(), state.iucn);
    renderCards();
  });

  /* ---------- 物种卡片 ---------- */
  function cardHtml(sp) {
    var l10 = sp.l10n[lang];
    var zones = sp.reach.map(function (z) {
      return '<span class="tag">' + esc(t('zones')[z]) + '</span>';
    }).join('');
    var habitats = l10.habitat.map(function (h) {
      return '<span class="tag">' + esc(h) + '</span>';
    }).join('');
    return '' +
      '<article class="card" data-id="' + sp.id + '" data-group="' + sp.group + '" data-iucn="' + sp.iucn + '">' +
        thumbHtml(sp, l10.name) +
        '<div class="card-head">' +
          '<h3 class="card-name">' + esc(l10.name) + '</h3>' +
          '<p class="card-sci">' + esc(sp.sci) + '</p>' +
        '</div>' +
        '<div class="badges">' +
          '<span class="badge badge-grp">' + esc(t('groups')[sp.group]) + '</span>' +
          '<span class="badge iucn-' + sp.iucn + '" title="' + esc(t('iucnFull')[sp.iucn]) + '">' + esc(t('iucnShort')[sp.iucn]) + '</span>' +
        '</div>' +
        '<p class="card-desc">' + esc(l10.desc) + '</p>' +
        '<div class="meta">' +
          '<h4>' + esc(t('distLabel')) + '</h4><div>' + zones + '</div>' +
          '<h4>' + esc(t('habitatLabel')) + '</h4><div>' + habitats + '</div>' +
          '<h4>' + esc(t('roleLabel')) + '</h4><p class="role">' + esc(l10.role) + '</p>' +
        '</div>' +
        '<div class="card-links">' +
          '<a href="' + gbifUrl(sp.sci) + '" target="_blank" rel="noopener">' + esc(t('srcGbsi')) + '</a>' +
          '<a href="' + iucnUrl(sp.sci) + '" target="_blank" rel="noopener">' + esc(t('srcIucn')) + '</a>' +
        '</div>' +
      '</article>';
  }

  /* 图片占位：sp.img 非空时渲染真实图片，否则显示占位容器。
   * 后续补充图片时，只需把图片放到 species/img/ 下并给该物种的 img 字段赋值相对路径，
   * 无需改动页面布局。 */
  function thumbHtml(sp, name) {
    if (sp.img) {
      return '<figure class="thumb"><img src="' + esc(sp.img) + '" alt="' + esc(name) + '" loading="lazy"></figure>';
    }
    return '<figure class="thumb thumb--empty"><span class="thumb-hint">' + esc(t('imgSoon')) + '</span></figure>';
  }

  function renderCards() {
    var visible = 0;
    var html = DATA.species.map(function (sp) {
      if (state.group !== 'all' && sp.group !== state.group) return '';
      if (state.iucn !== 'all' && sp.iucn !== state.iucn) return '';
      visible++;
      return cardHtml(sp);
    }).join('');
    document.getElementById('cards').innerHTML = html;
    document.getElementById('count').textContent = t('count').replace('{n}', visible);
  }

  /* ---------- 整体渲染 ---------- */
  function renderAll() {
    renderLangs();
    renderSearch();
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    renderChips('filterGroup', chipItems(), state.group);
    renderChips('filterIucn', iucnItems(), state.iucn);
    renderCards();
    renderFooter();
  }

  function renderFooter() {
    var srcHtml = DATA.ui[lang].sources.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a></li>';
    }).join('');
    document.getElementById('srcList').innerHTML = srcHtml;
    document.getElementById('footNote').textContent = t('footNote');
    document.getElementById('updated').textContent = t('updated');
  }

  renderAll();
})();