/* 物种科普数据
 * 结构说明：
 * - langs：支持语种；第 2 步起 7 语种全部启用（enabled:true）
 * - ui：界面文案，按语种存放（key 完全对齐，加语种=加一块同结构字典）
 * - species：首批跨境物种条目，l10n 内含各语种文本
 * - img：物种图片相对路径，留空则显示占位容器；补图时放 species/img/<id>.jpg 并赋值为 'img/<id>.jpg'
 * 内容依据 IUCN 红色名录、GBIF 等公开权威资料整理；分布区段为示意，不作精确定位
 * 提示：非中英文翻译为演示用最佳努力译文，正式发布前建议由母语者复核；学名与 IUCN 等级始终为权威锚点
 */
window.SPECIES_DATA = {
  langs: [
    { code: 'zh', label: '中文',      enabled: true },
    { code: 'en', label: 'English',  enabled: true },
    { code: 'lo', label: 'ລາວ',       enabled: true }, /* 老挝语   */
    { code: 'th', label: 'ไทย',       enabled: true }, /* 泰语     */
    { code: 'my', label: 'မြန်မာ',     enabled: true }, /* 缅甸语   */
    { code: 'km', label: 'ខ្មែរ',      enabled: true }, /* 柬埔寨语 */
    { code: 'vi', label: 'Tiếng Việt', enabled: true }  /* 越南语   */
  ],
  ui: {
    zh: {
      brand: '澜湄生灵',
      langLabel: '语言',
      langSoon: '即将上线',
      searchPlaceholder: '输入物种名或关键词',
      searchBtn: '搜索',
      siteGbif: 'GBIF 物种搜索',
      siteIucn: 'IUCN 红色名录搜索',
      siteChina: '中国生物物种名录检索',
      searchNoResult: '未找到匹配的物种',
      backHome: '返回主站',
      heroKicker: '澜沧江 — 湄公河 · 跨境生物多样性科普',
      heroTitle: '一江连六国，万物共家园',
      heroSub: '分类与保护等级依据 IUCN 红色名录与 GBIF 全球生物多样性信息设施整理，严肃转述，不作戏说。',
      introTitle: '为什么是“澜湄”？',
      intro: '澜沧江自中国云南出境后称湄公河，一江连起中国、缅甸、老挝、泰国、柬埔寨、越南六国。六国共享的河谷、雨林与湿地，孕育了同一张生命之网：象群沿边境森林走廊迁徙，江豚与巨鲶跨越国境洄游，候鸟随季节在各国湿地之间往返。读懂这些“跨境公民”，是守护共同家园的第一步。',
      filterGroup: '类群', filterIucn: '保护等级', all: '全部',
      groups: { mammal: '哺乳类', bird: '鸟类', fish: '鱼类', plant: '植物' },
      iucnShort: { CR: 'CR 极危', EN: 'EN 濒危', VU: 'VU 易危', LC: 'LC 无危' },
      iucnFull: { CR: '极危（Critically Endangered）', EN: '濒危（Endangered）', VU: '易危（Vulnerable）', LC: '无危（Least Concern）' },
      count: '共收录 {n} 个跨境物种（首批）',
      distLabel: '主要分布区段（示意）',
      habitatLabel: '栖息生境',
      roleLabel: '生态角色',
      imgSoon: '图片待补',
      srcGbsi: '在 GBIF 查阅物种记录',
      srcIucn: '在 IUCN 红色名录查阅',
      srcLabel: '权威来源与参考资料',
      sources: [
        { label: 'IUCN 物种红色名录', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF 全球生物多样性信息设施', url: 'https://www.gbif.org' },
        { label: 'WWF 大湄公河区域项目', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: '湄公河委员会（MRC）', url: 'https://www.mrcmekong.org' }
      ],
      footNote: '分类与保护等级整理自 IUCN 红色名录与 GBIF 公开数据（2026 年 10 月访问）；物种分布区段为示意，具体记录以权威数据库为准。',
      shareTitle: '生态共同体，是最硬的语言',
      shareText: '候鸟的翅膀、江豚的呼吸、巨鲶的洄游，从不办理签证。湄公河委员会与中老跨境联合保护区的实践说明：一条河的命运，只能由六国共同书写。本页向流域各国读者开放，欢迎用各自的母语，读同一条河。',
      disclaimer: '免责声明：本页面内容仅供科普参考，不构成政策或医疗建议。',
      updated: '内容更新于 2026 年 10 月',
      zones: {
        yun: '澜沧江 · 中国云南段', north: '湄公河 · 老挝北部（跨境热点）', mid: '湄公河 · 老挝—泰国段',
        lower: '湄公河 · 柬埔寨段', delta: '湄公河三角洲 · 越南'
      }
    },
    en: {
      brand: 'Living Lancang–Mekong',
      langLabel: 'Language', langSoon: 'Coming soon',
      searchPlaceholder: 'Enter a species name or keyword',
      searchBtn: 'Search',
      siteGbif: 'GBIF Species Search',
      siteIucn: 'IUCN Red List Search',
      siteChina: 'Species 2000 China',
      searchNoResult: 'No matching species found',
      backHome: 'Home',
      heroKicker: 'Lancang — Mekong · Transboundary Biodiversity',
      heroTitle: 'One River, Six Countries, One Shared Home',
      heroSub: 'Taxonomy and conservation status compiled from the IUCN Red List and GBIF. Facts stated seriously; nothing played for amusement.',
      introTitle: 'Why "Lancang–Mekong"?',
      intro: 'Leaving Yunnan, China, the Lancang becomes the Mekong, one river linking China, Myanmar, Lao PDR, Thailand, Cambodia and Viet Nam. The valley rainforests and wetlands shared by six countries nurture a single web of life: elephants move along cross-border forest corridors, dolphins and giant catfish migrate across frontiers, and migratory birds shuttle between national wetlands as the seasons turn. Knowing these "cross-border citizens" is the first step towards guarding our common home.',
      filterGroup: 'Group', filterIucn: 'IUCN Status', all: 'All',
      groups: { mammal: 'Mammals', bird: 'Birds', fish: 'Fish', plant: 'Plants' },
      iucnShort: { CR: 'CR Critically Endangered', EN: 'EN Endangered', VU: 'VU Vulnerable', LC: 'LC Least Concern' },
      iucnFull: { CR: 'Critically Endangered', EN: 'Endangered', VU: 'Vulnerable', LC: 'Least Concern' },
      count: '{n} transboundary species collected (first batch)',
      distLabel: 'Main reach of distribution (indicative)',
      habitatLabel: 'Habitat', roleLabel: 'Ecological role', imgSoon: 'Image coming soon',
      srcGbsi: 'View species records on GBIF', srcIucn: 'View on IUCN Red List',
      srcLabel: 'Authoritative sources & references',
      sources: [
        { label: 'IUCN Red List of Threatened Species', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF — Global Biodiversity Information Facility', url: 'https://www.gbif.org' },
        { label: 'WWF Greater Mekong Programme', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: 'Mekong River Commission (MRC)', url: 'https://www.mrcmekong.org' }
      ],
      footNote: 'Taxonomy and status compiled from public IUCN Red List and GBIF data (accessed October 2026). Reach labels are indicative; consult the authoritative databases for precise records.',
      shareTitle: 'An ecological community speaks the hardest language',
      shareText: 'Migratory wings, dolphin breaths and catfish runs never apply for visas. The practice of the Mekong River Commission and the China–Laos transboundary protected areas shows that the fate of one river must be written jointly by six countries. This page is open to all riparian readers — read the same river in your own language.',
      disclaimer: 'Disclaimer: this page is for science popularisation only and does not constitute policy or medical advice.',
      updated: 'Content updated October 2026',
      zones: {
        yun: 'Lancang · Yunnan, China', north: 'Upper Mekong · Northern Laos (transboundary hotspot)', mid: 'Middle Mekong · Laos–Thailand',
        lower: 'Lower Mekong · Cambodia', delta: 'Mekong Delta · Viet Nam'
      }
    },
    lo: {
      brand: 'ຊີວິດລ້ານຊ້າງ–ແມ່ຂອງ',
      langLabel: 'ພາສາ', langSoon: 'ກຳລັງຈະມີ',
      heroKicker: 'ລ້ານຊ້າງ — ແມ່ຂອງ · ຊີວະນາໆພັນຂ້າມຊາຍແດນ',
      heroTitle: 'ແມ່ນ້ຳໜຶ່ງສາຍ ຫົກປະເທດ ບ້ານຮ່ວມໜຶ່ງດຽວ',
      heroSub: 'ການຈັດປະເພດ ແລະ ສະຖານະອະນຸລັກ ອີງຕາມ IUCN Red List ແລະ GBIF ເຜີຍແຜ່ຢ່າງເຄັ່ງຄັດ',
      introTitle: 'ເປັນຫຍັງ “ລ້ານຊ້າງ–ແມ່ຂອງ”?',
      intro: 'ແມ່ນ້ຳລ້ານຊ້າງ ໄຫຼອອກຈາກແຂວງຢຸນນານຂອງຈີນ ກາຍເປັນແມ່ນ້ຳຂອງ ເຊື່ອມຈີນ ມຽນມາ ລາວ ໄທ ກຳປູເຈຍ ແລະ ຫວຽດນາມ. ຮ່ອມພູ ປ່າຝົນ ແລະ ດິນຊຸ່ມ ທີ່ຫົກປະເທດຮ່ວມກັນ ຫຼໍ່ລ້ຽງເຄືອຂ່າຍຊີວິດດຽວກັນ: ຝູງຊ້າງເຄື່ອນຍ້າຍຕາມແລວປ່າຂ້າມຊາຍແດນ, ປາຂ່າ ແລະ ປາບຶກ ເຄື່ອນຍ້າຍຂ້າມແດນ, ນົກອົບພະຍົບບິນໄປມາລະຫວ່າງດິນຊຸ່ມຂອງແຕ່ລະປະເທດຕາມລະດູ. ການຮູ້ຈັກ “ພົນລະເມືອງຂ້າມແດນ” ເຫຼົ່ານີ້ ແມ່ນກ້າວທຳອິດໃນການດູແລບ້ານຮ່ວມກັນ.',
      filterGroup: 'ກຸ່ມ', filterIucn: 'ສະຖານະ IUCN', all: 'ທັງໝົດ',
      groups: { mammal: 'ສັດລ້ຽງລູກດ້ວຍນົມ', bird: 'ນົກ', fish: 'ປາ', plant: 'ພືດ' },
      iucnShort: { CR: 'CR ໃກ້ສູນພັນທີ່ສຸດ', EN: 'EN ໃກ້ສູນພັນ', VU: 'VU ອ່ອນແອ', LC: 'LC ເປັນຫ່ວງໜ້ອຍ' },
      iucnFull: { CR: 'ໃກ້ສູນພັນທີ່ສຸດ (Critically Endangered)', EN: 'ໃກ້ສູນພັນ (Endangered)', VU: 'ອ່ອນແອ (Vulnerable)', LC: 'ເປັນຫ່ວງໜ້ອຍ (Least Concern)' },
      count: 'ລວບລວມ {n} ຊະນິດຂ້າມຊາຍແດນ (ຊຸດທຳອິດ)',
      distLabel: 'ເຂດການກະຈາຍຫຼັກ (ໂດຍປະມານ)',
      habitatLabel: 'ຖິ່ນອາໄສ', roleLabel: 'ບົດບາດທາງນິເວດ', imgSoon: 'ຮູບພາບກຳລັງຈະມີ',
      srcGbsi: 'ຄົ້ນຫາບັນທຶກຊະນິດທີ່ GBIF', srcIucn: 'ເບິ່ງທີ່ IUCN Red List',
      srcLabel: 'ແຫຼ່ງອ້າງອີງທີ່ເຊື່ອຖືໄດ້',
      sources: [
        { label: 'IUCN Red List of Threatened Species', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF — Global Biodiversity Information Facility', url: 'https://www.gbif.org' },
        { label: 'WWF Greater Mekong Programme', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: 'Mekong River Commission (MRC)', url: 'https://www.mrcmekong.org' }
      ],
      footNote: 'ການຈັດປະເພດຈາກ IUCN Red List ແລະ GBIF (ເຂົ້າເຖິງ ຕຸລາ 2026); ເຂດການກະຈາຍເປັນການປະມານ, ກະລຸນາກວດສອບກັບຖານຂໍ້ມູນທາງການ.',
      shareTitle: 'ລະບົບນິເວດຮ່ວມ ແມ່ນພາສາທີ່ໜັກແໜ້ນທີ່ສຸດ',
      shareText: 'ປີກຂອງນົກອົບພະຍົບ, ລົມຫາຍໃຈຂອງປາຂ່າ, ເສັ້ນທາງຂອງປາບຶກ ບໍ່ເຄີຍຂໍວີຊາ. ກົນໄກຂອງຄະນະກຳມະການແມ່ນ້ຳຂອງ ແລະເຂດອະນຸລັກຂ້າມແດນຈີນ–ລາວ ສະແດງວ່າ ຊະຕາກຳຂອງແມ່ນ້ຳແຫ່ງໜຶ່ງ ຕ້ອງຂຽນຮ່ວມກັນໂດຍຫົກປະເທດ. ໜ້ານີ້ເປີດໃຫ້ຜູ້ອ່ານທຸກປະເທດ — ອ່ານແມ່ນ້ຳສາຍດຽວກັນດ້ວຍພາສາຂອງທ່ານ.',
      disclaimer: 'ຂໍ້ຈຳກັດຄວາມຮັບຜິດຊອບ: ໜ້ານີ້ເພື່ອການສື່ສານຄວາມຮູ້ທາງວິທະຍາສາດເທົ່ານັ້ນ ບໍ່ແມ່ນຄຳແນະນຳທາງນະໂຍບາຍ ຫຼື ການແພດ.',
      updated: 'ເນື້ອຫາອັບເດດ ຕຸລາ 2026',
      zones: {
        yun: 'ລ້ານຊ້າງ · ຢຸນນານ ຈີນ', north: 'ແມ່ຂອງຕອນເທິງ · ລາວເໜືອ (ຈຸດຂ້າມແດນ)', mid: 'ແມ່ຂອງຕອນກາງ · ລາວ–ໄທ',
        lower: 'ແມ່ຂອງຕອນລຸ່ມ · ກຳປູເຈຍ', delta: 'ສາມຫຼ່ຽມປາກແມ່ຂອງ · ຫວຽດນາມ'
      }
    },
    th: {
      brand: 'สรรพชีวิตล้านช้าง–โขง',
      langLabel: 'ภาษา', langSoon: 'เร็ว ๆ นี้',
      heroKicker: 'ล้านช้าง — โขง · ความหลากหลายทางชีวภาพข้ามพรมแดน',
      heroTitle: 'หนึ่งสายน้ำ หกประเทศ หนึ่งบ้านร่วมกัน',
      heroSub: 'การจัดหมวดหมู่และสถานะการอนุรักษ์อ้างอิงจาก IUCN Red List และ GBIF นำเสนออย่างเคร่งครัด ไม่บิดเบือนความจริง',
      introTitle: 'ทำไมต้อง “ล้านช้าง–โขง”?',
      intro: 'แม่น้ำล้านช้างไหลออกจากมณฑลยูนนานของจีนกลายเป็นแม่น้ำโขง หนึ่งสายน้ำเชื่อมจีน เมียนมา ลาว ไทย กัมพูชา และเวียดนาม หุบเขา ป่าฝน และพื้นที่ชุ่มน้ำที่หกประเทศร่วมแบ่งปันหล่อเลี้ยงใยชีวิตเดียวกัน ช้างอพยพตามแนวป่าข้ามพรมแดน โลมาอิรวดีและปลาบึกว่ายทวนข้ามแดน นกอพยพบินไปมาระหว่างพื้นที่ชุ่มน้ำของแต่ละประเทศตามฤดูกาล การรู้จัก “พลเมืองข้ามพรมแดน” เหล่านี้คือก้าวแรกของการดูแลบ้านร่วมกัน',
      filterGroup: 'กลุ่ม', filterIucn: 'สถานะ IUCN', all: 'ทั้งหมด',
      groups: { mammal: 'สัตว์เลี้ยงลูกด้วยนม', bird: 'นก', fish: 'ปลา', plant: 'พืช' },
      iucnShort: { CR: 'CR ใกล้สูญพันธุ์อย่างยิ่ง', EN: 'EN ใกล้สูญพันธุ์', VU: 'VU ใกล้ถูกคุกคาม', LC: 'LC เป็นกังวลน้อย' },
      iucnFull: { CR: 'ใกล้สูญพันธุ์อย่างยิ่ง (Critically Endangered)', EN: 'ใกล้สูญพันธุ์ (Endangered)', VU: 'ใกล้ถูกคุกคาม (Vulnerable)', LC: 'เป็นกังวลน้อย (Least Concern)' },
      count: 'รวบรวม {n} ชนิดข้ามพรมแดน (ชุดแรก)',
      distLabel: 'แนวการกระจายหลัก (โดยประมาณ)',
      habitatLabel: 'ถิ่นที่อยู่', roleLabel: 'บทบาทเชิงนิเวศ', imgSoon: 'ภาพเร็ว ๆ นี้',
      srcGbsi: 'ค้นบันทึกชนิดพันธุ์ที่ GBIF', srcIucn: 'ดูที่ IUCN Red List',
      srcLabel: 'แหล่งอ้างอิงที่เชื่อถือได้',
      sources: [
        { label: 'IUCN Red List of Threatened Species', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF — Global Biodiversity Information Facility', url: 'https://www.gbif.org' },
        { label: 'WWF Greater Mekong Programme', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: 'Mekong River Commission (MRC)', url: 'https://www.mrcmekong.org' }
      ],
      footNote: 'การจัดหมวดหมู่จาก IUCN Red List และ GBIF (เข้าถึง ตุลาคม 2026) แนวการกระจายเป็นการประมาณ โปรดตรวจสอบกับฐานข้อมูลทางการ',
      shareTitle: 'ระบบนิเวศร่วม คือภาษาที่หนักแน่นที่สุด',
      shareText: 'ปีกของนกอพยพ ลมหายใจของโลมาอิรวดี เส้นทางของปลาบึก ไม่เคยต้องขอวีซ่า กลไกของคณะกรรมาธิการแม่น้ำโขงและพื้นที่คุ้มครองข้ามพรมแดนจีน–ลาวแสดงว่า ชะตากรรมของสายน้ำหนึ่งสายต้องเขียนร่วมกันโดยหกประเทศ หน้านี้เปิดให้ผู้อ่านทุกประเทศร่วมอ่านสายน้ำเดียวกันด้วยภาษาของตน',
      disclaimer: 'ข้อจำกัดความรับผิดชอบ: หน้านี้เพื่อการสื่อสารความรู้ทางวิทยาศาสตร์เท่านั้น ไม่ใช่คำแนะนำเชิงนโยบายหรือทางการแพทย์',
      updated: 'เนื้อหาอัปเดต ตุลาคม 2026',
      zones: {
        yun: 'ล้านช้าง · ยูนนาน จีน', north: 'โขงตอนบน · ลาวเหนือ (จุดข้ามพรมแดน)', mid: 'โขงตอนกลาง · ลาว–ไทย',
        lower: 'โขงตอนล่าง · กัมพูชา', delta: 'สามเหลี่ยมปากแม่น้ำโขง · เวียดนาม'
      }
    },
    my: {
      brand: 'လန်ချန်း–မဲခေါင် သက်ရှိများ',
      langLabel: 'ဘာသာစကား', langSoon: 'မကြာမီလာမည်',
      heroKicker: 'လန်ချန်း — မဲခေါင် · နယ်စပ်ဖြတ်ကျော် ဇီဝမျိုးစုံမျိုးကွဲ',
      heroTitle: 'မြစ်တစ်စင်း၊ နိုင်ငံခြောက်နိုင်ငံ၊ မျှဝေသောအိမ်တစ်အိမ်',
      heroSub: 'IUCN Red List နှင့် GBIF တို့ကို အခြေခံ၍ မျိုးစိတ်ခွဲခြားမှုနှင့် ထိန်းသိမ်းရေးအဆင့်ကို တိကျစွာ ဖော်ပြထားသည်',
      introTitle: 'အဘယ်ကြောင့် “လန်ချန်း–မဲခေါင်” နည်း',
      intro: 'မြစ်သည် တရုတ်နိုင်ငံ ယူနန်မှ ထွက်ခွာပြီး မဲခေါင်မြစ်ဖြစ်လာကာ တရုတ်၊ မြန်မာ၊ လာအို၊ ထိုင်း၊ ကမ္ဘောဒီးယားနှင့် ဗီယက်နမ်တို့ကို ဆက်စပ်ပေးသည်။ နိုင်ငံခြောက်နိုင်ငံ မျှဝေသော တောင်ကြား၊ မိုးသစ်တောနှင့် ရေတိမ်ဒေသများသည် တစ်ခုတည်းသော သက်ရှိကွန်ရက်ကို ဖန်တီးသည်။ ဆင်အုပ်များ နယ်စပ်ဖြတ်၍ ရွေ့လျားကာ၊ လင်းပိုင်နှင့် ငါးကြီးများ နယ်စပ်ကိုဖြတ်၍ ရွေ့လျားကြသည်။ ဤ “နယ်စပ်ဖြတ်ကျော် နိုင်ငံသားများ” ကို သိခြင်းသည် မျှဝေသောအိမ်ကို ကာကွယ်ရန် ပထမခြေလှမ်းဖြစ်သည်။',
      filterGroup: 'အုပ်စု', filterIucn: 'IUCN အဆင့်', all: 'အားလုံး',
      groups: { mammal: 'နို့တိုက်သတ္တဝါ', bird: 'ငှက်', fish: 'ငါး', plant: 'အပင်' },
      iucnShort: { CR: 'CR ပြင်းထန်စွာ မျိုးသုဉ်းလုနီး', EN: 'EN မျိုးသုဉ်းလုနီး', VU: 'VU ထိခိုက်လွယ်', LC: 'LC စိုးရိမ်မှုနည်း' },
      iucnFull: { CR: 'ပြင်းထန်စွာ မျိုးသုဉ်းလုနီး (Critically Endangered)', EN: 'မျိုးသုဉ်းလုနီး (Endangered)', VU: 'ထိခိုက်လွယ် (Vulnerable)', LC: 'စိုးရိမ်မှုနည်း (Least Concern)' },
      count: 'နယ်စပ်ဖြတ်ကျော် မျိုးစိတ် {n} ခု စုစည်းထား (ပထမအသုတ်)',
      distLabel: 'အဓိက ပျံ့နှံ့သည့်ဒေသ (ခန့်မှန်း)',
      habitatLabel: 'နေထိုင်ရာ', roleLabel: 'ဂေဟဗေဒအခန်းကဏ္ဍ', imgSoon: 'ပုံ မကြာမီလာမည်',
      srcGbsi: 'GBIF တွင် မျိုးစိတ်မှတ်တမ်း ကြည့်ရန်', srcIucn: 'IUCN Red List တွင် ကြည့်ရန်',
      srcLabel: 'ယုံကြည်ရသော အရင်းအမြစ်များ',
      sources: [
        { label: 'IUCN Red List of Threatened Species', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF — Global Biodiversity Information Facility', url: 'https://www.gbif.org' },
        { label: 'WWF Greater Mekong Programme', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: 'Mekong River Commission (MRC)', url: 'https://www.mrcmekong.org' }
      ],
      footNote: 'မျိုးစိတ်ခွဲခြားမှုမှာ IUCN Red List နှင့် GBIF မှ ရယူသည် (၂၀၂၆ အောက်တိုဘာ); ပျံ့နှံ့မှုဒေသမှာ ခန့်မှန်းချက်ဖြစ်ပြီး တရားဝင်ဒေတာဘေ့စ်နှင့် စစ်ဆေးရန်',
      shareTitle: 'မျှဝေသော ဂေဟစနစ်သည် အခိုင်မာဆုံးဘာသာစကားဖြစ်သည်',
      shareText: 'ရွှေ့ပြောင်းငှက်များ၏ အတောင်များ၊ လင်းပိုင်၏ အသက်ရှူသံများ၊ ငါးကြီးများ၏ ခရီးများသည် ဗီဇာလုံးဝ မလိုအပ်ပါ။ မဲခေါင်မြစ်ကော်မရှင်နှင့် တရုတ်–လာအို နယ်စပ်ဖြတ်ကျော်ကာကွယ်ရေးဇုန်များ၏ လုပ်ဆောင်မှုများက မြစ်တစ်စင်း၏ ကံကြမ္မာကို နိုင်ငံခြောက်နိုင်ငံ ပူးတွဲရေးသားရမည်ဟု ပြသသည်။ ဤစာမျက်နှာသည် မြစ်ဝှမ်းရှိ စာဖတ်သူအားလုံးအတွက် ဖွင့်လှစ်ထားသည်။',
      disclaimer: 'မသက်ဆိုင်ကြောင်း: ဤစာမျက်နှာသည် သိပ္ပံပညာဖြန့်ဝေရန်အတွက်သာဖြစ်ပြီး မူဝါဒ သို့မဟုတ် ဆေးဘက်ဆိုင်ရာ အကြံဉာဏ်မဟုတ်ပါ။',
      updated: 'အကြောင်းအရာ ၂၀၂၆ အောက်တိုဘာတွင် အပ်ဒိတ်',
      zones: {
        yun: 'လန်ချန်း · ယူနန် တရုတ်', north: 'မဲခေါင်အထက်ပိုင်း · လာအိုမြောက်ပိုင်း', mid: 'မဲခေါင်အလယ်ပိုင်း · လာအို–ထိုင်း',
        lower: 'မဲခေါင်အောက်ပိုင်း · ကမ္ဘောဒီးယား', delta: 'မဲခေါင်မြစ်ဝကျွန်းပေါ် · ဗီယက်နမ်'
      }
    },
    km: {
      brand: 'ជីវិតលានឆាង–មេគង្គ',
      langLabel: 'ភាសា', langSoon: 'ឆាប់ៗនេះ',
      heroKicker: 'លានឆាង — មេគង្គ · ជីវចម្រុះឆ្លងព្រំដែន',
      heroTitle: 'ទន្លេមួយ ប្រទេសប្រាំមួយ ផ្ទះរួមមួយ',
      heroSub: 'ការចាត់ថ្នាក់ និងស្ថានភាពអភិរក្ស ដកស្រង់ពី IUCN Red List និង GBIF បង្ហាញយ៉ាងតឹងរឹង',
      introTitle: 'ហេតុអ្វី “លានឆាង–មេគង្គ”?',
      intro: 'ទន្លេលានឆាងហូរចេញពីខេត្តយូណានរបស់ចិនក្លាយជាទន្លេមេគង្គ តភ្ជាប់ចិន មីយ៉ាន់ម៉ា ឡាវ ថៃ កម្ពុជា និងវៀតណាម។ ជ្រលងភ្នំ ព្រៃត្រូពិច និងដីសើមដែលប្រទេសទាំងប្រាំមួយចែករំលែក ចិញ្ចឹមបណ្ដាញជីវិតតែមួយ៖ ដំរីផ្លាស់ទីតាមច្រកព្រៃឆ្លងព្រំដែន ផ្សោត និងត្រីរាជធ្វើដំណើរឆ្លងព្រំដែន សត្វស្លាបចំណាកស្រុកហោះទៅមករវាងដីសើមនៃប្រទេសនីមួយៗតាមរដូវកាល។ ការស្គាល់ “ពលរដ្ឋឆ្លងព្រំដែន” ទាំងនេះ គឺជាជំហានដំបូងក្នុងការថែរក្សាផ្ទះរួម។',
      filterGroup: 'ក្រុម', filterIucn: 'ស្ថានភាព IUCN', all: 'ទាំងអស់',
      groups: { mammal: 'ថនិកសត្វ', bird: 'បក្សី', fish: 'ត្រី', plant: 'រុក្ខជាតិ' },
      iucnShort: { CR: 'CR ជិតផុតពូជខ្លាំង', EN: 'EN ជិតផុតពូជ', VU: 'VU ងាយរងគ្រោះ', LC: 'LC បារម្ភតិច' },
      iucnFull: { CR: 'ជិតផុតពូជខ្លាំង (Critically Endangered)', EN: 'ជិតផុតពូជ (Endangered)', VU: 'ងាយរងគ្រោះ (Vulnerable)', LC: 'បារម្ភតិច (Least Concern)' },
      count: 'ប្រមូលបាន {n} ប្រភេទឆ្លងព្រំដែន (ក្រុមដំបូង)',
      distLabel: 'តំបន់ចែកចាយសំខាន់ (ប៉ាន់ស្មាន)',
      habitatLabel: 'ទីជម្រក', roleLabel: 'តួនាទីអេកូឡូស៊ី', imgSoon: 'រូបភាពឆាប់ៗនេះ',
      srcGbsi: 'រកមើលកំណត់ត្រាប្រភេទនៅ GBIF', srcIucn: 'មើលនៅ IUCN Red List',
      srcLabel: 'ប្រភពយោងដែលអាចទុកចិត្តបាន',
      sources: [
        { label: 'IUCN Red List of Threatened Species', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF — Global Biodiversity Information Facility', url: 'https://www.gbif.org' },
        { label: 'WWF Greater Mekong Programme', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: 'Mekong River Commission (MRC)', url: 'https://www.mrcmekong.org' }
      ],
      footNote: 'ការចាត់ថ្នាក់ពី IUCN Red List និង GBIF (ចូលមើល តុលា 2026); តំបន់ចែកចាយជាការប៉ាន់ស្មាន សូមពិនិត្យជាមួយមូលដ្ឋានទិន្នន័យផ្លូវការ',
      shareTitle: 'ប្រព័ន្ធអេកូឡូស៊ីរួម គឺជាភាសាដ៏រឹងមាំបំផុត',
      shareText: 'ស្លាបរបស់សត្វចំណាកស្រុក ដង្ហើមរបស់ផ្សោត ដំណើររបស់ត្រីរាជ មិនដែលត្រូវការទិដ្ឋាការឡើយ។ ការអនុវត្តរបស់គណៈកម្មការទន្លេមេគង្គ និងតំបន់ការពារឆ្លងព្រំដែនចិន–ឡាវ បង្ហាញថា ជោគវាសនានៃទន្លេមួយ ត្រូវសរសេររួមគ្នាដោយប្រទេសទាំងប្រាំមួយ។ ទំព័រនេះបើកចំហដល់អ្នកអានគ្រប់ប្រទេស — អានទន្លេតែមួយជាភាសារបស់អ្នក។',
      disclaimer: 'ការបដិសេធ: ទំព័រនេះសម្រាប់ការផ្សព្វផ្សាយវិទ្យាសាស្ត្រតែប៉ុណ្ណោះ មិនមែនជាដំបូន្មានគោលនយោបាយ ឬវេជ្ជសាស្ត្រទេ។',
      updated: 'ខ្លឹមសារធ្វើបច្ចុប្បន្នភាព តុលា 2026',
      zones: {
        yun: 'លានឆាង · យូណាន ចិន', north: 'មេគង្គខាងលើ · ឡាវខាងជើង', mid: 'មេគង្គកណ្ដាល · ឡាវ–ថៃ',
        lower: 'មេគង្គខាងក្រោម · កម្ពុជា', delta: 'ដីសណ្ដទន្លេមេគង្គ · វៀតណាម'
      }
    },
    vi: {
      brand: 'Sinh linh Lan Thương–Mê Kông',
      langLabel: 'Ngôn ngữ', langSoon: 'Sắp ra mắt',
      heroKicker: 'Lan Thương — Mê Kông · Đa dạng sinh học xuyên biên giới',
      heroTitle: 'Một dòng sông, sáu quốc gia, một mái nhà chung',
      heroSub: 'Phân loại và tình trạng bảo tồn được tổng hợp từ Sách đỏ IUCN và GBIF, trình bày nghiêm túc, không đùa cợt sự thật.',
      introTitle: 'Vì sao “Lan Thương–Mê Kông”?',
      intro: 'Rời Vân Nam (Trung Quốc), sông Lan Thương trở thành sông Mê Kông, một dòng sông nối liền Trung Quốc, Myanmar, Lào, Thái Lan, Campuchia và Việt Nam. Các thung lũng, rừng mưa và vùng đất ngập nước mà sáu nước cùng chia sẻ nuôi dưỡng một mạng lưới sự sống duy nhất: đàn voi di chuyển theo hành lang rừng xuyên biên giới, cá heo và cá tra dầu di cư vượt biên giới, chim di trú bay qua lại giữa các vùng đất ngập nước của mỗi nước theo mùa. Hiểu những “công dân xuyên biên giới” này là bước đầu tiên để bảo vệ mái nhà chung.',
      filterGroup: 'Nhóm', filterIucn: 'Tình trạng IUCN', all: 'Tất cả',
      groups: { mammal: 'Thú', bird: 'Chim', fish: 'Cá', plant: 'Thực vật' },
      iucnShort: { CR: 'CR Cực kỳ nguy cấp', EN: 'EN Nguy cấp', VU: 'VU Sắp nguy cấp', LC: 'LC Ít lo ngại' },
      iucnFull: { CR: 'Cực kỳ nguy cấp (Critically Endangered)', EN: 'Nguy cấp (Endangered)', VU: 'Sắp nguy cấp (Vulnerable)', LC: 'Ít lo ngại (Least Concern)' },
      count: 'Đã tập hợp {n} loài xuyên biên giới (đợt đầu)',
      distLabel: 'Khu vực phân bố chính (mang tính ước lệ)',
      habitatLabel: 'Sinh cảnh', roleLabel: 'Vai trò sinh thái', imgSoon: 'Ảnh sắp có',
      srcGbsi: 'Tra hồ sơ loài tại GBIF', srcIucn: 'Xem trên Sách đỏ IUCN',
      srcLabel: 'Nguồn tham khảo đáng tin cậy',
      sources: [
        { label: 'IUCN Red List of Threatened Species', url: 'https://www.iucnredlist.org' },
        { label: 'GBIF — Global Biodiversity Information Facility', url: 'https://www.gbif.org' },
        { label: 'WWF Greater Mekong Programme', url: 'https://www.worldwildlife.org/places/greater-mekong' },
        { label: 'Mekong River Commission (MRC)', url: 'https://www.mrcmekong.org' }
      ],
      footNote: 'Phân loại tổng hợp từ dữ liệu công khai của Sách đỏ IUCN và GBIF (truy cập tháng 10/2026); khu vực phân bố mang tính ước lệ, vui lòng đối chiếu với cơ sở dữ liệu chính thức.',
      shareTitle: 'Cộng đồng sinh thái nói một thứ ngôn ngữ bền chặt nhất',
      shareText: 'Cánh chim di trú, hơi thở cá heo, hành trình cá tra dầu chẳng bao giờ cần thị thực. Thực tiễn của Ủy hội sông Mê Kông và các khu bảo tồn xuyên biên giới Trung–Lào cho thấy: vận mệnh của một dòng sông phải do sáu quốc gia cùng viết nên. Trang này mở ra cho mọi độc giả ven sông — hãy đọc cùng một dòng sông bằng ngôn ngữ của bạn.',
      disclaimer: 'Tuyên bố miễn trừ: trang này chỉ nhằm phổ biến khoa học, không phải tư vấn chính sách hay y tế.',
      updated: 'Nội dung cập nhật tháng 10/2026',
      zones: {
        yun: 'Lan Thương · Vân Nam (Trung Quốc)', north: 'Thượng Mê Kông · Bắc Lào (điểm nóng xuyên biên giới)', mid: 'Trung Mê Kông · Lào–Thái Lan',
        lower: 'Hạ Mê Kông · Campuchia', delta: 'Đồng bằng sông Mê Kông · Việt Nam'
      }
    }
  },
  species: [
    {
      id: 'elephant', group: 'mammal', iucn: 'EN', sci: 'Elephas maximus', img: 'img/elephant.jpg',
      reach: ['yun', 'north'],
      l10n: {
        zh: { name: '亚洲象', desc: '现存最大的陆生哺乳动物之一。在澜湄流域，中国云南南部（西双版纳、普洱、临沧等地）的野生种群约 300 头，经边境森林走廊与老挝北部种群相连，是中老跨境生物多样性保护的旗舰物种。', habitat: ['热带季雨林', '沟谷雨林', '竹林—灌丛交错带'], role: '传播种子、开辟林窗，是维持雨林结构的“生态系统工程师”。' },
        en: { name: 'Asian Elephant', desc: 'One of the largest living land mammals. Within the Lancang–Mekong basin, about 300 wild elephants remain in southern Yunnan, China, connected to the populations of northern Laos through cross-border forest corridors — a flagship species for China–Laos transboundary conservation.', habitat: ['Tropical monsoon forest', 'Valley rainforest', 'Bamboo–shrub mosaic'], role: 'A seed disperser and forest-gap creator — an "ecosystem engineer" that keeps rainforest structure alive.' },
        lo: { name: 'ຊ້າງອາຊີ', desc: 'ເປັນສັດບົກທີ່ໃຫຍ່ທີ່ສຸດຊະນິດໜຶ່ງ. ໃນອ່າງລ້ານຊ້າງ–ແມ່ຂອງ, ຊ້າງປ່າປະມານ 300 ໂຕຍັງຄົງຢູ່ພາກໃຕ້ຂອງຢຸນນານ, ເຊື່ອມຕໍ່ກັບປະຊາກອນທາງພາກເໜືອຂອງລາວ ຜ່ານແລວປ່າຂ້າມຊາຍແດນ — ເປັນສັດສັນຍະລັກຂອງການອະນຸລັກຂ້າມແດນຈີນ–ລາວ.', habitat: ['ປ່າມໍລະສຸມເຂດຮ້ອນ', 'ປ່າດິບຮ່ອມພູ', 'ແນວໄຜ່–ພຸ່ມໄມ້'], role: 'ກະຈາຍເມັດພັນ ແລະ ເປີດຊ່ອງວ່າງໃນປ່າ, ເປັນ “ວິສະວະກອນລະບົບນິເວດ” ທີ່ຮັກສາໂຄງສ້າງປ່າດິບ.' },
        th: { name: 'ช้างเอเชีย', desc: 'สัตว์บกขนาดใหญ่ที่สุดชนิดหนึ่ง ในลุ่มน้ำล้านช้าง–โขง มีช้างป่าประมาณ 300 เชือกหลงเหลืออยู่ทางตอนใต้ของยูนนาน เชื่อมโยงกับประชากรทางภาคเหนือของลาวผ่านแนวป่าข้ามพรมแดน — เป็นชนิดพันธุ์ธงของการอนุรักษ์ข้ามแดนจีน–ลาว', habitat: ['ป่ามรสุมเขตร้อน', 'ป่าดิบชื้นหุบเขา', 'แนวป่าไผ่–ไม้พุ่ม'], role: 'กระจายเมล็ดพันธุ์และเปิดช่องว่างในป่า เป็น “วิศวกรระบบนิเวศ” ที่รักษาโครงสร้างของป่าดิบชื้น' },
        my: { name: 'အာရှဆင်', desc: 'အကြီးဆုံး ကုန်းနေနို့တိုက်သတ္တဝါများထဲမှ တစ်မျိုးဖြစ်သည်။ လန်ချန်း–မဲခေါင်မြစ်ဝှမ်းတွင် တောဆင် ၃၀၀ ခန့် ယူနန်တောင်ပိုင်း၌ ကျန်ရှိပြီး လာအိုမြောက်ပိုင်းရှိ အကောင်အရေအတွက်နှင့် နယ်စပ်ဖြတ်ကျော် သစ်တောစင်္ကြန်များမှ တစ်ဆင့် ဆက်သွယ်နေသည်။', habitat: ['အပူပိုင်း မုတ်သုန်သစ်တော', 'ချိုင့်ဝှမ်းမိုးသစ်တော', 'ဝါး–ချုံနွယ် ရောနှောဇုန်'], role: 'မျိုးစေ့ဖြန့်ဖြူးသူ, သစ်တောတွင်း ကွက်လပ်များဖန်တီးသူ — မိုးသစ်တောဖွဲ့စည်းပုံကို ထိန်းသိမ်းသော “ဂေဟဗေဒအင်ဂျင်နီယာ” ဖြစ်သည်။' },
        km: { name: 'ដំរីអាស៊ី', desc: 'ជាសត្វលើគោកធំជាងគេមួយប្រភេទ។ នៅអាងលានឆាង–មេគង្គ មានដំរីព្រៃប្រហែល ៣០០ ក្បាលនៅភាគខាងត្បូងយូណាន តភ្ជាប់នឹងក្រុមនៅឡាវខាងជើងតាមច្រកព្រៃឆ្លងព្រំដែន — ជាប្រភេទសំខាន់នៃការអភិរក្សឆ្លងដែនចិន–ឡាវ។', habitat: ['ព្រៃខ្យល់មូសុងត្រូពិច', 'ព្រៃត្រូពិចជ្រលងភ្នំ', 'ព្រៃឫស្សី–គុម្ពោត'], role: 'ផ្សព្វផ្សាយគ្រាប់ពូជ និងបង្កើតចន្លោះក្នុងព្រៃ ជា “វិស្វករប្រព័ន្ធអេកូឡូស៊ី”។' },
        vi: { name: 'Voi châu Á', desc: 'Một trong những loài thú trên cạn lớn nhất. Trong lưu vực Lan Thương–Mê Kông, khoảng 300 voi hoang dã còn lại ở nam Vân Nam (Trung Quốc), nối với quần thể bắc Lào qua các hành lang rừng xuyên biên giới — loài biểu trưng cho bảo tồn xuyên biên giới Trung–Lào.', habitat: ['Rừng nhiệt đới gió mùa', 'Rừng mưa thung lũng', 'Rừng tre–cây bụi xen kẽ'], role: 'Phát tán hạt giống và tạo khoảng trống trong rừng — một “kỹ sư hệ sinh thái” duy trì cấu trúc rừng mưa.' }
      }
    },
    {
      id: 'peafowl', group: 'bird', iucn: 'EN', sci: 'Pavo muticus', img: 'img/peafowl.jpg',
      reach: ['yun', 'north', 'mid'],
      l10n: {
        zh: { name: '绿孔雀', desc: '中国境内唯一的原生野生孔雀，国家一级保护动物。喜栖息于河流两岸的开阔河谷与疏林灌丛，云南南部的残存种群与老挝、泰国、柬埔寨等湄公河流域种群同属一个命运相连的跨境集合种群。', habitat: ['河岸开阔疏林', '河谷灌丛与草地'], role: '河谷生境质量的指示性物种，兼作种子消费者与传播者。' },
        en: { name: 'Green Peafowl', desc: 'The only native wild peafowl in China, listed as a Class-I state protected animal. It favours open river valleys with sparse woodland; the remnant population of southern Yunnan belongs to the same cross-border meta-population as those of Laos, Thailand and Cambodia in the Mekong basin.', habitat: ['Open riverside woodland', 'Valley scrub and grassland'], role: 'An indicator of river-valley habitat quality, acting as both seed consumer and disperser.' },
        lo: { name: 'ນົກຍຸງຂຽວ', desc: 'ເປັນນົກຍຸງປ່າພື້ນເມືອງຊະນິດດຽວໃນຈີນ, ສັດປ່າສະຫງວນຊັ້ນໜຶ່ງ. ມັກອາໄສຕາມຮ່ອມພູເປີດ ແລະ ປ່າໂຄກກະແຈກສອງຝັ່ງແມ່ນ້ຳ; ປະຊາກອນທີ່ເຫຼືອຢູ່ພາກໃຕ້ຢຸນນານ ເປັນປະຊາກອນລວມຂ້າມແດນດຽວກັນກັບລາວ, ໄທ ແລະ ກຳປູເຈຍ.', habitat: ['ປ່າໂຄກເປີດລຽບແມ່ນ້ຳ', 'ພຸ່ມໄມ້ ແລະ ທົ່ງຫຍ້າຮ່ອມພູ'], role: 'ເປັນຕົວຊີ້ບອກຄຸນນະພາບຂອງຖິ່ນອາໄສຮ່ອມພູ, ທັງເປັນຜູ້ບໍລິໂພກ ແລະ ກະຈາຍເມັດພັນ.' },
        th: { name: 'นกยูงเขียว', desc: 'นกยูงป่าพื้นเมืองชนิดเดียวในจีน เป็นสัตว์ป่าคุ้มครองระดับหนึ่ง ชอบอาศัยตามหุบเขาเปิดโล่งและป่าโปร่งสองฝั่งแม่น้ำ ประชากรที่เหลืออยู่ทางตอนใต้ของยูนนานนับเป็นประชากรรวมข้ามแดนกลุ่มเดียวกับลาว ไทย และกัมพูชา', habitat: ['ป่าโปร่งริมแม่น้ำ', 'ทุ่งหญ้าและพุ่มไม้ตามหุบเขา'], role: 'เป็นชนิดพันธุ์ดัชนีชีวภาพของคุณภาพถิ่นที่อยู่ตามหุบเขา ทั้งเป็นผู้บริโภคและกระจายเมล็ดพันธุ์' },
        my: { name: 'ဒေါင်းစိမ်း', desc: 'တရုတ်နိုင်ငံတွင် တစ်မျိုးတည်းသော ဌာနေတောဒေါင်းဖြစ်ပြီး အဆင့်(၁) တောရိုင်းတိရစ္ဆာန်ကာကွယ်ရေးစာရင်းဝင်ဖြစ်သည်။ ယူနန်တောင်ပိုင်း၏ ကျန်ရှိအကောင်ရေသည် လာအို၊ ထိုင်းနှင့် ကမ္ဘောဒီးယားရှိ အကောင်ရေများနှင့် နယ်စပ်ဖြတ်ကျော် meta-population တစ်ခုတည်းဖြစ်သည်။', habitat: ['မြစ်ကမ်းပါး သစ်တောကျဲ', 'ချိုင့်ဝှမ်းချုံနွယ်နှင့် မြက်ခင်း'], role: 'မြစ်ကမ်းချိုင့်ဝှမ်း နေထိုင်ရာဒေသအရည်အသွေး၏ အညွှန်းမျိုးစိတ်ဖြစ်ပြီး မျိုးစေ့စားသုံးသူလည်း ဖြန့်ဖြူးသူလည်းဖြစ်သည်။' },
        km: { name: 'ក្ងោកបៃតង', desc: 'ជាក្ងោកព្រៃដើមតែមួយប្រភេទក្នុងប្រទេសចិន ជាសត្វការពារកម្រិតជាតិទី១។ ចូលចិត្តរស់នៅតាមជ្រលងទន្លេបើកចំហ និងព្រៃរបោះ។ ក្រុមដែលនៅខាងត្បូងយូណាន ជាក្រុមមេតា-ប៉ូពូឡាស្យុងឆ្លងព្រំដែនតែមួយជាមួយឡាវ ថៃ និងកម្ពុជា។', habitat: ['ព្រៃរបោះតាមមាត់ទន្លេ', 'គុម្ពោត និងវាលស្មៅជ្រលងភ្នំ'], role: 'ជាសូចនាករគុណភាពជម្រកជ្រលងទន្លេ ទាំងជាអ្នកទទួលទាន និងផ្សព្វផ្សាយគ្រាប់ពូជ។' },
        vi: { name: 'Công lục', desc: 'Loài công rừng bản địa duy nhất ở Trung Quốc, được bảo vệ cấp quốc gia hạng I. Ưa sống nơi thung lũng mở và rừng thưa ven sông; quần thể còn sót lại ở nam Vân Nam thuộc cùng một siêu quần thể xuyên biên giới với Lào, Thái Lan và Campuchia.', habitat: ['Rừng thưa ven sông', 'Cây bụi và đồng cỏ thung lũng'], role: 'Là loài chỉ thị chất lượng sinh cảnh thung lũng sông, vừa tiêu thụ vừa phát tán hạt giống.' }
      }
    },
    {
      id: 'gibbon', group: 'mammal', iucn: 'CR', sci: 'Nomascus leucogenys', img: 'img/gibbon.jpg',
      reach: ['yun', 'north'],
      l10n: {
        zh: { name: '白颊长臂猿', desc: '国家一级保护动物。栖息于原始常绿阔叶林冠层，晨间鸣唱可传数公里，是雨林健康的晴雨表。分布于中国云南南部边境、老挝北部与越南中北部，全球野外种群规模小且持续下降。', habitat: ['常绿阔叶林冠层', '原始山地雨林'], role: '依赖成片原始林，是森林完整度与连通性的指示物种。' },
        en: { name: 'Northern White-cheeked Gibbon', desc: 'A Class-I protected animal in China. Living in the canopy of primary evergreen broadleaf forest, its dawn calls carry for kilometres — a barometer of rainforest health. It ranges across the southern Yunnan borderlands, northern Laos and central-northern Viet Nam, with a small and declining global wild population.', habitat: ['Evergreen broadleaf canopy', 'Primary montane rainforest'], role: 'Dependent on large tracts of primary forest; an indicator of forest integrity and connectivity.' },
        lo: { name: 'ທະນີແກ້ມຂາວ', desc: 'ສັດປ່າສະຫງວນຊັ້ນໜຶ່ງຂອງຈີນ. ອາໄສຢູ່ຊັ້ນເຮືອນຍອດຂອງປ່າດົງດິບໃບກວ້າງ, ສຽງຮ້ອງຍາມເຊົ້າດັງໄປໄກຫຼາຍກິໂລແມັດ. ພົບຕາມຊາຍແດນພາກໃຕ້ຢຸນນານ, ລາວເໜືອ ແລະ ຫວຽດນາມກາງ-ເໜືອ, ປະຊາກອນປ່ານ້ອຍ ແລະ ຫຼຸດລົງຢ່າງຕໍ່ເນື່ອງ.', habitat: ['ຊັ້ນເຮືອນຍອດປ່າດົງດິບໃບກວ້າງ', 'ປ່າດິບພູດັ້ງເດີມ'], role: 'ເພິ່ງພາປ່າດົງດິບຜືນໃຫຍ່, ເປັນຕົວຊີ້ບອກຄວາມສົມບູນ ແລະ ຄວາມເຊື່ອມຕໍ່ຂອງປ່າ.' },
        th: { name: 'ชะนีแก้มขาวเหนือ', desc: 'สัตว์ป่าคุ้มครองระดับหนึ่งของจีน อาศัยเรือนยอดป่าดิบชื้นใบกว้างดั้งเดิม เสียงร้องยามรุ่งสางดังไกลหลายกิโลเมตร พบตามแนวชายแดนยูนนานตอนใต้ ลาวเหนือ และเวียดนามกลาง–เหนือ ประชากรป่าขนาดเล็กและลดลงต่อเนื่อง', habitat: ['เรือนยอดป่าดิบใบกว้าง', 'ป่าดิบชื้นภูเขาดั้งเดิม'], role: 'พึ่งพาป่าดั้งเดิมผืนใหญ่ เป็นชนิดพันธุ์ดัชนีความสมบูรณ์และความเชื่อมโยงของป่า' },
        my: { name: 'ပါးဖြူလောင်မျောက်', desc: 'တရုတ်နိုင်ငံ၏ အဆင့်(၁) တောရိုင်းတိရစ္ဆာန်ဖြစ်သည်။ မူလအမြဲစိမ်းကျယ်ပြန့်သောသစ်တော၏ အမိုးလွှာတွင် နေထိုင်ပြီး အရုဏ်တက်ခေါ်သံမှာ ကီလိုမီတာများအထိ ကျယ်လောင်သည်။ ယူနန်တောင်ပိုင်း နယ်စပ်၊ လာအိုမြောက်ပိုင်းနှင့် ဗီယက်နမ်အလယ်ပိုင်းတွင် ပျံ့နှံ့ပြီး အကောင်ရေနည်းပါး ကျဆင်းနေသည်။', habitat: ['အမြဲစိမ်းကျယ်ပြန့်သောသစ်တောအမိုးလွှာ', 'မူလတောင်ပေါ်မိုးသစ်တော'], role: 'မူလသစ်တောကြီးများကို မှီခိုပြီး သစ်တောပြည့်စုံမှုနှင့် ဆက်သွယ်မှု၏ အညွှန်းဖြစ်သည်။' },
        km: { name: 'ទោចថ្ពាល់ស', desc: 'ជាសត្វការពារកម្រិតជាតិទី១របស់ចិន។ រស់នៅលើគម្របព្រៃស្លឹកធំបៃតងបុរាណ សំឡេងយំពេលព្រឹកឮឆ្ងាយច្រើនគីឡូម៉ែត្រ។ រកឃើញតាមព្រំដែនខាងត្បូងយូណាន ឡាវខាងជើង និងវៀតណាមកណ្ដាល–ខាងជើង។', habitat: ['គម្របព្រៃស្លឹកធំបៃតង', 'ព្រៃត្រូពិចភ្នំបុរាណ'], role: 'ពឹងផ្អែកលើព្រៃបុរាណផ្ទៃធំ ជាសូចនាករនៃភាពពេញលេញនិងការតភ្ជាប់ព្រៃ។' },
        vi: { name: 'Vượn má trắng', desc: 'Động vật hoang dã bảo vệ cấp I của Trung Quốc. Sống trên tán rừng thường xanh lá rộng nguyên sinh, tiếng hót bình minh vang xa nhiều kilômét. Phân bố tại biên giới nam Vân Nam, bắc Lào và bắc-Trung Việt Nam; quần thể hoang dã nhỏ và suy giảm liên tục.', habitat: ['Tán rừng thường xanh lá rộng', 'Rừng mưa núi nguyên sinh'], role: 'Phụ thuộc rừng nguyên sinh quy mô lớn; là loài chỉ thị tính nguyên vẹn và kết nối của rừng.' }
      }
    },
    {
      id: 'dolphin', group: 'mammal', iucn: 'EN', sci: 'Orcaella brevirostris', img: 'img/dolphin.jpg',
      reach: ['lower'],
      l10n: {
        zh: { name: '伊洛瓦底江豚', desc: '栖息于湄公河下游深水河段的小型淡水豚类。湄公河种群估计不足 100 头，主要集中于柬埔寨桔井—上丁一带，被 WWF 列为湄公河健康状况最受关注的旗舰物种之一。', habitat: ['河流深水区', '干支流交汇口'], role: '淡水生态系统中的顶级捕食者之一，种群动态直接反映河道生态健康状况。' },
        en: { name: 'Irrawaddy Dolphin', desc: 'A small freshwater dolphin of the deep pools of the lower Mekong. The Mekong population is estimated at fewer than 100 individuals, concentrated around Kratie–Stung Treng in Cambodia — one of the most-watched flagship species for Mekong river health, highlighted by WWF.', habitat: ['Deep river pools', 'Confluences of tributaries'], role: 'One of the top predators of the freshwater ecosystem; its population dynamics directly reflect river health.' },
        lo: { name: 'ປາຂ່າ', desc: 'ເປັນສັດລ້ຽງລູກດ້ວຍນົມທາງນ້ຳຈືດຂະໜາດນ້ອຍ ອາໄສຢູ່ນ້ຳເລິກຕອນລຸ່ມຂອງແມ່ຂອງ. ປະຊາກອນແມ່ຂອງມີບໍ່ຮອດ 100 ໂຕ, ສ່ວນຫຼາຍຢູ່ເຂດກະຕີ–ສະຕຶງແຕຣງ ຂອງກຳປູເຈຍ — ເປັນສັດສັນຍະລັກດ້ານສຸຂະພາບແມ່ຂອງທີ່ WWF ຕິດຕາມ.', habitat: ['ນ້ຳເລິກຂອງແມ່ນ້ຳ', 'ປາກບັນຈົບຂອງສາຂາ'], role: 'ເປັນຜູ້ລ່າຊັ້ນເທິງຂອງລະບົບນິເວດນ້ຳຈືດ, ພົນວັດຂອງມັນສະທ້ອນສຸຂະພາບຂອງແມ່ນ້ຳ.' },
        th: { name: 'โลมาอิรวดี', desc: 'โลมาน้ำจืดตัวเล็กอาศัยแอ่งน้ำลึกของโขงตอนล่าง ประชากรแม่น้ำโขงประเมินว่าน้อยกว่า 100 ตัว กระจุกอยู่บริเวณกระแจะ–สตึงแตรงของกัมพูชา — เป็นชนิดพันธุ์ธงด้านสุขภาพลุ่มน้ำโขงที่ WWF เฝ้าติดตาม', habitat: ['แอ่งน้ำลึกในแม่น้ำ', 'จุดบรรจบของลำน้ำสาขา'], role: 'เป็นผู้ล่าลำดับบนของระบบนิเวศน้ำจืด พลวัตประชากรสะท้อนสุขภาพของแม่น้ำโดยตรง' },
        my: { name: 'ဧရာဝတီလင်းပိုင်', desc: 'မဲခေါင်အောက်ပိုင်း ရေနက်အိုင်များတွင် နေထိုင်သော ရေချိုလင်းပိုင်ငယ်ဖြစ်သည်။ မဲခေါင်အကောင်ရေမှာ ၁၀၀ အောက်သာရှိပြီး ကမ္ဘောဒီးယား Kratie–Stung Treng ဝန်းကျင်တွင် စုစည်းနေသည် — WWF က မီးမောင်းထိုးပြသည်။', habitat: ['မြစ်အတွင်း ရေနက်အိုင်များ', 'မြစ်လက်တက်များ ဆုံရာ'], role: 'ရေချိုဂေဟစနစ်၏ ထိပ်တန်းသားရဲများထဲမှ တစ်မျိုးဖြစ်ပြီး အကောင်ရေပြောင်းလဲမှုက မြစ်၏ကျန်းမာရေးကို တိုက်ရိုက်ထင်ဟပ်သည်။' },
        km: { name: 'ផ្សោតឥរាវតី', desc: 'ជាផ្សោតទឹកសាបតូច រស់នៅអាងទឹកជ្រៅនៃមេគង្គក្រោម។ ក្រុមមេគង្គមានប្រហែលក្រោម ១០០ ក្បាល ច្រើននៅក្រចេះ–ស្ទឹងត្រែង ប្រទេសកម្ពុជា — ជាប្រភេទសំខាន់ដែល WWF តាមដាន។', habitat: ['អាងទឹកជ្រៅក្នុងទន្លេ', 'ចំណុចប្រសព្វនៃទន្លេសាខា'], role: 'ជាមំសាសីកំពូលនៃប្រព័ន្ធទឹកសាប ការប្រែប្រួលក្រុមឆ្លុះបញ្ចាំងសុខភាពទន្លេដោយផ្ទាល់។' },
        vi: { name: 'Cá heo Irrawaddy', desc: 'Loài cá heo nước ngọt nhỏ sống ở các vực sâu của hạ Mê Kông. Quần thể Mê Kông ước tính dưới 100 cá thể, tập trung quanh Kratie–Stung Treng của Campuchia — một loài biểu trưng sức khỏe sông Mê Kông được WWF theo dõi.', habitat: ['Vực nước sông sâu', 'Ngã ba hợp lưu các phụ lưu'], role: 'Một trong những động vật săn mồi đỉnh cao của hệ nước ngọt; biến động quần thể phản ánh trực tiếp sức khỏe dòng sông.' }
      }
    },
    {
      id: 'catfish', group: 'fish', iucn: 'CR', sci: 'Pangasianodon gigas', img: 'img/catfish.jpg',
      reach: ['mid', 'lower'],
      l10n: {
        zh: { name: '湄公河巨鲶', desc: '世界最大淡水鱼之一，历史记录体长近 3 米、体重逾 290 公斤。幼鱼在洞里萨湖周边水域育肥，成鱼沿湄公河干流长途洄游，一生跨越泰国、老挝、柬埔寨三国水域，跨境洄游通道是其存续的关键。', habitat: ['湄公河干流深水区', '洞里萨湖及湖周河网'], role: '长距离洄游鱼类，对洄游通道阻断十分敏感，是河流连通性的代表性物种。' },
        en: { name: 'Mekong Giant Catfish', desc: 'One of the world\'s largest freshwater fish, with historical records near 3 m in length and over 290 kg in weight. Juveniles fatten around the Tonle Sap lake system while adults make long migrations along the Mekong mainstem, crossing the waters of Thailand, Laos and Cambodia — a free migratory corridor is key to its survival.', habitat: ['Deep pools of the Mekong mainstem', 'Tonle Sap lake and adjoining channels'], role: 'A long-distance migratory fish highly sensitive to blocked corridors; a representative species of river connectivity.' },
        lo: { name: 'ປາບຶກ', desc: 'ເປັນປານ້ຳຈືດໃຫຍ່ທີ່ສຸດຊະນິດໜຶ່ງຂອງໂລກ, ບັນທຶກຍາວເກືອບ 3 ແມັດ, ໜັກກວ່າ 290 ກິໂລ. ລູກປາອາໄສຢູ່ອ້ອມທະເລສາບໂຕນເລສາບ, ໂຕໃຫຍ່ເຄື່ອນຍ້າຍຕາມລຳແມ່ຂອງ ຂ້າມນ່ານນ້ຳຂອງໄທ ລາວ ແລະ ກຳປູເຈຍ — ແລວອົບພະຍົບທີ່ເປີດກວ້າງເປັນກະແຈຂອງການຢູ່ລອດ.', habitat: ['ນ້ຳເລິກລຳແມ່ຂອງ', 'ທະເລສາບໂຕນເລສາບ ແລະ ເຄືອຂ່າຍແມ່ນ້ຳອ້ອມຂ້າງ'], role: 'ເປັນປາອົບພະຍົບໄກ, ອ່ອນໄຫວຕໍ່ການກີດຂວາງແລວອົບພະຍົບ, ເປັນຕົວແທນຂອງຄວາມເຊື່ອມຕໍ່ຂອງແມ່ນ້ຳ.' },
        th: { name: 'ปลาบึก', desc: 'ปลาน้ำจืดใหญ่ที่สุดชนิดหนึ่งของโลก บันทึกยาวเกือบ 3 เมตร หนักกว่า 290 กิโลกรัม ลูกปลาขุนรอบทะเลสาบเขมร ปลาเต็มวัยว่ายอพยพไกลตามลำน้ำโขง ข้ามน่านน้ำไทย ลาว และกัมพูชา — ทางอพยพที่เปิดโล่งคือกุญแจแห่งการอยู่รอด', habitat: ['แอ่งน้ำลึกในลำน้ำโขง', 'ทะเลสาบเขมรและโครงข่ายน้ำโดยรอบ'], role: 'ปลาที่อพยพไกล อ่อนไหวต่อการกั้นเส้นทางอพยพ เป็นตัวแทนของความเชื่อมโยงของแม่น้ำ' },
        my: { name: 'မဲခေါင်ဧရာမငါးခူ', desc: 'ကမ္ဘာ့အကြီးဆုံး ရေချိုငါးများထဲမှ တစ်မျိုးဖြစ်ပြီး သမိုင်းမှတ်တမ်းအရ အလျား ၃ မီတာနီးပါး၊ အလေးချိန် ၂၉၀ ကီလိုကျော်ရှိသည်။ ငါးငယ်များ တုံလေဆပ်အိုင်ဝန်းကျင်တွင် ဆူဖြိုးပြီး အကောင်ကြီးများ မဲခေါင်မြစ်ကြောင်းတစ်လျှောက် ဝေးဝေးရွေ့လျားကာ ထိုင်း၊ လာအိုနှင့် ကမ္ဘောဒီးယားရေပြင်ကို ဖြတ်သန်းသည်။', habitat: ['မဲခေါင်မြစ်ကြောင်းရှိ ရေနက်အိုင်များ', 'တုံလေဆပ်အိုင်နှင့် ဆက်စပ်ရေလမ်းများ'], role: 'အဝေးရွေ့လျားမျိုးစိတ်ဖြစ်ပြီး လမ်းကြောင်းပိတ်ဆို့မှုကို အလွန်ထိခိုက်လွယ်သည်; မြစ်ချိတ်ဆက်မှု၏ ကိုယ်စားပြုမျိုးစိတ်ဖြစ်သည်။' },
        km: { name: 'ត្រីរាជ', desc: 'ជាត្រីទឹកសាបធំជាងគេមួយប្រភេទលើពិភពលោក កំណត់ត្រាវែងជិត ៣ ម៉ែត្រ ទម្ងន់ជាង ២៩០ គីឡូក្រាម។ ត្រីវ័យក្មេងដុះនៅជុំវិញបឹងទន្លេសាប ត្រីពេញវ័យធ្វើដំណើរឆ្ងាយតាមទន្លេមេគង្គ ឆ្លងដែនទឹកថៃ ឡាវ និងកម្ពុជា។', habitat: ['អាងទឹកជ្រៅនៃទន្លេមេគង្គ', 'បឹងទន្លេសាប និងបណ្ដាញទន្លេជុំវិញ'], role: 'ជាត្រីធ្វើដំណើរឆ្ងាយ ងាយរងផលប៉ះពាល់ពីការបិទផ្លូវ ជាតំណាងនៃភាពតភ្ជាប់ទន្លេ។' },
        vi: { name: 'Cá tra dầu', desc: 'Một trong những loài cá nước ngọt lớn nhất thế giới, với kỷ lục dài gần 3 m và nặng hơn 290 kg. Cá con vỗ béo quanh hệ Biển Hồ, cá trưởng thành di cư xa dọc dòng chính Mê Kông, băng qua vùng nước của Thái Lan, Lào và Campuchia — hành lang di cư tự do là chìa khóa sống còn.', habitat: ['Vực sâu dòng chính Mê Kông', 'Biển Hồ và hệ kênh rạch phụ cận'], role: 'Loài cá di cư đường dài, rất nhạy cảm với việc ngăn chặn hành lang; là loài đại diện cho tính kết nối của dòng sông.' }
      }
    },
    {
      id: 'tiger', group: 'mammal', iucn: 'EN', sci: 'Panthera tigris corbetti', img: 'img/tiger.jpg',
      reach: ['north', 'mid'],
      l10n: {
        zh: { name: '印支虎', desc: '野外现存数量估计不足 400 只，主要分布于泰国西部与缅甸；越南、柬埔寨及中国云南南部的历史分布区已多年无确证野外记录。它的处境说明：跨境栖息地一旦破碎，顶级捕食者最先消失。', habitat: ['常绿与落叶混交林', '山地森林'], role: '顶级捕食者，通过调控食草动物数量维持森林食物网稳定。' },
        en: { name: 'Indochinese Tiger', desc: 'Fewer than 400 individuals are estimated to survive in the wild, mainly in western Thailand and Myanmar; historical ranges in Viet Nam, Cambodia and southern Yunnan have had no confirmed wild records for years. Its plight shows that top predators vanish first when transboundary habitats fragment.', habitat: ['Evergreen and deciduous mixed forest', 'Montane forest'], role: 'An apex predator that stabilises the forest food web by regulating herbivore numbers.' },
        lo: { name: 'ເສືອອິນດູຈີນ', desc: 'ຄາດວ່າເຫຼືອຢູ່ໃນປ່າບໍ່ຮອດ 400 ໂຕ, ສ່ວນຫຼາຍຢູ່ພາກຕາເວັນຕົກຂອງໄທ ແລະ ມຽນມາ; ເຂດດັ້ງເດີມໃນຫວຽດນາມ, ກຳປູເຈຍ ແລະ ຢຸນນານໃຕ້ ບໍ່ມີບັນທຶກຢືນຢັນຫຼາຍປີແລ້ວ.', habitat: ['ປ່າປະສົມໃບກວ້າງດົງດິບ-ໃບຫຼົ່ນ', 'ປ່າພູ'], role: 'ເປັນຜູ້ລ່າຊັ້ນເທິງ, ຄວບຄຸມຈຳນວນສັດກິນພືດ ເພື່ອຮັກສາຄວາມໝັ້ນຄົງຂອງສາຍໃຍອາຫານໃນປ່າ.' },
        th: { name: 'เสือโคร่งอินโดจีน', desc: 'คาดว่าเหลือในป่าน้อยกว่า 400 ตัว ส่วนใหญ่อยู่ทางตะวันตกของไทยและเมียนมา เขตดั้งเดิมในเวียดนาม กัมพูชา และยูนนานตอนใต้ไม่มีการบันทึกยืนยันในป่ามาหลายปี', habitat: ['ป่าผสมผลัดใบ-ไม่ผลัดใบ', 'ป่าภูเขา'], role: 'ผู้ล่าลำดับบนสุด ควบคุมจำนวนสัตว์กินพืชเพื่อรักษาเสถียรภาพของสายใยอาหารในป่า' },
        my: { name: 'အင်ဒိုချိုင်းနားကျား', desc: 'တောတွင်း၌ ၄၀၀ အောက်သာကျန်ရှိပြီး အဓိကအားဖြင့် ထိုင်းအနောက်ပိုင်းနှင့် မြန်မာနိုင်ငံတွင် နေထိုင်သည်; ဗီယက်နမ်၊ ကမ္ဘောဒီးယားနှင့် ယူနန်တောင်ပိုင်းတွင် နှစ်ပေါင်းများစွာ အတည်ပြုမှတ်တမ်းမရှိပါ။', habitat: ['အမြဲစိမ်းနှင့် အရွက်ကြွေ ရောနှောသစ်တော', 'တောင်ပေါ်သစ်တော'], role: 'ထိပ်တန်းသားရဲဖြစ်ပြီး ပေါင်းသတ္တဝါအရေအတွက်ကို ထိန်းညှိခြင်းဖြင့် သစ်တောအစာကွန်ရက်ကို တည်ငြိမ်စေသည်။' },
        km: { name: 'ខ្លាឥណ្ឌូចិន', desc: 'គេប៉ាន់ស្មានថានៅសល់ក្នុងព្រៃតិចជាង ៤០០ ក្បាល ភាគច្រើននៅថៃខាងលិច និងមីយ៉ាន់ម៉ា។ តំបន់បុរាណនៅវៀតណាម កម្ពុជា និងយូណានខាងត្បូង គ្មានកំណត់ត្រាបញ្ជាក់ច្រើនឆ្នាំមកហើយ។', habitat: ['ព្រៃលាយស្លឹកធំបៃតង-ជ្រុះ', 'ព្រៃភ្នំ'], role: 'ជាមំសាសីកំពូល គ្រប់គ្រងចំនួនសត្វស៊ីស្មៅ ដើម្បីរក្សាលំនឹងបណ្ដាញអាហារក្នុងព្រៃ។' },
        vi: { name: 'Hổ Đông Dương', desc: 'Ước tính còn dưới 400 cá thể ngoài tự nhiên, chủ yếu ở tây Thái Lan và Myanmar; các vùng phân bố lịch sử ở Việt Nam, Campuchia và nam Vân Nam đã nhiều năm không có ghi nhận hoang dã xác nhận.', habitat: ['Rừng hỗn giao thường xanh và rụng lá', 'Rừng núi'], role: 'Động vật săn mồi đầu bảng, điều tiết số lượng động vật ăn cỏ để giữ ổn định mạng lưới thức ăn.' }
      }
    },
    {
      id: 'openbill', group: 'bird', iucn: 'LC', sci: 'Anastomus oscitans', img: 'img/openbill.jpg',
      reach: ['yun', 'mid', 'lower', 'delta'],
      l10n: {
        zh: { name: '钳嘴鹳', desc: '广布南亚至东南亚的湿地涉禽。冬季常见于中国云南南部湿地，夏季回到中南半岛繁殖——同一批鸟随季节往返于各国之间，是“候鸟无国界”的日常例证。', habitat: ['稻田与浅水湿地', '河漫滩'], role: '以淡水螺类等底栖动物为食，调节湿地底栖动物数量，是农田—湿地健康的常见指示鸟种。' },
        en: { name: 'Asian Openbill', desc: 'A wetland stork widespread from South to Southeast Asia. Common in winter on the wetlands of southern Yunnan, it returns to Indochina to breed in summer — the same birds moving between countries with the seasons, a daily example of "birds without borders".', habitat: ['Rice paddies and shallow wetlands', 'Floodplains'], role: 'Feeds on freshwater snails and other benthos, regulating wetland invertebrates; a common indicator bird for farmland–wetland health.' },
        lo: { name: 'ນົກປາກຫ່າງ', desc: 'ເປັນນົກກະດີ່ເຂດດິນຊຸ່ມ ພົບກວ້າງຕັ້ງແຕ່ອາຊີໃຕ້ ຫາ ອາຊີຕາເວັນອອກສຽງໃຕ້. ລະດູໜາວພົບທົ່ວໄປຕາມດິນຊຸ່ມທາງພາກໃຕ້ຢຸນນານ, ລະດູຮ້ອນກັບໄປແຜ່ພັນໃນແຫຼມອິນດູຈີນ — ເປັນຕົວຢ່າງປະຈຳວັນຂອງ “ນົກອົບພະຍົບທີ່ບໍ່ມີຊາຍແດນ”.', habitat: ['ນາ ແລະ ດິນຊຸ່ມຕື້ນ', 'ທົ່ງນ້ຳຖ້ວມລຽບແມ່ນ້ຳ'], role: 'ກິນຫອຍນ້ຳຈືດ ແລະ ສັດໜ້າດິນອື່ນໆ, ຄວບຄຸມຈຳນວນສັດໜ້າດິນໃນດິນຊຸ່ມ.' },
        th: { name: 'นกปากห่าง', desc: 'นกกระสาพื้นที่ชุ่มน้ำที่พบกว้างตั้งแต่เอเชียใต้ถึงเอเชียตะวันออกเฉียงใต้ ฤดูหนาวพบทั่วไปตามพื้นที่ชุ่มน้ำยูนนานตอนใต้ ฤดูร้อนกลับไปผสมพันธุ์ในอินโดจีน — เป็นตัวอย่างประจำวันของ “นกไร้พรมแดน”', habitat: ['นาข้าวและพื้นที่ชุ่มน้ำตื้น', 'ที่ราบน้ำท่วมถึง'], role: 'กินหอยน้ำจืดและสัตว์หน้าดินอื่น ๆ ควบคุมปริมาณสัตว์หน้าดินในพื้นที่ชุ่มน้ำ เป็นนกดัชนีสุขภาพพื้นที่ชุ่มน้ำ' },
        my: { name: 'အာရှနှုတ်သီးဟငှက်', desc: 'တောင်အာရှမှ အရှေ့တောင်အာရှအထိ ကျယ်ပြန့်စွာ တွေ့ရသော ရေတိမ်ချိုးငှက်ဖြစ်သည်။ ဆောင်းရာသီတွင် ယူနန်တောင်ပိုင်း ရေတိမ်ဒေသ၌ အတွေ့များပြီး နွေရာသီတွင် အင်ဒိုချိုင်းနားသို့ ပြန်၍ သားပေါက်သည် — “နယ်နိမိတ်မဲ့ ငှက်များ” ၏ နေ့စဉ်ဥပမာဖြစ်သည်။', habitat: ['စပါးခင်းနှင့် ရေတိမ်ဒေသများ', 'ရေလွှမ်းလွင်ပြင်'], role: 'ရေချိုခရုနှင့် အခြား အောက်ခြေသတ္တဝါများကို စားပြီး ရေတိမ်ဒေသ အောက်ခြေသတ္တဝါအရေအတွက်ကို ထိန်းညှိသည်။' },
        km: { name: 'កុកចំពុះហ', desc: 'ជាសត្វកុកដីសើម រីករាលដាលពីអាស៊ីខាងត្បូងដល់អាស៊ីអាគ្នេយ៍។ រដូវរងារឃើញញឹកញាប់តាមដីសើមយូណានខាងត្បូង រដូវក្ដៅត្រឡប់ទៅបន្តពូជនៅឥណ្ឌូចិន — ជាឧទាហរណ៍ប្រចាំថ្ងៃនៃ “សត្វស្លាបគ្មានព្រំដែន”។', habitat: ['ស្រែ និងដីសើមរាក់', 'តំបន់លិចទឹកតាមមាត់ទន្លេ'], role: 'ស៊ីខ្យងទឹកសាប និងសត្វបាតដទៃទៀត ជួយគ្រប់គ្រងចំនួនសត្វបាតក្នុងដីសើម។' },
        vi: { name: 'Cò nhạn', desc: 'Loài chim nước vùng đất ngập nước phân bố rộng từ Nam Á đến Đông Nam Á. Mùa đông thường gặp ở các vùng đất ngập nước nam Vân Nam, mùa hè trở về Đông Dương sinh sản — ví dụ thường nhật về “chim không biên giới”.', habitat: ['Ruộng lúa và đất ngập nước nông', 'Bãi bồi ven sông'], role: 'Ăn ốc nước ngọt và các động vật đáy khác, điều tiết động vật đáy ở vùng đất ngập nước.' }
      }
    },
    {
      id: 'parashorea', group: 'plant', iucn: 'EN', sci: 'Parashorea chinensis', img: 'img/parashorea.jpg',
      reach: ['yun'],
      l10n: {
        zh: { name: '望天树', desc: '龙脑香科高大乔木，中国云南南部热带雨林的标志树种，主干挺拔高可达 60—80 米，人称“雨林巨人”。产西双版纳至老挝北部的沟谷雨林，是中老跨境雨林的建群种之一。', habitat: ['热带雨林沟谷', '石灰岩山地雨林'], role: '雨林上层优势种，为附生植物、藤本与树栖动物提供立体栖息层，维系林冠的完整与连通。' },
        en: { name: 'Wangtian Tree', desc: 'A towering dipterocarp and an emblem of southern Yunnan\'s tropical rainforest, its straight trunk rising 60–80 m — a "giant of the rainforest". Native to the valley rainforests from Xishuangbanna to northern Laos, it is a keystone species of the China–Lao cross-border rainforests.', habitat: ['Rainforest valleys', 'Limestone montane rainforest'], role: 'A dominant upper-canopy tree providing a vertical habitat for epiphytes, lianas and arboreal animals, sustaining canopy integrity and connectivity.' },
        lo: { name: 'ໄມ້ຫວັງຟ້າ', desc: 'ໄມ້ໃຫຍ່ວົງຍາງ ເປັນສັນຍາລັກຂອງປ່າຝົນເຂດຮ້ອນພາກໃຕ້ຢຸນນານ ລຳຕົ້ນສູງ 60–80 ແມັດ ເປັນ “ຍັກແຫ່ງປ່າຝົນ”. ພົບຕາມປ່າຮ່ອມພູຕັ້ງແຕ່ສິບສອງພັນນາ ຫາ ພາກເໜືອລາວ.', habitat: ['ຮ່ອມພູປ່າຝົນ', 'ປ່າຝົນພູຫີນປູນ'], role: 'ພືດຊັ້ນເທິງຂອງປ່າຝົນ, ເປັນບ່ອນອາໄສແບບຊັ້ນໆ ສຳລັບກ້ວຍໄມ້ ເຄືອ ແລະ ສັດຢູ່ເທິງຕົ້ນໄມ້.' },
        th: { name: 'ไม้มองฟ้า', desc: 'ไม้ยืนต้นใหญ่ในวงศ์ยางนา เป็นไม้สัญลักษณ์ของป่าฝนเขตร้อนยูนนานตอนใต้ ลำต้นตรงสูง 60–80 เมตร เรียกกันว่า “ยักษ์แห่งป่าฝน” พบตามป่าหุบเขาตั้งแต่สิบสองปันนาถึงลาวตอนเหนือ', habitat: ['หุบเขาป่าฝน', 'ป่าฝนเขาหินปูน'], role: 'ไม้เรือนยอดชั้นบน ให้ที่อยู่อาศัยแนวตั้งแก่ไม้อิงอาศัย เถาวัลย์ และสัตว์บนต้นไม้ คงความสมบูรณ์และเชื่อมโยงของเรือนยอด' },
        my: { name: 'မိုးမျှော်ပင်', desc: 'ဒိပ်တီရိုကာ့ပ်မျိုးရင်း သစ်ပင်ကြီးဖြစ်ပြီး တရုတ်နိုင်ငံ ယူနန်တောင်ပိုင်း အပူပိုင်းမိုးသစ်တော၏ သင်္ကေတမျိုးစိတ်ဖြစ်သည်။ ပင်စည်ဖြောင့်မတ်၍ ၆၀–၈၀ မီတာ မြင့်ကာ “မိုးသစ်တော၏ ဘီလူးကြီး” ဟု ခေါ်သည်။', habitat: ['မိုးသစ်တော ချိုင့်ဝှမ်းများ', 'ထုံးကျောက်တောင်မိုးသစ်တော'], role: 'မိုးသစ်တော အပေါ်ယံအလွှာ၏ လွှမ်းမိုးမျိုးစိတ်ဖြစ်ပြီး သစ်ခွ၊ နွယ်ပင်နှင့် သစ်ပင်ပေါ်နေသတ္တဝါများအတွက် ဒေါင်လိုက်နေရပ်ကို ဖန်တီးပေးသည်။' },
        km: { name: 'ដើមមើលមេឃ', desc: 'ជាឈើធំត្រកូលឌីបតេរ៉ូកាប ជានិមិត្តរូបនៃព្រៃត្រូពិចយូណានខាងត្បូង ដើមត្រង់ខ្ពស់ ៦០–៨០ ម៉ែត្រ ហៅថា “យក្សនៃព្រៃត្រូពិច”។', habitat: ['ជ្រលងព្រៃត្រូពិច', 'ព្រៃត្រូពិចភ្នំថ្មកំបោរ'], role: 'ជាប្រភេទលេចធ្លោលើស្រទាប់ខាងលើ ផ្ដល់ជម្រកបញ្ឈរដល់រុក្ខជាតិបរិវាស វល្លិ និងសត្វរស់លើដើមឈើ។' },
        vi: { name: 'Cây vọng thiên', desc: 'Cây gỗ lớn họ Dầu, là loài biểu trưng của rừng mưa nhiệt đới nam Vân Nam, thân thẳng cao 60–80 m, được gọi là “người khổng lồ của rừng mưa”.', habitat: ['Thung lũng rừng mưa', 'Rừng mưa núi đá vôi'], role: 'Loài ưu thế tầng trên, tạo nơi sống theo chiều thẳng đứng cho thực vật bì sinh, dây leo và động vật trên cây.' }
      }
    },
    {
      id: 'teak', group: 'plant', iucn: 'EN', sci: 'Tectona grandis', img: 'img/teak.jpg',
      reach: ['north', 'mid'],
      l10n: {
        zh: { name: '柚木', desc: '唇形科大乔木，木材被誉为“万木之王”，是东南亚热带季雨林的重要经济与生态树种。天然分布于泰国、老挝、缅甸北部等地，属澜湄流域代表性的跨境用材树种。', habitat: ['热带季雨林', '山地落叶林'], role: '凋落叶归还土壤养分，成熟林为多种动物提供栖息，是季雨林恢复与可持续经营的关键树种。' },
        en: { name: 'Teak', desc: 'A large deciduous tree (family Lamiaceae) whose timber is prized as the "king of woods"; a key economic and ecological species of Southeast Asia\'s seasonal tropical forests, native from Thailand and Laos to northern Myanmar.', habitat: ['Seasonal tropical (monsoon) forest', 'Montane deciduous forest'], role: 'Its leaf litter returns nutrients to the soil, mature stands shelter many animals, and it is central to forest restoration and sustainable management.' },
        lo: { name: 'ໄມ້ສັກ', desc: 'ໄມ້ໃຫຍ່ຫຼົ່ນໃບໃນວົງ Lamiaceae, ເນື້ອໄມ້ຖືກຍົກຍ້ອງວ່າເປັນ “ລາຊາແຫ່ງໄມ້”. ເປັນໄມ້ເສດຖະກິດ ແລະ ນິເວດທີ່ສຳຄັນຂອງປ່າດົງດິບເຂດຮ້ອນຕາມລະດູ.', habitat: ['ປ່າດົງດິບຕາມລະດູ', 'ປ່າຫຼົ່ນໃບຕາມພູ'], role: 'ໃບຫຼົ່ນຄືນທາດອາຫານໃຫ້ດິນ, ປ່າທີ່ແກ່ເປັນທີ່ຢູ່ຂອງສັດຫຼາຍຊະນິດ.' },
        th: { name: 'สัก', desc: 'ไม้ยืนต้นผลัดใบขนาดใหญ่ในวงศ์ Lamiaceae เนื้อไม้ยกย่องว่า “ราชาแห่งไม้” เป็นไม้เศรษฐกิจและนิเวศสำคัญของป่าดิบแล้งเขตร้อนในเอเชียตะวันออกเฉียงใต้', habitat: ['ป่าดิบแล้งเขตร้อน', 'ป่าผลัดใบตามภูเขา'], role: 'ซากใบร่วงคืนธาตุอาหารให้ดิน ป่าแก่ให้ที่อยู่แก่สัตว์หลายชนิด' },
        my: { name: 'ကျွန်း', desc: 'အရွက်ကြွေ သစ်ပင်ကြီးဖြစ်ပြီး သစ်သားကို “သစ်၏ဘုရင်” ဟု တင်စားကြသည်။ အရှေ့တောင်အာရှ၏ မုတ်သုံသစ်တောများတွင် စီးပွားရေးနှင့် ဂေဟဗေဒအရ အရေးပါသော မျိုးစိတ်ဖြစ်သည်။', habitat: ['မုတ်သုံအပူပိုင်းသစ်တော', 'တောင်ပေါ်အရွက်ကြွေသစ်တော'], role: 'အရွက်ကြွေများက မြေဆီလွှာသို့ အာဟာရပြန်ပေးပြီး သစ်တောအိုများသည် တိရစ္ဆာန်များစွာအတွက် နေရပ်ဖြစ်သည်။' },
        km: { name: 'សាក', desc: 'ជាឈើធំជ្រុះស្លឹកក្នុងត្រកូល Lamiaceae ឈើរបស់វាត្រូវបានលើកតម្កើងថា “ស្ដេចនៃឈើ”។', habitat: ['ព្រៃស្រោងត្រូពិចតាមរដូវ', 'ព្រៃជ្រុះស្លឹកតាមភ្នំ'], role: 'ស្លឹកជ្រុះប្រគល់ជីជាតិដល់ដី ព្រៃចាស់ជាទីជម្រកសត្វជាច្រើន។' },
        vi: { name: 'Tếch', desc: 'Cây gỗ lớn rụng lá họ Hoa môi (Lamiaceae), gỗ được ca tụng là “vua của các loại gỗ”, một loài kinh tế và sinh thái quan trọng của rừng mưa nhiệt đới theo mùa Đông Nam Á.', habitat: ['Rừng nhiệt đới theo mùa', 'Rừng rụng lá miền núi'], role: 'Lá rụng trả lại dinh dưỡng cho đất, rừng trưởng thành là nơi cư trú của nhiều loài động vật.' }
      }
    },
    {
      id: 'rosewood', group: 'plant', iucn: 'CR', sci: 'Dalbergia cochinchinensis', img: 'img/rosewood.jpg',
      reach: ['mid', 'lower', 'delta'],
      l10n: {
        zh: { name: '交趾黄檀', desc: '豆科名贵硬木，俗称“大红酸枝”“暹罗红木”，是制作高端红木家具的珍稀树种。天然分布于泰国、老挝、柬埔寨、越南的低地森林，因高强度采伐与栖息地丧失，种群急剧下降。', habitat: ['低地常绿与半落叶林', '河谷次生林'], role: '豆科乔木可固氮肥土，其树冠与荚果为林下生物提供食物与庇护。' },
        en: { name: 'Siamese Rosewood', desc: 'A prized leguminous hardwood known as "Siamese rosewood", used for high-end furniture; native to the lowland forests of Thailand, Laos, Cambodia and Viet Nam, its population has fallen sharply from over-harvesting and habitat loss.', habitat: ['Lowland evergreen and semi-deciduous forest', 'Riparian secondary forest'], role: 'A nitrogen-fixing legume that enriches soil; its canopy and pods feed and shelter forest-floor wildlife.' },
        lo: { name: 'ໄມ້ພະຍຸງ', desc: 'ໄມ້ແຂງມີຄ່າວົງຖົ່ວ (Fabaceae), ເອີ້ນວ່າ “ໄມ້ດູ່ກຸຫຼາບສະຫຍາມ”, ໃຊ້ເຮັດເຄື່ອງເຟີນິເຈີຊັ້ນສູງ. ປະຊາກອນຫຼຸດລົງຢ່າງໜັກຈາກການຕັດໄມ້ ແລະ ການສູນເສຍທີ່ຢູ່ອາໄສ.', habitat: ['ປ່າດົງດິບ-ເຄິ່ງຫຼົ່ນໃບທີ່ລຸ່ມ', 'ປ່າຟື້ນຟູລຽບແມ່ນ້ຳ'], role: 'ເປັນພືດຕະກຸນຖົ່ວຕຶງທາດໄນໂຕຣເຈນ, ບຳລຸງດິນ, ເຮືອນຍອດເປັນທີ່ພັກຂອງສັດ.' },
        th: { name: 'พะยูง', desc: 'ไม้เนื้อแข็งมีค่าในวงศ์ถั่ว รู้จักกันว่า “ไม้ชิงชันสยาม” ใช้ทำเฟอร์นิเจอร์ชั้นสูง ประชากรลดลงอย่างหนักจากการตัดไม้และการสูญเสียถิ่นที่อยู่', habitat: ['ป่าดิบแล้ง-กึ่งผลัดใบที่ลุ่ม', 'ป่ารุ่นริมน้ำ'], role: 'พืชตระกูลถั่วตรึงไนโตรเจนบำรุงดิน เรือนยอดและฝักเป็นอาหารและที่หลบภัยให้สัตว์ป่า' },
        my: { name: 'စီယမ်နှင်းဆီသစ်', desc: 'အဖိုးတန် ပဲမျိုးရင်းသစ်မာဖြစ်ပြီး “စီယမ် နှင်းဆီသစ်” ဟု လူသိများကာ အဆင့်မြင့်ပရိဘောဂပြုလုပ်ရန် အသုံးပြုသည်။ ခုတ်ယူမှုနှင့် နေရပ်ဆုံးရှုံးမှုကြောင့် အကောင်ရေ သိသိသာသာ ကျဆင်းခဲ့သည်။', habitat: ['မြေနိမ့် အမြဲစိမ်း-အရွက်ကြွေရောသစ်တော', 'မြစ်ကမ်းနား ဒုတိယသစ်တော'], role: 'နိုက်ထရိုဂျင်ဖမ်းယူသော ပဲမျိုးရင်းဖြစ်၍ မြေကိုအားဖြည့်ပေးပြီး အမိုးနှင့် အသီးတောင့်များက တောရိုင်းတိရစ္ဆာန်များကို အစာနှင့် လုံခြုံမှုပေးသည်။' },
        km: { name: 'គ្រញូង', desc: 'ជាឈើរឹងមានតម្លៃក្នុងត្រកូល Fabaceae គេស្គាល់ថា “គ្រញូងសៀម” ប្រើធ្វើគ្រឿងសង្ហារិមលំដាប់ខ្ពស់។ ក្រុមប្រភេទធ្លាក់ចុះខ្លាំងដោយសារការកាប់និងការបាត់បង់ទីជម្រក។', habitat: ['ព្រៃបៃតង-ពាក់កណ្ដាលជ្រុះស្លឹកតាមទំនាប', 'ព្រៃបន្ទាប់បន្សំតាមដងទន្លេ'], role: 'ជារុក្ខជាតិត្រកូលសណ្ដែកចាប់អាសូត ជួយដី ម្លប់និងផ្លែជាអាហារនិងទីជម្រកសត្វ។' },
        vi: { name: 'Cẩm lai', desc: 'Cây gỗ cứng quý họ Đậu (Fabaceae), còn gọi “trắc hồng” hay “gỗ hồng Xiêm”, dùng làm đồ nội thất cao cấp; quần thể suy giảm mạnh do khai thác quá mức và mất sinh cảnh.', habitat: ['Rừng thường xanh và nửa rụng lá vùng thấp', 'Rừng thứ sinh ven sông'], role: 'Cây họ Đậu cố định đạm bồi bổ đất; tán và quả là thức ăn, nơi trú ẩn cho động vật tầng thấp.' }
      }
    },
    {
      id: 'dipterocarp', group: 'plant', iucn: 'VU', sci: 'Dipterocarpus alatus', img: 'img/dipterocarp.jpg',
      reach: ['north', 'mid', 'lower'],
      l10n: {
        zh: { name: '大花龙脑香', desc: '龙脑香科高大常绿乔木，泰国、老挝、柬埔寨、越南低地雨林的常见优势种，树皮可产树脂，果实具两枚长翅，是东南亚雨林的重要建群树种。', habitat: ['低地常绿雨林', '河岸林'], role: '雨林冠层建群种，树脂与果实滋养多种昆虫和动物，是维持雨林结构与养分循环的关键树种。' },
        en: { name: 'Yang Na', desc: 'A tall evergreen dipterocarp and a common dominant of the lowland rainforests of Thailand, Laos, Cambodia and Viet Nam; its bark yields resin and its paired, wing-like fruits give the genus its name.', habitat: ['Lowland evergreen rainforest', 'Riparian forest'], role: 'A canopy keystone species; its resin and fruit sustain many insects and animals, maintaining rainforest structure and nutrient cycles.' },
        lo: { name: 'ໄມ້ຍາງ', desc: 'ໄມ້ດົງດິບໃຫຍ່ວົງຍາງ, ເປັນພືດເດັ່ນທົ່ວໄປໃນປ່າດົງດິບທີ່ລຸ່ມຂອງໄທ ລາວ ກຳປູເຈຍ ແລະ ຫວຽດນາມ; ເປືອກໃຫ້ຢາງ, ໝາກມີປີກຍາວສອງປີກ.', habitat: ['ປ່າດົງດິບທີ່ລຸ່ມ', 'ປ່າລຽບແມ່ນ້ຳ'], role: 'ພືດຫຼັກຂອງເຮືອນຍອດປ່າ, ຢາງ ແລະ ໝາກລ້ຽງແມງໄມ້ ແລະ ສັດຫຼາຍຊະນິດ.' },
        th: { name: 'ยางนา', desc: 'ไม้ยืนต้นขนาดใหญ่ในวงศ์ยาง เป็นไม้เด่นทั่วไปในป่าดิบชื้นที่ลุ่มของไทย ลาว กัมพูชา และเวียดนาม เปลือกให้น้ำยาง ผลมีปีกยาวสองปีก', habitat: ['ป่าดิบชื้นที่ลุ่ม', 'ป่าริมน้ำ'], role: 'ไม้หลักของเรือนยอดป่า ยางและผลเลี้ยงแมลงและสัตว์หลากชนิด' },
        my: { name: 'ကညင်', desc: 'ဒိပ်တီရိုကာ့ပ်မျိုးရင်း အမြဲစိမ်းသစ်ပင်ကြီးဖြစ်ပြီး ထိုင်း၊ လာအို၊ ကမ္ဘောဒီးယားနှင့် ဗီယက်နမ်တို့၏ မြေနိမ့်မိုးသစ်တောများတွင် အဖြစ်များသည်။ အခေါက်က သစ်စေးထွက်ပြီး အသီးတွင် အတောင်ရှည်နှစ်ခုပါရှိသည်။', habitat: ['မြေနိမ့်အမြဲစိမ်းမိုးသစ်တော', 'မြစ်ကမ်းသစ်တော'], role: 'အမိုးအလွှာ၏ အဓိကမျိုးစိတ်ဖြစ်ပြီး သစ်စေးနှင့် အသီးများက အင်းဆက်နှင့် တိရစ္ဆာန်များစွာကို အစာပေးသည်။' },
        km: { name: 'ឈើទៀល', desc: 'ជាឈើបៃតងធំត្រកូលឌីបតេរ៉ូកាប ជាប្រភេទលេចធ្លោក្នុងព្រៃត្រូពិចតំបន់ទាបនៃថៃ ឡាវ កម្ពុជា និងវៀតណាម។ សំបកផ្ដល់ជ័រ ផ្លែមានស្លាបវែងពីរ។', habitat: ['ព្រៃបៃតងតំបន់ទាប', 'ព្រៃតាមដងទន្លេ'], role: 'ជាប្រភេទស្នូលនៃគម្របព្រៃ ជ័រនិងផ្លែចិញ្ចឹមសត្វល្អិតនិងសត្វជាច្រើន។' },
        vi: { name: 'Dầu nước', desc: 'Cây gỗ lớn thường xanh họ Dầu, là loài ưu thế phổ biến trong rừng mưa vùng thấp của Thái Lan, Lào, Campuchia và Việt Nam; vỏ cho nhựa dầu, quả có hai cánh dài.', habitat: ['Rừng mưa thường xanh vùng thấp', 'Rừng ven sông'], role: 'Loài chủ chốt của tán rừng; nhựa và quả nuôi dưỡng nhiều loài côn trùng, động vật.' }
      }
    },
    {
      id: 'mangrove', group: 'plant', iucn: 'LC', sci: 'Avicennia marina', img: 'img/mangrove.jpg',
      reach: ['delta'],
      l10n: {
        zh: { name: '白骨壤', desc: '红树林先锋树种，耐盐耐浸，气生根发达，广泛分布于潮间带滩涂，是湄公河三角洲等河口海岸红树林的重要组成，也是红树科中分布最广者之一。', habitat: ['潮间带滩涂', '河口盐沼'], role: '固岸护堤、防风消浪，落叶为底栖生物与鱼虾提供食物，是海岸湿地碳汇与生态屏障的重要组成部分。' },
        en: { name: 'Grey Mangrove', desc: 'A pioneer mangrove that tolerates salt and tidal immersion, with abundant pneumatophores. Widely spread across intertidal mudflats, it is a key member of estuarine mangroves such as the Mekong Delta.', habitat: ['Intertidal mudflats', 'Estuarine salt marshes'], role: 'Stabilises shorelines and buffers waves; its leaf litter feeds benthos, fish and shrimp, forming a vital carbon sink and coastal buffer.' },
        lo: { name: 'ໄມ້ຊາຍເລນ', desc: 'ພືດບຸກເບີກຂອງປ່າຊາຍເລນ, ທົນເຄັມ ທົນນ້ຳຂຶ້ນລົງ, ມີຮາກຫາຍໃຈຫຼາຍ, ແຜ່ໄປຕາມຫາດຕົມຊາຍເລນ; ເປັນສ່ວນສຳຄັນຂອງປ່າຊາຍເລນປາກແມ່ນ້ຳ ເຊັ່ນ ດິນດອນສາມຫຼ່ຽມແມ່ຂອງ.', habitat: ['ຫາດຕົມຊາຍເລນ', 'ດິນເຄັມປາກແມ່ນ້ຳ'], role: 'ຍຶດຝັ່ງ ກັນຄື້ນ, ໃບຫຼົ່ນເປັນອາຫານຂອງສັດໜ້າດິນ ປາ ແລະ ກຸ້ງ.' },
        th: { name: 'แสมขาว', desc: 'ไม้เบิกนำของป่าชายเลน ทนเค็มทนน้ำขึ้นน้ำลง มีรากหายใจจำนวนมาก กระจายตามหาดเลนน้ำขึ้นน้ำลง เป็นองค์ประกอบสำคัญของป่าชายเลนปากแม่น้ำ เช่น สามเหลี่ยมปากแม่น้ำโขง', habitat: ['หาดเลนน้ำขึ้นน้ำลง', 'ที่ลุ่มเค็มปากแม่น้ำ'], role: 'ยึดชายฝั่งกันคลื่น ซากใบเป็นอาหารของสัตว์หน้าดิน ปลาและกุ้ง เป็นแหล่งกักเก็บคาร์บอนและแนวกันชนชายฝั่ง' },
        my: { name: 'လမု', desc: 'ဒီရေတော၏ ရှေ့ဆောင်မျိုးစိတ်ဖြစ်ပြီး ဆားနှင့် ဒီရေကို ခံနိုင်ကာ အမြစ်ထောက်ပံ့ပင်များ ပေါများသည်။ ဒီရေကွက်နှင့် မြစ်ဝဒီရေတောများတွင် ကျယ်ပြန့်စွာ ပေါက်ရောက်သည်။', habitat: ['ဒီရေကွက်များ', 'မြစ်ဝဆားမြေနိမ့်များ'], role: 'ကမ်းကိုထိန်းကာ လှိုင်းကိုကာကွယ်ပေးပြီး အရွက်ကြွေများက အောက်ခြေသတ္တဝါ၊ ငါးနှင့် ပုစွန်ကို အစာပေးသည်။' },
        km: { name: 'កោងកាងស', desc: 'ជារុក្ខជាតិនាំមុខនៃព្រៃកោងកាង ធន់ប្រៃ ធន់ទឹកឡើងចុះ មានឫសដកដង្ហើមច្រើន រីករាលដាលតាមដីល្បាប់មាត់សមុទ្រ។', habitat: ['ដីល្បាប់តំបន់ទឹកឡើងចុះ', 'ដីប្រៃមាត់ទន្លេ'], role: 'ទប់ច្រាំង ទប់រលក ស្លឹកជ្រុះជាអាហាររបស់សត្វបាត ត្រី និងបង្គា។' },
        vi: { name: 'Mắm biển', desc: 'Loài tiên phong của rừng ngập mặn, chịu mặn và ngập triều, có nhiều rễ thở; phân bố rộng trên các bãi bùn gian triều, là thành phần quan trọng của rừng ngập mặn cửa sông như Đồng bằng sông Cửu Long.', habitat: ['Bãi bùn gian triều', 'Đầm lầy mặn cửa sông'], role: 'Giữ bờ chắn sóng; lá rụng là thức ăn cho sinh vật đáy, cá và tôm, là bồn chứa carbon và vành đai bảo vệ bờ biển.' }
      }
    }
  ]
};