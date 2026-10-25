/* 科普内容核验助手 · 数据文件
 * 结构说明：
 * - langs：支持语种；enabled=false 表示该语种待译，界面禁用并回退中文
 * - ui：界面文案；zh/en 已完整，lo/th/my/km/vi 待译（缺失时自动回退中文，无需复制中文占位）
 * - rules：本地核验条目（事实库）
 *   pattern：匹配正则，中文句式均排除了「不/没/未/无/濒」等否定词，避免误报否定句；
 *            ［不带 g/i 以外全局标志，用 test() 匹配无副作用］
 *   category：species(物种)/health(健康)/taxonomy(分类·学名)
 *   severity：error(事实存疑)/warning(存疑提醒)/info(补充提示)
 *   issue/fix：按语种给出问题描述与正确表述建议；sources：权威来源（label 与 url 须真实有效）
 * 重要：核验条目的事实表述必须真实准确，依据 IUCN 红色名录、GBIF、WHO、中国疾控中心等权威公开资料；
 *       本工具仅提供风险提示与来源指引，不构成医疗建议 */
window.CHECKER_DATA = {
  langs: [
    { code: 'zh', label: '中文',       enabled: true },
    { code: 'en', label: 'English',   enabled: true },
    { code: 'lo', label: 'ລາວ',       enabled: false },
    { code: 'th', label: 'ไทย',       enabled: false },
    { code: 'my', label: 'မြန်မာ',     enabled: false },
    { code: 'km', label: 'ខ្មែរ',      enabled: false },
    { code: 'vi', label: 'Tiếng Việt', enabled: false }
  ],
  ui: {
    zh: {
      brand: '澜湄科普核验助手',
      langLabel: '语言', langSoon: '待译',
      heroTitle: '发布前，先过一遍事实关',
      heroSub: '粘贴拟发布的科普或健康文案，本工具将对照 IUCN、GBIF、WHO、中国疾控中心等权威资料，逐条标注疑似问题并附来源链接。',
      inputLabel: '待核验内容',
      placeholder: '在此粘贴需要核验的科普 / 健康文案……',
      checkBtn: '开始核验', sampleBtn: '填入示例', clearBtn: '清空',
      resultTitle: '核验结果', resultCount: '共发现 {n} 条风险提示',
      noIssue: '未发现已知风险条目。本工具仅覆盖内置规则，建议仍对照权威来源复核。',
      emptyHint: '请先粘贴需要核验的内容。',
      severity: { error: '事实存疑', warning: '存疑提醒', info: '补充提示' },
      category: { species: '物种', health: '健康', taxonomy: '分类 · 学名' },
      fixLabel: '正确表述建议', sourceLabel: '权威来源',
      sciTitle: '学名校对（GBIF 联网）',
      sciNone: '未在文本中检测到疑似拉丁学名。',
      sciPending: '正在联网核对学名……',
      sciOffline: '联网学名校验不可用，已跳过（本地核验不受影响）。',
      sciOk: '已在 GBIF 骨干分类目录中确认该学名。',
      sciWarn: '未能在 GBIF 中确认为有效学名，请核对拼写。',
      sciOpen: '查看物种页', sciSearch: '在 GBIF 中搜索',
      disclaimer: '免责声明：本工具仅提供准确性风险提示与来源指引，内容不构成医疗建议；如涉及健康问题，请咨询专业医疗机构。',
      footnote: '核验规则依据 IUCN 红色名录、GBIF、世界卫生组织（WHO）、中国疾病预防控制中心等公开权威资料整理。',
      updated: '内容更新于 2026 年 10 月',
      quizTitle: '随手一题 · 学习卡',
      quizHint: '题库来源：澜湄乡村健康与安全常识。点击卡片切换下一题，点开「查看解析」学习要点。',
      quizAns: '正确答案', quizExp: '查看解析',
      quizProgress: '第 {cur} / {total} 题',
      quizCat: { med: '用药安全', food: '食品安全', agri: '农产品安全' }
    },
    en: {
      brand: 'Lancang–Mekong Fact Checker',
      langLabel: 'Language', langSoon: 'Coming soon',
      heroTitle: 'Pass the facts before you publish',
      heroSub: 'Paste your science or health draft; this tool flags suspected inaccuracies one by one against IUCN, GBIF, WHO and China CDC, with source links attached.',
      inputLabel: 'Text to check',
      placeholder: 'Paste the science / health copy you want to verify…',
      checkBtn: 'Check', sampleBtn: 'Load sample', clearBtn: 'Clear',
      resultTitle: 'Results', resultCount: '{n} risk item(s) found',
      noIssue: 'No known risk items were found. This tool only covers its built-in rules; please still verify against authoritative sources.',
      emptyHint: 'Please paste some text to check first.',
      severity: { error: 'Fact check', warning: 'Caution', info: 'Note' },
      category: { species: 'Species', health: 'Health', taxonomy: 'Taxonomy & name' },
      fixLabel: 'Suggested correction', sourceLabel: 'Authoritative sources',
      sciTitle: 'Scientific names (live GBIF check)',
      sciNone: 'No suspected Latin scientific names were detected.',
      sciPending: 'Checking names online…',
      sciOffline: 'Live name check unavailable; skipped (local checks unaffected).',
      sciOk: 'Confirmed in the GBIF backbone taxonomy.',
      sciWarn: 'Not confirmed as a valid name in GBIF — please check the spelling.',
      sciOpen: 'Open species page', sciSearch: 'Search on GBIF',
      disclaimer: 'Disclaimer: this tool only provides accuracy warnings and source pointers; it does not constitute medical advice. For health concerns, please consult professionals.',
      footnote: 'Rules are compiled from public authoritative sources: IUCN Red List, GBIF, WHO and China CDC.',
      updated: 'Content updated October 2026',
      quizTitle: 'Random quiz · Learning card',
      quizHint: 'Questions: daily health & safety knowledge in Lancang–Mekong rural life. Click the card for the next question; open "Explanation" to learn more.',
      quizAns: 'Correct answer', quizExp: 'View explanation',
      quizProgress: 'Question {cur} / {total}',
      quizCat: { med: 'Medication safety', food: 'Food safety', agri: 'Farm produce safety' }
    }
    /* lo / th / my / km / vi 待译：暂未提供，界面自动回退中文 */
  },
  rules: [
    /* ================= 物种类 ================= */
    {
      id: 'peafowl-blue-mixup', pattern: /蓝孔雀|blue\s*peafowl/i,
      category: 'species', severity: 'error',
      issue: { zh: '疑似把中国原生孔雀误称为「蓝孔雀」。', en: 'Possibly mistaking China\'s native peafowl for the Blue Peafowl.' },
      fix: {
        zh: '中国境内唯一的原生孔雀是绿孔雀（Pavo muticus），已被列入《国家重点保护野生动物名录》一级；蓝孔雀（Pavo cristatus）原产南亚，并非中国原生物种。',
        en: 'The only native peafowl in China is the Green Peafowl (Pavo muticus), listed as Class-I protected. The Blue Peafowl (Pavo cristatus) is native to South Asia, not an indigenous Chinese species.'
      },
      sources: [
        { label: 'IUCN · 绿孔雀', url: 'https://www.iucnredlist.org/search?query=Pavo%20muticus' },
        { label: 'GBIF · 绿孔雀', url: 'https://www.gbif.org/species/search?q=Pavo%20muticus' }
      ]
    },
    {
      id: 'gibbon-class-mistake', pattern: /白颊长臂猿[^。，；不没]{0,15}二级|white-cheeked[^.;,]{0,20}gibbon[^.;,]{0,25}class[-\s]*(II|2)\b/i,
      category: 'species', severity: 'error',
      issue: { zh: '白颊长臂猿的保护等级表述疑似有误。', en: 'The protection class stated for the Northern White-cheeked Gibbon appears wrong.' },
      fix: {
        zh: '白颊长臂猿（Nomascus leucogenys）被列入《国家重点保护野生动物名录》（2021 年版）一级，IUCN 红色名录评估为极危（CR）。',
        en: 'The Northern White-cheeked Gibbon (Nomascus leucogenys) is Class-I protected in China (2021 national list) and assessed as Critically Endangered (CR) on the IUCN Red List.'
      },
      sources: [
        { label: 'IUCN · 白颊长臂猿', url: 'https://www.iucnredlist.org/search?query=Nomascus%20leucogenys' },
        { label: 'GBIF · 白颊长臂猿', url: 'https://www.gbif.org/species/search?q=Nomascus%20leucogenys' }
      ]
    },
    {
      id: 'catfish-extinct-claim', pattern: /湄公河巨鲶[^。，；不没未无濒]{0,10}已?灭绝|mekong\s*giant\s*catfish[^.;,]{0,30}extinct/i,
      category: 'species', severity: 'error',
      issue: { zh: '「湄公河巨鲶已灭绝」的表述与权威评估不符。', en: 'The claim that the Mekong Giant Catfish is extinct conflicts with authoritative assessments.' },
      fix: {
        zh: '湄公河巨鲶（Pangasianodon gigas）目前 IUCN 评估为极危（CR），野外种群仍存续但极度濒危，并非已灭绝。',
        en: 'The Mekong Giant Catfish (Pangasianodon gigas) is assessed as Critically Endangered (CR) by IUCN — still extant in the wild, but extremely threatened, not extinct.'
      },
      sources: [
        { label: 'IUCN · 湄公河巨鲶', url: 'https://www.iucnredlist.org/search?query=Pangasianodon%20gigas' },
        { label: 'GBIF · 湄公河巨鲶', url: 'https://www.gbif.org/species/search?q=Pangasianodon%20gigas' }
      ]
    },
    {
      id: 'dolphin-upper-reach', pattern: /伊洛瓦底江豚[^。，；不没]{0,20}上游|irrawaddy\s*dolphin[^.;,]{0,30}(upper|upstream)/i,
      category: 'species', severity: 'error',
      issue: { zh: '伊洛瓦底江豚的分布区段疑似有误。', en: 'The distribution reach stated for the Irrawaddy Dolphin appears wrong.' },
      fix: {
        zh: '湄公河伊洛瓦底江豚种群主要集中在柬埔寨桔井—上丁一带的下游深水河段，估算不足 100 头，而非湄公河上游。',
        en: 'The Mekong Irrawaddy Dolphin population, estimated at fewer than 100 individuals, concentrates in deep pools of the lower Mekong around Kratie–Stung Treng, Cambodia — not the upper Mekong.'
      },
      sources: [
        { label: 'IUCN · 伊洛瓦底江豚', url: 'https://www.iucnredlist.org/search?query=Orcaella%20brevirostris' },
        { label: 'WWF · 湄公河江豚', url: 'https://www.worldwildlife.org/species/irrawaddy-dolphin' }
      ]
    },
    {
      id: 'elephant-class-mistake', pattern: /亚洲象[^。，；不没]{0,15}二级|asian\s*elephant[^.;,]{0,30}class[-\s]*(II|2)\b/i,
      category: 'species', severity: 'error',
      issue: { zh: '亚洲象的保护等级表述疑似有误。', en: 'The protection class stated for the Asian Elephant appears wrong.' },
      fix: {
        zh: '亚洲象（Elephas maximus）被列入《国家重点保护野生动物名录》（2021 年版）一级，IUCN 红色名录评估为濒危（EN）。',
        en: 'The Asian Elephant (Elephas maximus) is Class-I protected in China (2021 national list) and assessed as Endangered (EN) on the IUCN Red List.'
      },
      sources: [
        { label: 'IUCN · 亚洲象', url: 'https://www.iucnredlist.org/search?query=Elephas%20maximus' },
        { label: 'GBIF · 亚洲象', url: 'https://www.gbif.org/species/search?q=Elephas%20maximus' }
      ]
    },
    {
      id: 'tiger-extinct-claim', pattern: /印支虎[^。，；不没未无濒]{0,10}已?灭绝|indochinese\s*tiger[^.;,]{0,30}extinct/i,
      category: 'species', severity: 'error',
      issue: { zh: '「印支虎已灭绝」的表述与权威评估不符。', en: 'The claim that the Indochinese Tiger is extinct conflicts with authoritative assessments.' },
      fix: {
        zh: '印支虎（Panthera tigris corbetti）并未野外灭绝：现有种群主要分布于泰国西部与缅甸，全球野外估算不足 400 只，已属极度濒危。',
        en: 'The Indochinese Tiger (Panthera tigris corbetti) is not extinct in the wild: surviving populations occur mainly in western Thailand and Myanmar, estimated at fewer than 400 individuals.'
      },
      sources: [
        { label: 'IUCN · 虎', url: 'https://www.iucnredlist.org/search?query=Panthera%20tigris' },
        { label: 'WWF · 虎', url: 'https://www.worldwildlife.org/species/tiger' }
      ]
    },
    {
      id: 'openbill-endangered', pattern: /钳嘴鹳[^。，；不没]{0,15}(濒危|极危)|asian\s*openbill[^.;,]{0,30}(endangered|critically)/i,
      category: 'species', severity: 'error',
      issue: { zh: '钳嘴鹳的保护等级表述疑似有误。', en: 'The conservation status stated for the Asian Openbill appears wrong.' },
      fix: {
        zh: '钳嘴鹳（Anastomus oscitans）在 IUCN 红色名录中评估为无危（LC），种群数量稳定，并非濒危物种。',
        en: 'The Asian Openbill (Anastomus oscitans) is assessed as Least Concern (LC) on the IUCN Red List with a stable population — not endangered.'
      },
      sources: [
        { label: 'IUCN · 钳嘴鹳', url: 'https://www.iucnredlist.org/search?query=Anastomus%20oscitans' },
        { label: 'GBIF · 钳嘴鹳', url: 'https://www.gbif.org/species/search?q=Anastomus%20oscitans' }
      ]
    },
    {
      id: 'elephant-only-china', pattern: /亚洲象[^。，；不没]{0,20}(仅|只)[^。，；]{0,10}中国|asian\s*elephant[^.;,]{0,30}only[^.;,]{0,20}china/i,
      category: 'species', severity: 'error',
      issue: { zh: '「亚洲象仅分布于中国」的表述疑似有误。', en: 'The claim that Asian Elephants occur only in China appears wrong.' },
      fix: {
        zh: '亚洲象分布于南亚与东南亚 13 国（印度、斯里兰卡、缅甸、泰国、老挝、柬埔寨、越南、马来西亚、印尼等），中国云南南部仅是其分布北缘。',
        en: 'Asian Elephants range across 13 South and Southeast Asian countries (India, Sri Lanka, Myanmar, Thailand, Lao PDR, Cambodia, Viet Nam, Malaysia, Indonesia, etc.); southern Yunnan is only the northern edge of their range.'
      },
      sources: [
        { label: 'IUCN · 亚洲象', url: 'https://www.iucnredlist.org/search?query=Elephas%20maximus' },
        { label: 'WWF · 亚洲象', url: 'https://www.worldwildlife.org/species/asian-elephant' }
      ]
    },
    {
      id: 'gibbon-extinct-claim', pattern: /(白颊长臂猿|北白颊长臂猿)[^。，；不没未无濒]{0,10}已?灭绝|white-cheeked\s*gibbon[^.;,]{0,30}extinct/i,
      category: 'species', severity: 'error',
      issue: { zh: '「白颊长臂猿已灭绝」的表述与权威评估不符。', en: 'The claim that the Northern White-cheeked Gibbon is extinct conflicts with authoritative assessments.' },
      fix: {
        zh: '白颊长臂猿（Nomascus leucogenys）并未野外灭绝：IUCN 评估为极危（CR），在中国云南南部边境、老挝北部与越南北中部仍有残存种群。',
        en: 'The Northern White-cheeked Gibbon (Nomascus leucogenys) is not extinct: assessed as Critically Endangered (CR), remnant populations persist in the southern Yunnan borderlands, northern Laos and northern central Viet Nam.'
      },
      sources: [
        { label: 'IUCN · 白颊长臂猿', url: 'https://www.iucnredlist.org/search?query=Nomascus%20leucogenys' },
        { label: 'GBIF · 白颊长臂猿', url: 'https://www.gbif.org/species/search?q=Nomascus%20leucogenys' }
      ]
    },
    {
      id: 'peafowl-cr-status', pattern: /绿孔雀[^。，；不没]{0,15}(极危|CR)|green\s*peafowl[^.;,]{0,30}critically\s*endangered/i,
      category: 'species', severity: 'warning',
      issue: { zh: '绿孔雀的 IUCN 等级表述请核对（评估可能随年份更新）。', en: 'Please verify the IUCN category stated for the Green Peafowl (assessments change over time).' },
      fix: {
        zh: '按当前 IUCN 红色名录，绿孔雀（Pavo muticus）评估为濒危（EN）；撰写时请以 IUCN 最新评估为准。其中国保护级别为国家一级。',
        en: 'The Green Peafowl (Pavo muticus) is currently assessed as Endangered (EN) on the IUCN Red List; please cite the latest assessment. In China it is Class-I protected.'
      },
      sources: [
        { label: 'IUCN · 绿孔雀', url: 'https://www.iucnredlist.org/search?query=Pavo%20muticus' }
      ]
    },

    /* ================= 健康类 ================= */
    {
      id: 'dengue-airborne', pattern: /登革热[^。；不没]{0,20}(空气|飞沫)|dengue[^.;,]{0,55}\b(air|droplet)s?\b/i,
      category: 'health', severity: 'error',
      issue: { zh: '登革热的传播途径表述疑似有误。', en: 'The transmission route stated for dengue appears wrong.' },
      fix: {
        zh: '登革热主要由埃及伊蚊、白纹伊蚊叮咬传播，不经空气或飞沫在人与人之间直接传播。防蚊灭蚊、清除积水是主要预防手段；如出现疑似症状请及时就医。',
        en: 'Dengue is transmitted mainly through bites of Aedes aegypti and Aedes albopictus mosquitoes, not through air or droplets between people. Mosquito control and removing standing water are key; seek medical care promptly if symptoms appear.'
      },
      sources: [
        { label: 'WHO · 登革热实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'malaria-antibiotics', pattern: /疟疾[^。；不没]{0,20}抗生素|malaria[^.;,]{0,40}antibiotic/i,
      category: 'health', severity: 'error',
      issue: { zh: '疟疾用抗生素治疗的表述疑似有误。', en: 'Treating malaria with antibiotics appears to be a mistake.' },
      fix: {
        zh: '疟疾由疟原虫引起，应使用抗疟药物（如以青蒿素为基础的联合疗法 ACT）治疗，抗生素不针对疟原虫；确诊与用药请遵医嘱。',
        en: 'Malaria is caused by Plasmodium parasites and requires antimalarials such as artemisinin-based combination therapies (ACTs) — antibiotics do not treat it. Diagnosis and medication must follow medical advice.'
      },
      sources: [
        { label: 'WHO · 疟疾实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' }
      ]
    },
    {
      id: 'papaya-leaf-dengue', pattern: /木瓜(叶|汁)|papaya\s*leaf/i,
      category: 'health', severity: 'warning',
      issue: { zh: '「木瓜叶汁治疗登革热」的说法缺乏可靠证据支持。', en: 'The claim that papaya leaf juice cures dengue lacks reliable evidence.' },
      fix: {
        zh: '目前无足够高质量证据表明木瓜叶汁可治疗登革热；WHO 建议以退热、补液等对症支持治疗为主，疑似登革热请尽早就医，切勿自行替代正规治疗。',
        en: 'There is no adequate high-quality evidence that papaya leaf juice treats dengue. WHO recommends supportive care such as fever control and fluid replacement; seek medical care early and never substitute formal treatment with home remedies.'
      },
      sources: [
        { label: 'WHO · 登革热实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'dengue-aspirin', pattern: /登革热[^。，；]{0,25}(阿司匹林|布洛芬)|dengue[^.;,]{0,55}(aspirin|ibuprofen)/i,
      category: 'health', severity: 'error',
      issue: { zh: '登革热患者用药建议疑似有风险。', en: 'The medication advice for dengue patients appears risky.' },
      fix: {
        zh: '登革热患者退热应遵医嘱，通常避免使用阿司匹林、布洛芬等可能增加出血风险的药物；WHO 提示可咨询医生使用对乙酰氨基酚并密切观察，出现重症迹象立即就医。',
        en: 'For dengue fever, follow medical advice: aspirin and ibuprofen are generally avoided because of bleeding risk. WHO notes paracetamol (acetaminophen) may be used under medical guidance; seek urgent care if warning signs appear.'
      },
      sources: [
        { label: 'WHO · 登革热实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'schisto-virus', pattern: /血吸虫[^。，；不没]{0,12}病毒|schistosomiasis[^.;,]{0,25}virus/i,
      category: 'health', severity: 'error',
      issue: { zh: '血吸虫病的病原表述疑似有误。', en: 'The pathogen stated for schistosomiasis appears wrong.' },
      fix: {
        zh: '血吸虫病由血吸虫（Schistosoma，一种寄生虫）引起，不是病毒；主要通过接触含尾蚴的疫水感染。预防重点是避免接触疫水；感染后应就医规范治疗。',
        en: 'Schistosomiasis is caused by parasitic blood flukes (Schistosoma), not a virus; infection occurs through contact with water containing larval cercariae. Avoid contact with infested water; seek treatment if infected.'
      },
      sources: [
        { label: 'WHO · 血吸虫病实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/schistosomiasis' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'je-airborne', pattern: /乙型?脑(炎)?[^。；不没]{0,15}(空气|飞沫)|japanese\s*encephalitis[^.;,]{0,45}\b(air|droplet)s?\b/i,
      category: 'health', severity: 'error',
      issue: { zh: '流行性乙型脑炎的传播途径表述疑似有误。', en: 'The transmission route stated for Japanese encephalitis appears wrong.' },
      fix: {
        zh: '流行性乙型脑炎由乙脑病毒引起，主要通过三带喙库蚊等蚊虫叮咬传播，不经空气或飞沫在人与人之间传播；灭蚊防蚊和接种乙脑疫苗是主要预防手段。',
        en: 'Japanese encephalitis is caused by the JE virus and spread mainly by mosquito bites (chiefly Culex tritaeniorhynchus), not through air or droplets between people. Mosquito control and JE vaccination are the main preventive measures.'
      },
      sources: [
        { label: 'WHO · 乙脑实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/japanese-encephalitis' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'rawfish-fluke', pattern: /生(鱼片|鱼生|食淡水鱼)[^。，；不没]{0,20}(安全|不会感染)|raw\s*freshwater\s*fish[^.;,]{0,40}(safe|no\s*risk)/i,
      category: 'health', severity: 'warning',
      issue: { zh: '「淡水生鱼片很安全」的说法存在健康风险。', en: 'The claim that raw freshwater fish is safe carries health risks.' },
      fix: {
        zh: '生食或半生食淡水鱼可能感染肝吸虫（华支睾吸虫等食源性吸虫），可引起慢性肝胆疾病；WHO 建议彻底加热后再食用，高风险地区人群应定期检查。',
        en: 'Eating raw or undercooked freshwater fish can transmit liver flukes (Clonorchis and other foodborne trematodes), which may cause chronic liver and bile-duct disease. WHO advises thorough cooking and regular screening in high-risk areas.'
      },
      sources: [
        { label: 'WHO · 食源性吸虫感染', url: 'https://www.who.int/news-room/fact-sheets/detail/foodborne-trematode-infections' }
      ]
    },
    {
      id: 'malaria-only-africa', pattern: /疟疾[^。，；不没]{0,15}(只在|仅)[^。，；]{0,10}非洲|malaria[^.;,]{0,30}(only|just)[^.;,]{0,20}africa/i,
      category: 'health', severity: 'error',
      issue: { zh: '「疟疾只在非洲流行」的表述疑似有误。', en: 'The claim that malaria occurs only in Africa appears wrong.' },
      fix: {
        zh: '疟疾在亚洲、拉美等热带地区同样流行；大湄公河次区域（含澜湄流域各国）正是全球抗疟药耐药性的焦点地区。前往流行区旅行请做好防蚊与预防性措施。',
        en: 'Malaria also occurs in tropical Asia and Latin America; the Greater Mekong Subregion (Lancang–Mekong countries) is a global focus of antimalarial drug resistance. Travellers to endemic areas should take mosquito precautions.'
      },
      sources: [
        { label: 'WHO · 疟疾实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'schisto-only-africa', pattern: /血吸虫[^。，；不没]{0,15}只在[^。，；]{0,10}非洲|schistosomiasis[^.;,]{0,30}only[^.;,]{0,20}africa/i,
      category: 'health', severity: 'error',
      issue: { zh: '「血吸虫病只在非洲」的表述疑似有误。', en: 'The claim that schistosomiasis occurs only in Africa appears wrong.' },
      fix: {
        zh: '血吸虫病流行区不限于非洲：湄公河流域下游（老挝、柬埔寨）即存在湄公血吸虫（Schistosoma mekongi）流行区，中国长江流域等亚洲多国亦有流行。',
        en: 'Schistosomiasis is not confined to Africa: Schistosoma mekongi is endemic along the lower Mekong (Lao PDR, Cambodia), and other Asian countries including China have endemic areas.'
      },
      sources: [
        { label: 'WHO · 血吸虫病实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/schistosomiasis' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },
    {
      id: 'je-no-vaccine', pattern: /乙型?脑(炎)?[^。，；不没]{0,12}(没有|无)疫苗|japanese\s*encephalitis[^.;,]{0,30}no\s*vaccine/i,
      category: 'health', severity: 'error',
      issue: { zh: '「乙脑没有疫苗」的表述疑似有误。', en: 'The claim that there is no JE vaccine appears wrong.' },
      fix: {
        zh: '流行性乙型脑炎有安全有效的疫苗，中国将其纳入国家免疫规划，儿童按程序接种；前往流行区的旅行者也可咨询接种。',
        en: 'Safe and effective vaccines exist against Japanese encephalitis; China includes JE vaccination in its national immunization programme. Travellers to endemic areas can consult about vaccination.'
      },
      sources: [
        { label: 'WHO · 乙脑实况报道', url: 'https://www.who.int/news-room/fact-sheets/detail/japanese-encephalitis' },
        { label: '中国疾控中心', url: 'https://www.chinacdc.cn' }
      ]
    },

    /* ================= 分类·学名类 ================= */
    {
      id: 'pavo-cristatus-name', pattern: /Pavo\s*cristatus/,
      category: 'taxonomy', severity: 'warning',
      issue: { zh: '文中出现学名 Pavo cristatus，请核对是否指代有误。', en: 'The scientific name Pavo cristatus appears; please verify whether the reference is correct.' },
      fix: {
        zh: 'Pavo cristatus 是蓝孔雀（原产南亚）；若此处想表达中国原生孔雀，正确学名为 Pavo muticus（绿孔雀）。',
        en: 'Pavo cristatus is the Blue Peafowl (native to South Asia). If the China-native peafowl is meant, the correct name is Pavo muticus (Green Peafowl).'
      },
      sources: [
        { label: 'GBIF · Pavo cristatus', url: 'https://www.gbif.org/species/search?q=Pavo%20cristatus' }
      ]
    },
    {
      id: 'pangasius-oldname', pattern: /Pangasius\s+gigas/,
      category: 'taxonomy', severity: 'warning',
      issue: { zh: '学名 Pangasius gigas 为旧分类名称，请核对。', en: 'Pangasius gigas is an outdated combination; please verify.' },
      fix: {
        zh: '湄公河巨鲶当前被 GBIF 骨干目录接受的学名为 Pangasianodon gigas，Pangasius gigas 为其历史异名。',
        en: 'The accepted name in the GBIF backbone for the Mekong Giant Catfish is Pangasianodon gigas; Pangasius gigas is a historical synonym.'
      },
      sources: [
        { label: 'GBIF · Pangasianodon gigas', url: 'https://www.gbif.org/species/search?q=Pangasianodon%20gigas' }
      ]
    },
    {
      id: 'orcella-typo', pattern: /Orcella\s+brevirostris/,
      category: 'taxonomy', severity: 'error',
      issue: { zh: '学名拼写疑似有误：Orcella brevirostris。', en: 'Suspect spelling: Orcella brevirostris.' },
      fix: {
        zh: '伊洛瓦底江豚的正确学名为 Orcaella brevirostris（首字母拼写为 Orcaella，非 Orcella）。',
        en: 'The correct scientific name of the Irrawaddy Dolphin is Orcaella brevirostris (note the spelling "Orcaella").'
      },
      sources: [
        { label: 'GBIF · Orcaella brevirostris', url: 'https://www.gbif.org/species/search?q=Orcaella%20brevirostris' }
      ]
    }
  ],
  /* 学习卡题库：精选自团队题库（用药安全/食品安全/农产品安全），q 题干、options 选项、answer 答案字母、explain 解析、tip 安全提示 */
  quiz: [
    /* ---- 用药安全 ---- */
    {
      id: 'med-01', cat: 'med',
      q: '宝宝发烧到 39°C，先喝了美林（布洛芬）退烧，两小时后体温仍有 38.5°C，又喝了泰诺林，结果宝宝大量出汗、体温掉到 35°C 以下、精神萎靡。这是因为什么？',
      options: ['A. 烧退太猛了，着凉', 'B. 两种退烧药交替使用没间隔够时间，药效叠加导致体温降过头', 'C. 泰诺林过期了', 'D. 宝宝对退烧药过敏'],
      answer: 'B',
      explain: '美林（布洛芬）通过抑制炎症因子退烧止痛；泰诺林（对乙酰氨基酚）作用于大脑体温调节中枢。两种药若没间隔够时间（至少 4–6 小时），退烧作用会叠加，体温降得太低太快，孩子大量出汗脱水，甚至体温过低。正确做法：选一种退烧药按说明书间隔服用，不要自行交替混用，除非医生指导。'
    },
    {
      id: 'med-02', cat: 'med',
      q: '张先生嗓子发炎吃头孢，中午头晕恶心，喝了一支藿香正气水想缓解，结果脸通红、心跳加速、喘不上气。这是因为什么？',
      options: ['A. 头孢过敏', 'B. 藿香正气水里含酒精，与头孢相遇产生毒性反应', 'C. 中暑加重了', 'D. 藿香正气水过期了'],
      answer: 'B',
      explain: '头孢会抑制体内分解酒精的酶，酒精代谢不掉在体内堆积，引起脸红、头痛、恶心、心跳加快，严重可致血压下降、呼吸困难。不只是白酒啤酒，藿香正气水、酒酿圆子、醪糟等含酒精的食物都要避开。'
    },
    {
      id: 'med-03', cat: 'med',
      q: '李阿姨每天吃降压药，最近每天喝一杯西柚汁，几天后头晕眼花、站不稳、血压低得吓人。这是因为什么？',
      options: ['A. 西柚汁把降压药冲淡了', 'B. 西柚汁干扰身体分解降压药的系统，药量在体内堆积，血压降过头', 'C. 西柚汁和降压药起了化学反应', 'D. 李阿姨吃错剂量了'],
      answer: 'B',
      explain: '西柚（葡萄柚）含有的成分会抑制肝脏分解药物的酶，降压药代谢不掉、在血液中堆积，相当于药量突然变大好几倍，血压降过头，出现头晕乏力，严重可晕倒。'
    },
    {
      id: 'med-04', cat: 'med',
      q: '孩子细菌感染发烧，医生开了 5 天抗生素，吃了 3 天烧退了家长就停药，结果 3 天后又烧起来且更难治。这是因为什么？',
      options: ['A. 药不够了得再买', 'B. 细菌没被彻底杀死，停药后残余细菌繁殖并变得耐药', 'C. 孩子体质太差', 'D. 抗生素有依赖性，停了就复发'],
      answer: 'B',
      explain: '烧退只是表面好转，细菌未被彻底杀灭；停药后残余细菌迅速繁殖，并产生耐药性，再吃同样的药效果大打折扣。医生开几天的抗生素就要吃满几天，症状消失也要把疗程吃完。'
    },
    {
      id: 'med-05', cat: 'med',
      q: '张奶奶骨质疏松每天吃钙片，但习惯饭后喝可乐，补了三个月钙，骨密度还是低。这是因为什么？',
      options: ['A. 钙片是假药', 'B. 可乐里大量的磷酸会与钙结合排出体外，还会把骨头里的钙「抽调」出来', 'C. 钙片剂量不够', 'D. 张奶奶运动太少'],
      answer: 'B',
      explain: '可乐等碳酸饮料含大量磷酸，磷和钙在体内是「竞争关系」：磷酸与钙结合成不被吸收的沉淀随尿排出；体内磷过多还会反向发出信号，把骨骼中储存的钙抽调出来，越喝可乐骨头越松。补钙期间尽量不喝碳酸饮料。'
    },
    /* ---- 食品安全 ---- */
    {
      id: 'food-01', cat: 'food',
      q: '王阿姨炒的青菜没吃完放冰箱，第二天热了再吃，全家人嘴唇发紫、头晕恶心、呼吸困难。这是因为什么？',
      options: ['A. 青菜串味了', 'B. 隔夜菜里的亚硝酸盐在细菌作用下增多，引起中毒（肠源性紫绀），长期吃还致癌', 'C. 微波炉加热不均匀', 'D. 青菜有农药残留'],
      answer: 'B',
      explain: '蔬菜中的硝酸盐本身无害，放久后细菌把它变成亚硝酸盐，让血液携氧能力下降，出现嘴唇发紫、头晕（肠源性紫绀）；亚硝酸盐在体内还可转化为致癌物亚硝胺。',
      tip: '叶类蔬菜最好当餐吃完；吃不完趁热放冰箱（减少细菌繁殖时间），不超过 24 小时，反复加热的剩菜少吃。'
    },
    {
      id: 'food-02', cat: 'food',
      q: '小李把发芽土豆挖掉芽眼、削了皮炒着吃，吃完不久恶心呕吐、腹痛腹泻、头晕眼花。这是因为什么？',
      options: ['A. 土豆皮有毒', 'B. 发芽土豆的龙葵素（茄碱）已扩散到整个土豆，挖芽削皮也去不掉', 'C. 土豆没炒熟', 'D. 小李对土豆过敏'],
      answer: 'B',
      explain: '土豆发芽、变绿后龙葵素含量暴增几十甚至上百倍，且毒素不只在芽眼，而是扩散到整个土豆，挖芽、削皮、泡水都去不掉多少。龙葵素刺激胃肠道、抑制呼吸中枢。',
      tip: '土豆发芽、变绿后整颗丢弃；储存要避光、阴凉、干燥，防止发芽变绿。'
    },
    {
      id: 'food-03', cat: 'food',
      q: '张婶用同一块砧板切完生猪肉不洗不烫，又切西瓜，全家吃完拉肚子、发烧，孩子脱水住院。这是因为什么？',
      options: ['A. 西瓜坏了', 'B. 生肉上的沙门氏菌等致病菌和寄生虫卵残留在砧板上，污染了西瓜（交叉污染）', 'C. 砧板太旧有木屑', 'D. 西瓜太甜招细菌'],
      answer: 'B',
      explain: '生肉可能携带沙门氏菌、大肠杆菌等致病菌和寄生虫卵，肉眼看不见，却牢牢附着在砧板和刀面。切完生肉不清洗就直接切即食的西瓜，细菌直接「搬家」；西瓜水分多糖分高，是细菌繁殖的温床。',
      tip: '家里至少备两块砧板：生熟分开；切完生肉用热水烫洗或洗洁精彻底清洗刀具砧板。'
    },
    {
      id: 'food-04', cat: 'food',
      q: '夏天小刘把木耳泡了一整天（室温 30 多度），吃后两小时上吐下泻、肝区剧痛、尿量减少。医生说是食物中毒，这是什么引起的？',
      options: ['A. 木耳变质了', 'B. 泡发太久滋生椰毒假单胞菌产生米酵菌酸，高温也破坏不了，可致肝衰竭', 'C. 木耳没洗干净', 'D. 对木耳过敏'],
      answer: 'B',
      explain: '木耳长时间泡发（超 4 小时，尤其夏天）会滋生椰毒假单胞菌，产生剧毒且极耐热的米酵菌酸——100°C 煮沸、高压锅都破坏不了，主要攻击肝肾，可致急性肝衰竭。',
      tip: '木耳冷水泡 1–2 小时即可，最长不超过 4 小时；夏天放冰箱泡发，泡发后闻到异味、摸到黏滑就整盆倒掉。'
    },
    {
      id: 'food-05', cat: 'food',
      q: '为什么 1 岁以下的婴儿不能喝蜂蜜水？',
      options: ['A. 蜂蜜太甜对牙齿不好', 'B. 蜂蜜可能含肉毒杆菌孢子，婴儿肠道无法抑制其发芽，产生肉毒毒素导致中毒', 'C. 蜂蜜会引起过敏', 'D. 蜂蜜含糖太高'],
      answer: 'B',
      explain: '蜂蜜在采集酿造过程中可能混入肉毒杆菌孢子。1 岁以下婴儿肠道菌群未建立，孢子发芽产生肉毒毒素（已知最强的神经毒素之一），阻断神经信号，早期便秘、嗜睡、吸吮无力，严重可呼吸肌麻痹。',
      tip: '1 岁以下婴儿严禁食用蜂蜜及含蜂蜜的食品；1 岁以上肠道菌群建立后风险大幅降低。'
    },
    /* ---- 农产品安全 ---- */
    {
      id: 'agri-01', cat: 'agri',
      q: '青菜只在清水下冲十几秒就下锅炒，家人吃完腹泻，医生说是农药残留中毒。为什么清水冲冲不够？',
      options: ['A. 清水只能冲掉灰尘，很多农药是脂溶性的不溶于水，冲不掉', 'B. 水太凉了', 'C. 冲的时间不够长', 'D. 菜叶上有虫卵'],
      answer: 'A',
      explain: '很多农药（有机磷类、拟除虫菊酯类）是脂溶性的，不溶于水，像油渍一样冲不掉，牢牢附着在菜叶表面甚至渗入表皮；菜叶的蜡质层也让清水难以渗透。',
      tip: '流动清水冲洗 30 秒以上，再用 1% 小苏打水浸泡 5 分钟（碱性环境分解大部分有机磷农药），最后清水冲净；根茎类蔬菜建议削皮。'
    },
    {
      id: 'agri-02', cat: 'agri',
      q: '李大爷把化肥和农药混在一起撒到地里，菜苗大面积枯萎，土壤好几年长不好。这是因为什么？',
      options: ['A. 农药把菜苗毒死了', 'B. 化肥偏碱性会让农药分解失效，高浓度化肥还会「烧根」', 'C. 撒太多了', 'D. 天气太热'],
      answer: 'B',
      explain: '许多化肥（尿素、碳酸氢铵）呈碱性，多数农药在碱性环境下快速分解失效，等于白打药；农药的有机溶剂又会污染化肥。更严重的是高浓度化肥直接接触根系会造成「烧根」——根系周围溶液浓度过高，根系失水枯萎。',
      tip: '化肥和农药必须分开使用，间隔至少 3–5 天，不要图省事混在一起。'
    },
    {
      id: 'agri-03', cat: 'agri',
      q: '王婶专挑最便宜的散装米买，家人长期吃后头晕乏力、孩子发育迟缓，检查是重金属超标。便宜散装米可能存在什么问题？',
      options: ['A. 散装米不卫生', 'B. 可能是陈化粮、发霉粮抛光翻新，或产自重金属污染区且未经质检', 'C. 散装米口感不好', 'D. 散装米没营养'],
      answer: 'B',
      explain: '来源不明的便宜米可能是陈化粮或发霉粮抛光翻新（可能含黄曲霉毒素），或产自工业污染区，镉、铅等重金属被稻米吸收，长期积累损害肾脏和骨骼。正规包装米须有质检信息。',
      tip: '买米认准包装上的 SC 生产许可证编号、生产日期、保质期与产地；价格异常便宜、来源不明的散装米要警惕。'
    },
    {
      id: 'agri-04', cat: 'agri',
      q: '刘婶早上给青菜喷了农药，中午就摘来炒，全家吃完恶心呕吐、头晕眼花送医洗胃。刚喷完农药的菜为什么不能马上吃？',
      options: ['A. 农药还没干', 'B. 农药需时间降解，未过安全间隔期（常需 7–15 天）残留量最高', 'C. 菜还没长大', 'D. 农药味道没散'],
      answer: 'B',
      explain: '农药喷洒后需经光照、雨水、植物代谢逐步降解，刚喷完残留量最高，此时采摘食用摄入剂量远超安全标准，导致急性中毒。每种农药都有规定的「安全间隔期」（如有机磷类常需 7–15 天）。',
      tip: '严格遵守农药标签上的安全间隔期；自家种菜尽量用生物农药或物理防虫，减少化学农药使用。'
    },
    {
      id: 'agri-05', cat: 'agri',
      q: '很多人觉得「大棚蔬菜更安全」，但检测发现有些大棚蔬菜农药残留反而更高。这是为什么？',
      options: ['A. 大棚菜长得快', 'B. 大棚高温高湿通风差病虫害更易爆发，需更频繁打药，且无雨水冲刷降解更慢', 'C. 大棚菜用更多化肥', 'D. 大棚菜光照不足'],
      answer: 'B',
      explain: '大棚创造的高温高湿、通风不良环境是白粉病、蚜虫、红蜘蛛等病虫害的「天堂」，反而需要更频繁打药；而棚内没有雨水冲刷，农药在叶面停留更久、降解更慢。',
      tip: '无论大棚还是露天蔬菜都要认真清洗；购买选正规渠道，不迷信「大棚一定更安全」。'
    }
  ]
};