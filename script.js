/**
 * ═══════════════════════════════════════════
 * JL709 Minecraft Profile - JavaScript
 * ═══════════════════════════════════════════
 */

// ─── Translations Dictionary ─────────────────────────
const translations = {
  'zh-CN': {
    nav_home: '首页',
    nav_about: '关于我',
    nav_contact: '联系我',
    hero_tagline: '一个热爱生存模式的普通玩家，享受挖矿、盖房子和探索世界的每一天。',
    stat_level: '难度：普通',
    stat_xp: '存档：好几个',
    stat_achievements: '钻石：若干',
    about_title: '关于我',
    about_p1: '你好！我是 JL709，一个普通的 Minecraft 生存玩家。平时喜欢挖矿、盖房子、探索各种生物群系，偶尔也会去下界和末地转转。',
    about_p2: '生存模式玩了好几年了，从最开始的挖三填一到现在的自动化农场，一直在慢慢进步中。欢迎一起联机或者交流游戏心得！',
    detail_location: '主世界 · 中国',
    detail_class: '模式：生存模式',
    detail_status: '游戏时长：好几年了',
    detail_interests: '爱好：挖矿 · 盖房子 · 探索',
    contact_title: '联系我',
    contact_desc: '如果想一起联机生存、交换资源或者聊聊游戏心得，欢迎通过邮件联系我。看到会尽快回！'
  },
  'zh-TW': {
    nav_home: '首頁',
    nav_about: '關於我',
    nav_contact: '聯繫我',
    hero_tagline: '一個熱愛生存模式的普通玩家，享受挖礦、蓋房子和探索世界的每一天。',
    stat_level: '難度：普通',
    stat_xp: '存檔：好幾個',
    stat_achievements: '鑽石：若干',
    about_title: '關於我',
    about_p1: '你好！我是 JL709，一個普通的 Minecraft 生存玩家。平時喜歡挖礦、蓋房子、探索各種生物群系，偶爾也會去下界和末地轉轉。',
    about_p2: '生存模式玩了好幾年了，從最開始的挖三填一到現在的自動化農場，一直在慢慢進步中。歡迎一起聯機或者交流遊戲心得！',
    detail_location: '主世界 · 中國',
    detail_class: '模式：生存模式',
    detail_status: '遊戲時長：好幾年了',
    detail_interests: '愛好：挖礦 · 蓋房子 · 探索',
    contact_title: '聯繫我',
    contact_desc: '如果想一起聯機生存、交換資源或者聊聊遊戲心得，歡迎通過郵件聯繫我。看到會盡快回！'
  },
  'en': {
    nav_home: 'Home',
    nav_about: 'About Me',
    nav_contact: 'Contact',
    hero_tagline: 'A regular survival mode player who enjoys mining, building houses, and exploring every day.',
    stat_level: 'Difficulty: Normal',
    stat_xp: 'Worlds: Several',
    stat_achievements: 'Diamonds: Plenty',
    about_title: 'About Me',
    about_p1: 'Hi! I\'m JL709, just an ordinary Minecraft survival player. I enjoy mining, building houses, exploring different biomes, and occasionally visiting the Nether and The End.',
    about_p2: 'I\'ve been playing survival mode for several years now, from the classic dig-three-place-one style to automated farms — always improving slowly. Feel free to team up or chat about the game!',
    detail_location: 'Overworld · China',
    detail_class: 'Mode: Survival',
    detail_status: 'Playtime: Several years',
    detail_interests: 'Hobbies: Mining · Building · Exploring',
    contact_title: 'Contact Me',
    contact_desc: 'If you want to play survival together, trade resources, or just chat about the game, feel free to reach out via email. I\'ll get back to you soon!'
  }
};

// ─── Language Switcher Logic ───────────────────────
(function() {
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const currentLangSpan = document.getElementById('currentLang');
  const langOptions = document.querySelectorAll('.lang-option');
  
  if (!langBtn || !langDropdown) return;
  
  let currentLang = 'zh-CN';
  
  // Toggle dropdown
  langBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    langDropdown.classList.toggle('active');
  });
  
  // Close when clicking outside
  document.addEventListener('click', function() {
    langDropdown.classList.remove('active');
  });
  
  // Handle language selection
  langOptions.forEach(function(option) {
    option.addEventListener('click', function() {
      const selectedLang = this.getAttribute('data-lang');
      if (selectedLang === currentLang) return;
      
      currentLang = selectedLang;
      
      // Update selected state
      langOptions.forEach(function(opt) {
        opt.classList.remove('selected');
      });
      this.classList.add('selected');
      
      // Update button text
      const langNames = {
        'zh-CN': '简体中文',
        'zh-TW': '繁體中文',
        'en': 'English'
      };
      currentLangSpan.textContent = langNames[selectedLang];
      
      // Apply translations
      applyTranslations(selectedLang);
      
      // Update HTML lang attribute
      document.documentElement.lang = selectedLang;
    });
  });
  
  function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;
    
    document.querySelectorAll('[data-lang-key]').forEach(function(el) {
      const key = el.getAttribute('data-lang-key');
      if (t[key]) {
        el.textContent = t[key];
      }
    });
  }
})();

// ─── Mobile Navigation Toggle ──────────────────────
(function() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  
  if (!toggle || !links) return;
  
  toggle.addEventListener('click', function() {
    links.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  links.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      links.classList.remove('active');
    });
  });
})();
