/* =====================================================================
   الحصن (Al-Hisn) — Application Logic
   100% Client-Side · Offline Ready · Zero Accounts
   ===================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'al_hisn_state_v1';
  const CATEGORIES = window.HISN_CATEGORIES || [];
  const ITEMS = window.HISN_ITEMS || [];
  const RUQYAH = window.HISN_RUQYAH || [];
  const TASBIH_PHRASES = window.HISN_TASBIH || [];

  // -------------------- SVG Icons --------------------
  const ICONS = {
    sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    sunset: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M16 18a4 4 0 0 0-8 0"/></svg>',
    sunrise: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0"/></svg>',
    moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    prayer: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 2 4 4.5 4 7v11H8V10c0-2.5 2-5 4-7z"/><path d="M4 21h16M12 12v4"/></svg>',
    adhan: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    heart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFilled: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    shield: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    compass: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    leaf: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    users: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    cup: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    shirt: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
    cloud: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6M8 14v6M12 16v6"/></svg>',
    chat: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    beads: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="5" r="2"/><circle cx="17.5" cy="7.5" r="2"/><circle cx="19" cy="13" r="2"/><circle cx="15.5" cy="18" r="2"/><circle cx="8.5" cy="18" r="2"/><circle cx="5" cy="13" r="2"/><circle cx="6.5" cy="7.5" r="2"/><path d="M12 20v3" stroke-linecap="round"/></svg>',
    search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    settings: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.09H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    share: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    back: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    prev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    next: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    reset: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    list: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    flame: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.3 3.2-1.2 5.4-2.8 7.3-.9 1.1-1.7 2.2-1.7 3.7a4.5 4.5 0 0 0 9 0c0-2.6-1.5-4.7-2.6-6.2 2.4 1.1 5.1 4.2 5.1 7.7a7 7 0 0 1-14 0C5 9.1 8.8 5.2 12 2z"/></svg>',
    star: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>',
    copy: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    download: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    book: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6z"/><circle cx="12" cy="11.5" r="2" fill="currentColor"/></svg>'
  };

  // -------------------- Bilingual UI Copy --------------------
  const I18N = {
    ar: {
      appName: 'الحصن',
      appSub: 'حصن المسلم',
      navHome: 'الرئيسية',
      navTasbih: 'السبحة',
      navSearch: 'البحث',
      navFav: 'المفضلة',
      navSettings: 'الإعدادات',
      timeNowMorning: 'الأذكار المناسبة الآن',
      timeNowEvening: 'الأذكار المناسبة الآن',
      timeNowSleep: 'أذكار ختام اليوم',
      startNow: 'ابدأ القراءة',
      continueNow: 'أكمل من حيث توقفت',
      streakDays: (n) => n === 0 ? 'ابدأ سلسلتك' : n === 1 ? 'يوم واحد متتالٍ' : n === 2 ? 'يومان متتاليان' : `${n} أيام متتالية`,
      ofDone: (a, b) => `أكملت ${a} من ${b}`,
      dhikrOfDay: 'ذكر اليوم',
      dailyAdhkar: 'الأذكار اليومية',
      dailyMeta: '٦ أقسام رئيسية',
      duaChapters: 'أبواب الأدعية',
      duaMeta: '١١ بابًا · من حصن المسلم',
      totalBadge: (n) => `${n} ذكرًا ودعاءً`,
      itemsCount: (n) => n === 1 ? 'ذكر واحد' : n === 2 ? 'ذكران' : (n >= 3 && n <= 10) ? `${n} أذكار` : (n >= 11 && n <= 99) ? `${n} ذكرًا` : `${n} ذكر`,
      doneLabel: 'مكتمل',
      tapToCount: 'اضغط للعدّ',
      completed: 'تمّ بحمد الله',
      prev: 'السابق',
      next: 'التالي',
      overview: 'القائمة',
      resetCat: 'إعادة',
      catCompleteTitle: 'تقبّل الله طاعتك',
      catCompleteSub: (name) => `أتممتَ ${name} بفضل الله وتوفيقه.`,
      restartCat: 'القراءة من جديد',
      backHome: 'العودة للرئيسية',
      tasbihTitle: 'السبحة الإلكترونية',
      tasbihTarget: 'الهدف',
      unlimited: 'بلا حد',
      currentCount: 'العدّة',
      totalCount: 'الإجمالي',
      roundsCount: 'الدورات',
      undo: 'تراجع',
      resetRound: 'تصفير الدورة',
      resetAll: 'تصفير الكل',
      searchPlaceholder: 'ابحث بدون تشكيل... (مثال: استغفار، رقية، سفر)',
      quickRuqyah: 'الرقية الشرعية',
      quickIstighfar: 'الاستغفار',
      quickDebt: 'الدين والهم',
      quickKursi: 'آية الكرسي',
      quickHealing: 'الشفاء',
      ruqyahBadge: 'آيات وأدعية الرقية',
      searchEmpty: 'اكتب كلمة للبحث في 134 ذكرًا ودعاءً وآيات وأدعية الرقية الشرعية.',
      noResults: 'لا توجد نتائج مطابقة لبحثك.',
      favTitle: 'المفضلة',
      favEmpty: 'لم تضف أذكارًا إلى المفضلة بعد. اضغط على القلب بجانب أي ذكر لحفظه هنا.',
      settingsTitle: 'الإعدادات',
      langLabel: 'اللغة / Language',
      themeLabel: 'المظهر',
      themeAuto: 'تلقائي',
      themeLight: 'نهاري',
      themeDark: 'ليلي',
      fontLabel: 'الخط العربي',
      fontNaskh: 'نسخ كلاسيكي',
      fontModern: 'عصري هادئ',
      fontClear: 'أصيل واضح',
      fontSizeLabel: 'حجم خط الذكر',
      fontPreview: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ',
      soundLabel: 'صوت نقرة هادئ',
      vibrateLabel: 'اهتزاز خفيف عند العدّ',
      remindersTitle: 'التذكير اليومي',
      morningReminder: 'تذكير أذكار الصباح',
      eveningReminder: 'تذكير أذكار المساء',
      sleepReminder: 'تذكير أذكار النوم',
      exportIcs: 'تصدير تذكير للتقويم (.ics)',
      remindersNote: 'تعمل التذكيرات داخل التطبيق أو عبر إشعارات المتصفح عند السماح بها. وللتنبيه الدائم دون إنترنت، يمكنك تصدير ملف التقويم (.ics) لإضافته إلى منبهات هاتفك.',
      offlineTitle: 'يعمل بدون إنترنت وبدون حساب',
      offlineNote: 'جميع الأذكار والتقدم والمفضلة والسبحة محفوظة على جهازك فقط. إجمالي المحتوى: 134 ذكرًا ودعاءً + 8 آيات وأدعية للرقية في البحث.',
      shareTitle: 'مشاركة الذكر',
      copyText: 'نسخ النص',
      shareText: 'مشاركة كنص',
      downloadImg: 'حفظ كصورة PNG',
      shareImg: 'مشاركة الصورة',
      cardStyleLight: 'بطاقة نهارية',
      cardStyleDark: 'بطاقة زمردية',
      copiedToast: 'تم نسخ الذكر إلى الحافظة',
      favAdded: 'أُضيف إلى المفضلة',
      favRemoved: 'أُزيل من المفضلة',
      resetConfirmTitle: 'تأكيد التصفير',
      resetTasbihConfirm: 'هل تريد تصفير جميع عدّادات السبحة والإجمالي والدورات؟',
      resetCatConfirm: 'هل تريد إعادة عدّادات هذا الباب من البداية؟',
      confirm: 'تأكيد',
      cancel: 'إلغاء',
      icsExported: 'تم تصدير ملف التذكير للتقويم',
      openReminder: 'فتح الأذكار',
      dismiss: 'إغلاق',
      notifBlocked: 'تم حفظ الوقت؛ يمكنك تفعيل إشعارات المتصفح أو استخدام ملف التقويم.'
    },
    en: {
      appName: 'Al-Hisn',
      appSub: 'Hisn Al-Muslim',
      navHome: 'Home',
      navTasbih: 'Tasbih',
      navSearch: 'Search',
      navFav: 'Favorites',
      navSettings: 'Settings',
      timeNowMorning: 'Recommended Right Now',
      timeNowEvening: 'Recommended Right Now',
      timeNowSleep: 'End of Day Remembrance',
      startNow: 'Start Reading',
      continueNow: 'Continue Where You Left Off',
      streakDays: (n) => n === 0 ? 'Start streak' : n === 1 ? '1 day streak' : `${n} days streak`,
      ofDone: (a, b) => `${a} of ${b} completed`,
      dhikrOfDay: 'Dhikr of the Day',
      dailyAdhkar: 'Daily Adhkar',
      dailyMeta: '6 Core Sections',
      duaChapters: 'Dua Chapters',
      duaMeta: '11 Chapters · Hisn Al-Muslim',
      totalBadge: (n) => `${n} Adhkar & Duas`,
      itemsCount: (n) => n === 1 ? '1 item' : `${n} items`,
      doneLabel: 'Done',
      tapToCount: 'Tap to count',
      completed: 'Completed',
      prev: 'Previous',
      next: 'Next',
      overview: 'List',
      resetCat: 'Reset',
      catCompleteTitle: 'May Allah accept it',
      catCompleteSub: (name) => `You completed ${name}.`,
      restartCat: 'Read Again',
      backHome: 'Back to Home',
      tasbihTitle: 'Digital Tasbih',
      tasbihTarget: 'Target',
      unlimited: 'Unlimited',
      currentCount: 'Count',
      totalCount: 'Total',
      roundsCount: 'Rounds',
      undo: 'Undo',
      resetRound: 'Reset Round',
      resetAll: 'Reset All',
      searchPlaceholder: 'Search Arabic (no tashkeel) or English... e.g., ruqyah',
      quickRuqyah: 'Ruqyah',
      quickIstighfar: 'Forgiveness',
      quickDebt: 'Debt & Worry',
      quickKursi: 'Ayat al-Kursi',
      quickHealing: 'Healing',
      ruqyahBadge: 'Ruqyah Verses & Duas',
      searchEmpty: 'Search across 134 adhkar & duas plus Ruqyah verses and supplications.',
      noResults: 'No matching results found.',
      favTitle: 'Favorites',
      favEmpty: 'No saved favorites yet. Tap the heart on any dhikr to bookmark it.',
      settingsTitle: 'Settings',
      langLabel: 'Language / اللغة',
      themeLabel: 'Appearance',
      themeAuto: 'Auto',
      themeLight: 'Day',
      themeDark: 'Night',
      fontLabel: 'Arabic Font',
      fontNaskh: 'Classic Naskh',
      fontModern: 'Calm Modern',
      fontClear: 'Clear Serif',
      fontSizeLabel: 'Dhikr Font Size',
      fontPreview: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ',
      soundLabel: 'Subtle tap chime',
      vibrateLabel: 'Gentle haptic feedback',
      remindersTitle: 'Daily Reminders',
      morningReminder: 'Morning Adhkar reminder',
      eveningReminder: 'Evening Adhkar reminder',
      sleepReminder: 'Sleep Adhkar reminder',
      exportIcs: 'Export Calendar Reminders (.ics)',
      remindersNote: 'Reminders trigger inside the app or via browser notifications when permitted. For guaranteed offline phone alerts, export the .ics file to your calendar.',
      offlineTitle: 'Offline & No Account Required',
      offlineNote: 'All content, progress, favorites, and Tasbih counts stay privately on your device. Includes 134 adhkar & duas + 8 searchable Ruqyah entries.',
      shareTitle: 'Share Dhikr',
      copyText: 'Copy Text',
      shareText: 'Share Text',
      downloadImg: 'Save PNG Image',
      shareImg: 'Share Image',
      cardStyleLight: 'Ivory Card',
      cardStyleDark: 'Emerald Card',
      copiedToast: 'Copied to clipboard',
      favAdded: 'Added to favorites',
      favRemoved: 'Removed from favorites',
      resetConfirmTitle: 'Confirm Reset',
      resetTasbihConfirm: 'Reset all Tasbih counters, totals, and rounds?',
      resetCatConfirm: 'Reset progress for this chapter?',
      confirm: 'Reset',
      cancel: 'Cancel',
      icsExported: 'Calendar reminder file exported',
      openReminder: 'Open Adhkar',
      dismiss: 'Dismiss',
      notifBlocked: 'Time saved; allow browser notifications or export the calendar file.'
    }
  };

  // -------------------- Default State & Storage --------------------
  const DEFAULT_STATE = {
    lang: 'ar',
    theme: 'auto', // 'auto' | 'light' | 'dark'
    font: 'naskh', // 'naskh' | 'modern' | 'clear'
    fontSize: 24,
    sound: false,
    vibrate: true,
    favorites: [],
    progress: {}, // { [catId]: { index: 0, counts: { [id]: number }, completedDate: 'YYYY-MM-DD' } }
    streak: { count: 0, lastDate: null },
    tasbih: {
      phraseIdx: 0,
      target: 33, // 33 | 99 | 100 | 0 (unlimited)
      count: 0,
      total: 0,
      rounds: 0
    },
    reminders: {
      morning: { enabled: false, time: '06:30' },
      evening: { enabled: false, time: '17:00' },
      sleep: { enabled: false, time: '22:00' }
    },
    lastNotified: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
        tasbih: { ...DEFAULT_STATE.tasbih, ...(parsed.tasbih || {}) },
        reminders: {
          morning: { ...DEFAULT_STATE.reminders.morning, ...(parsed.reminders?.morning || {}) },
          evening: { ...DEFAULT_STATE.reminders.evening, ...(parsed.reminders?.evening || {}) },
          sleep: { ...DEFAULT_STATE.reminders.sleep, ...(parsed.reminders?.sleep || {}) }
        }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  let currentView = 'home'; // 'home' | 'reader' | 'tasbih' | 'search' | 'favorites' | 'settings'
  let activeCatId = null;
  let readerMode = 'card'; // 'card' | 'list' | 'done'
  let activeShareItem = null;
  let shareCardTheme = 'light';
  let pendingConfirmAction = null;
  let advanceTimer = null;
  let audioCtx = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / sandbox restrictions silently
    }
  }

  function t(key, ...args) {
    const val = (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key;
    return typeof val === 'function' ? val(...args) : val;
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function yesterdayStr() {
    const d = new Date(Date.now() - 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function effectiveStreak() {
    if (!state.streak.lastDate) return 0;
    const today = todayStr();
    const yest = yesterdayStr();
    if (state.streak.lastDate === today || state.streak.lastDate === yest) {
      return state.streak.count || 0;
    }
    return 0;
  }

  function recordStreakCompletion() {
    const today = todayStr();
    if (state.streak.lastDate === today) return;
    if (state.streak.lastDate === yesterdayStr()) {
      state.streak.count = (state.streak.count || 0) + 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    saveState();
  }

  // -------------------- Arabic Normalization (Search Without Tashkeel) --------------------
  function normalizeArabic(text) {
    if (!text) return '';
    return String(text)
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '') // Remove tashkeel & Quranic marks
      .replace(/\u0640/g, '') // Tatweel
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[﴿﴾«».,:;!؟،؛"()]/g, ' ')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  // -------------------- Theme, Language & Font Application --------------------
  function resolveTheme() {
    if (state.theme === 'light' || state.theme === 'dark') return state.theme;
    // Auto: respect host iframe class if present, otherwise system prefers-color-scheme
    if (document.documentElement.classList.contains('light')) return 'light';
    if (document.documentElement.classList.contains('dark')) return 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyPreferences() {
    const theme = resolveTheme();
    document.documentElement.setAttribute('data-hisn-theme', theme);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    document.body.classList.remove('font-naskh', 'font-modern', 'font-clear');
    document.body.classList.add(`font-${state.font}`);
    document.documentElement.style.setProperty('--hisn-font-size', `${state.fontSize}px`);

    // Update header texts
    const brandTitle = document.getElementById('brandTitle');
    const brandSub = document.getElementById('brandSub');
    if (brandTitle) brandTitle.textContent = t('appName');
    if (brandSub) brandSub.textContent = t('appSub');

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) langBtn.textContent = state.lang === 'ar' ? 'EN' : 'ع';

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;

    const footerEn = document.getElementById('footerDedicationEn');
    if (footerEn) footerEn.style.display = state.lang === 'en' ? 'block' : 'none';

    // Update nav labels
    document.querySelectorAll('[data-nav-label]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-nav-label'));
    });

    // Sync active nav buttons
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      const isAct = target === currentView || (currentView === 'reader' && target === 'home');
      btn.classList.toggle('active', isAct);
    });
  }

  // -------------------- Gentle Web Audio & Haptics --------------------
  function playChime(completed = false) {
    if (state.vibrate && navigator.vibrate) {
      navigator.vibrate(completed ? [18, 40, 26] : 12);
    }
    if (!state.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(completed ? 587.33 : 420, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(completed ? 0.065 : 0.032, audioCtx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (completed ? 0.28 : 0.09));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (completed ? 0.3 : 0.11));
    } catch {
      // Ignore audio errors
    }
  }

  // -------------------- Toast --------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  // -------------------- Helpers --------------------
  function getCategory(id) {
    return CATEGORIES.find((c) => c.id === id);
  }

  function getCategoryItems(catId) {
    return ITEMS.filter((item) => item.cat === catId);
  }

  function getItemById(id) {
    return ITEMS.find((i) => i.id === id) || RUQYAH.find((r) => r.id === id);
  }

  function getCatProgress(catId) {
    if (!state.progress[catId]) {
      state.progress[catId] = { index: 0, counts: {}, completedDate: null };
    }
    return state.progress[catId];
  }

  function getCatCompletedCount(catId) {
    const items = getCategoryItems(catId);
    const prog = getCatProgress(catId);
    return items.filter((item) => (prog.counts[item.id] || 0) >= item.count).length;
  }

  function getTimeAwareCatId() {
    const h = new Date().getHours();
    if (h >= 4 && h < 12) return 'morning';
    if (h >= 12 && h < 20) return 'evening';
    return 'sleep';
  }

  function getDhikrOfTheDay() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    return ITEMS[dayOfYear % ITEMS.length];
  }

  function isFav(id) {
    return state.favorites.includes(id);
  }

  function toggleFav(id) {
    const idx = state.favorites.indexOf(id);
    if (idx === -1) {
      state.favorites.push(id);
      showToast(t('favAdded'));
    } else {
      state.favorites.splice(idx, 1);
      showToast(t('favRemoved'));
    }
    saveState();
    renderCurrentView();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // -------------------- Navigation --------------------
  function switchView(view) {
    clearTimeout(advanceTimer);
    currentView = view;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add('active');
    applyPreferences();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openCategory(catId, startIndex = null) {
    activeCatId = catId;
    const prog = getCatProgress(catId);
    const items = getCategoryItems(catId);
    if (startIndex !== null) {
      prog.index = Math.max(0, Math.min(startIndex, items.length - 1));
      saveState();
    } else if (prog.index >= items.length) {
      prog.index = 0;
    }
    const done = getCatCompletedCount(catId);
    readerMode = (done === items.length && startIndex === null) ? 'done' : 'card';
    switchView('reader');
  }

  function renderCurrentView() {
    if (currentView === 'home') renderHome();
    else if (currentView === 'reader') renderReader();
    else if (currentView === 'tasbih') renderTasbih();
    else if (currentView === 'search') renderSearchResults();
    else if (currentView === 'favorites') renderFavorites();
    else if (currentView === 'settings') renderSettings();
  }

  // -------------------- Render: Home --------------------
  function renderHome() {
    const el = document.getElementById('view-home');
    const timeCatId = getTimeAwareCatId();
    const timeCat = getCategory(timeCatId);
    const timeItems = getCategoryItems(timeCatId);
    const timeDone = getCatCompletedCount(timeCatId);
    const timePct = timeItems.length ? Math.round((timeDone / timeItems.length) * 100) : 0;
    const timeLabelKey = timeCatId === 'morning' ? 'timeNowMorning' : timeCatId === 'evening' ? 'timeNowEvening' : 'timeNowSleep';
    const streak = effectiveStreak();
    const dotd = getDhikrOfTheDay();
    const dotdCat = getCategory(dotd.cat);

    const coreCats = CATEGORIES.filter((c) => c.group === 'core');
    const duaCats = CATEGORIES.filter((c) => c.group === 'dua');

    el.innerHTML = `
      <div class="entry-dedication">
        <p class="entry-dedication-ar">صدقة جارية عن والدي عمر يسلم المشجري</p>
        <p class="entry-dedication-sub">${state.lang === 'ar' ? 'رحمه الله وأسكنه فسيح جناته' : 'Ongoing charity (Sadaqah Jariyah) for my father Omar Yaslam Al-Mashjari'}</p>
      </div>

      <section class="hero-banner">
        <div class="hero-content">
          <div class="hero-top">
            <div>
              <p class="hero-label">${t(timeLabelKey)}</p>
              <h2 class="hero-title">${state.lang === 'ar' ? timeCat.titleAr : timeCat.titleEn}</h2>
              <p class="hero-sub">${state.lang === 'ar' ? timeCat.subtitleAr : timeCat.subtitleEn}</p>
            </div>
            <div class="streak-badge" title="${t('streakDays', streak)}">
              ${ICONS.flame}
              <span>${t('streakDays', streak)}</span>
            </div>
          </div>

          <div class="hero-progress-wrap">
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:rgba(247,244,237,0.88)">
              <span>${t('ofDone', timeDone, timeItems.length)}</span>
              <span>${timePct}%</span>
            </div>
            <div class="hero-progress-track">
              <div class="hero-progress-fill" style="width:${timePct}%"></div>
            </div>
          </div>

          <div class="hero-footer">
            <button class="hero-cta" data-open-cat="${timeCatId}">
              ${ICONS[timeCat.icon]}
              <span>${timeDone > 0 && timeDone < timeItems.length ? t('continueNow') : t('startNow')}</span>
            </button>
            <span style="font-size:0.74rem;color:rgba(247,244,237,0.72)">${t('totalBadge', ITEMS.length)}</span>
          </div>
        </div>
      </section>

      <section class="card dotd-card">
        <div class="dotd-head">
          <span class="dotd-label">${ICONS.star} ${t('dhikrOfDay')}</span>
          <div style="display:flex;align-items:center;gap:6px">
            <button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-fav-id="${dotd.id}" aria-label="Favorite">
              ${isFav(dotd.id) ? `<span style="color:var(--hisn-gold)">${ICONS.heartFilled}</span>` : ICONS.heart}
            </button>
            <button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-share-id="${dotd.id}" aria-label="Share">
              ${ICONS.share}
            </button>
          </div>
        </div>
        <p class="dotd-text">${escapeHtml(dotd.ar)}</p>
        ${state.lang === 'en' ? `<p class="dotd-en">${escapeHtml(dotd.en)}</p>` : ''}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span class="dotd-ref">${ICONS.book} ${escapeHtml(state.lang === 'ar' ? dotd.refAr : dotd.refEn)}</span>
          <button class="pill-btn soft" style="padding:5px 12px;font-size:0.74rem" data-open-cat="${dotd.cat}">
            ${state.lang === 'ar' ? dotdCat.titleAr : dotdCat.titleEn}
          </button>
        </div>
      </section>

      <div class="section-head">
        <h3 class="section-title">${t('dailyAdhkar')}</h3>
        <span class="section-meta">${t('dailyMeta')}</span>
      </div>
      <div class="core-grid">
        ${coreCats.map((cat) => {
          const items = getCategoryItems(cat.id);
          const done = getCatCompletedCount(cat.id);
          const pct = items.length ? Math.round((done / items.length) * 100) : 0;
          const isComplete = done === items.length && items.length > 0;
          return `
            <button class="cat-card" data-open-cat="${cat.id}">
              <div class="cat-top">
                <div class="cat-icon ${cat.id === 'sleep' ? 'gold' : ''}">${ICONS[cat.icon]}</div>
                <span class="cat-count-pill ${isComplete ? 'done' : ''}">${isComplete ? t('doneLabel') : `${done}/${items.length}`}</span>
              </div>
              <div>
                <h4 class="cat-name">${state.lang === 'ar' ? cat.titleAr : cat.titleEn}</h4>
                <p class="cat-sub">${t('itemsCount', items.length)}</p>
                <div class="cat-mini-bar"><span style="width:${pct}%"></span></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <h3 class="section-title">${t('duaChapters')}</h3>
        <span class="section-meta">${t('duaMeta')}</span>
      </div>
      <div class="dua-grid">
        ${duaCats.map((cat) => {
          const items = getCategoryItems(cat.id);
          const done = getCatCompletedCount(cat.id);
          const isComplete = done === items.length && items.length > 0;
          return `
            <button class="dua-row-card" data-open-cat="${cat.id}">
              <div class="cat-icon gold">${ICONS[cat.icon]}</div>
              <div class="dua-row-body">
                <h4 class="cat-name">${state.lang === 'ar' ? cat.titleAr : cat.titleEn}</h4>
                <p class="cat-sub">${state.lang === 'ar' ? cat.subtitleAr : cat.subtitleEn}</p>
              </div>
              <span class="cat-count-pill ${isComplete ? 'done' : ''}">${t('itemsCount', items.length)}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    bindCommonActions(el);
  }

  // -------------------- Render: Reader --------------------
  function renderReader() {
    const el = document.getElementById('view-reader');
    const cat = getCategory(activeCatId);
    if (!cat) { switchView('home'); return; }
    const items = getCategoryItems(activeCatId);
    const prog = getCatProgress(activeCatId);
    const doneTotal = getCatCompletedCount(activeCatId);
    const overallPct = items.length ? Math.round((doneTotal / items.length) * 100) : 0;

    if (readerMode === 'done') {
      el.innerHTML = `
        <div class="reader-topbar">
          <button class="icon-btn" id="readerBackBtn" aria-label="Back">${state.lang === 'ar' ? ICONS.back : ICONS.next}</button>
          <div class="reader-title-wrap">
            <h2 class="reader-title">${state.lang === 'ar' ? cat.titleAr : cat.titleEn}</h2>
            <span class="reader-progress-text">${t('ofDone', doneTotal, items.length)}</span>
          </div>
          <button class="icon-btn" id="readerListToggle" aria-label="List">${ICONS.list}</button>
        </div>
        <div class="card completion-card">
          <div class="completion-crest">${ICONS.check}</div>
          <h3 style="margin:0 0 8px;font-size:1.35rem">${t('catCompleteTitle')}</h3>
          <p class="muted-note" style="font-size:0.9rem;margin-bottom:20px">${t('catCompleteSub', state.lang === 'ar' ? cat.titleAr : cat.titleEn)}</p>
          <div class="streak-badge" style="background:var(--hisn-gold-soft);color:var(--hisn-gold);border-color:transparent;margin-bottom:22px">
            ${ICONS.flame}
            <span>${t('streakDays', effectiveStreak())}</span>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
            <button class="pill-btn primary" id="restartCatBtn">${ICONS.reset} ${t('restartCat')}</button>
            <button class="pill-btn" id="backHomeDoneBtn">${t('backHome')}</button>
          </div>
        </div>
      `;
      document.getElementById('readerBackBtn').onclick = () => switchView('home');
      document.getElementById('readerListToggle').onclick = () => { readerMode = 'list'; renderReader(); };
      document.getElementById('backHomeDoneBtn').onclick = () => switchView('home');
      document.getElementById('restartCatBtn').onclick = () => resetCategory(activeCatId);
      return;
    }

    if (readerMode === 'list') {
      el.innerHTML = `
        <div class="reader-topbar">
          <button class="icon-btn" id="readerBackBtn" aria-label="Back">${state.lang === 'ar' ? ICONS.back : ICONS.next}</button>
          <div class="reader-title-wrap">
            <h2 class="reader-title">${state.lang === 'ar' ? cat.titleAr : cat.titleEn}</h2>
            <span class="reader-progress-text">${t('ofDone', doneTotal, items.length)}</span>
          </div>
          <button class="icon-btn" id="readerResetBtn" aria-label="Reset">${ICONS.reset}</button>
        </div>
        <div class="reader-progress-bar"><span style="width:${overallPct}%"></span></div>
        <div class="overview-list">
          ${items.map((item, idx) => {
            const c = prog.counts[item.id] || 0;
            const ok = c >= item.count;
            return `
              <button class="overview-item ${ok ? 'done' : ''}" data-jump-idx="${idx}">
                <span class="cat-count-pill ${ok ? 'done' : ''}" style="min-width:44px;text-align:center">${ok ? ICONS.check : `${c}/${item.count}`}</span>
                <span class="overview-snippet">${escapeHtml(item.ar)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
      document.getElementById('readerBackBtn').onclick = () => { readerMode = 'card'; renderReader(); };
      document.getElementById('readerResetBtn').onclick = () => askConfirm(t('resetCatConfirm'), () => resetCategory(activeCatId));
      el.querySelectorAll('[data-jump-idx]').forEach((btn) => {
        btn.onclick = () => {
          prog.index = parseInt(btn.getAttribute('data-jump-idx'), 10);
          saveState();
          readerMode = 'card';
          renderReader();
        };
      });
      return;
    }

    const idx = Math.max(0, Math.min(prog.index, items.length - 1));
    prog.index = idx;
    const item = items[idx];
    const current = prog.counts[item.id] || 0;
    const target = item.count;
    const isDone = current >= target;
    const R = 52;
    const C = 2 * Math.PI * R;
    const ratio = target > 0 ? Math.min(current / target, 1) : 0;
    const offset = C * (1 - ratio);

    el.innerHTML = `
      <div class="reader-topbar">
        <button class="icon-btn" id="readerBackBtn" aria-label="Back">${state.lang === 'ar' ? ICONS.back : ICONS.next}</button>
        <div class="reader-title-wrap">
          <h2 class="reader-title">${state.lang === 'ar' ? cat.titleAr : cat.titleEn}</h2>
          <span class="reader-progress-text">${t('ofDone', doneTotal, items.length)}</span>
        </div>
        <div style="display:flex;gap:6px">
          <button class="icon-btn" id="readerListToggle" title="${t('overview')}">${ICONS.list}</button>
          <button class="icon-btn" id="readerResetBtn" title="${t('resetCat')}">${ICONS.reset}</button>
        </div>
      </div>

      <div class="reader-progress-bar"><span style="width:${overallPct}%"></span></div>

      <article class="card dhikr-stage" id="dhikrStage">
        <div class="dhikr-stage-head">
          <span class="dhikr-index-pill">${idx + 1} / ${items.length}</span>
          <div class="dhikr-tools">
            <button class="icon-btn" style="width:34px;height:34px;border-radius:10px" data-fav-id="${item.id}" aria-label="Favorite">
              ${isFav(item.id) ? `<span style="color:var(--hisn-gold)">${ICONS.heartFilled}</span>` : ICONS.heart}
            </button>
            <button class="icon-btn" style="width:34px;height:34px;border-radius:10px" data-share-id="${item.id}" aria-label="Share">
              ${ICONS.share}
            </button>
          </div>
        </div>

        <p class="dhikr-ar">${escapeHtml(item.ar)}</p>
        ${state.lang === 'en' ? `<p class="dhikr-en">${escapeHtml(item.en)}</p>` : ''}
        ${(state.lang === 'ar' ? item.noteAr : item.noteEn) ? `<div class="dhikr-note">${escapeHtml(state.lang === 'ar' ? item.noteAr : item.noteEn)}</div>` : ''}

        <div class="dhikr-ref">
          ${ICONS.book}
          <span>${escapeHtml(state.lang === 'ar' ? item.refAr : item.refEn)}</span>
        </div>

        <div class="counter-zone">
          <button class="counter-ring-btn ${isDone ? 'completed' : ''}" id="mainCounterBtn" aria-label="${t('tapToCount')}">
            <svg class="counter-ring-svg" viewBox="0 0 118 118">
              <circle class="counter-ring-bg" cx="59" cy="59" r="${R}"/>
              <circle class="counter-ring-fg" cx="59" cy="59" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${offset}"/>
            </svg>
            <div class="counter-ring-label">
              <span class="counter-num">${isDone ? ICONS.check : current}</span>
              <span class="counter-of">${isDone ? t('completed') : `${current} / ${target}`}</span>
            </div>
          </button>
          <span style="font-size:0.75rem;color:var(--hisn-ink-muted)">${isDone ? t('completed') : t('tapToCount')}</span>
        </div>
      </article>

      <div class="reader-nav-row">
        <button class="pill-btn" id="prevDhikrBtn" ${idx === 0 ? 'disabled style="opacity:.45;cursor:not-allowed"' : ''}>
          ${state.lang === 'ar' ? ICONS.prev : ICONS.next}
          <span>${t('prev')}</span>
        </button>
        <button class="pill-btn" id="nextDhikrBtn" ${idx === items.length - 1 ? 'disabled style="opacity:.45;cursor:not-allowed"' : ''}>
          <span>${t('next')}</span>
          ${state.lang === 'ar' ? ICONS.next : ICONS.prev}
        </button>
      </div>
    `;

    bindCommonActions(el);
    document.getElementById('readerBackBtn').onclick = () => switchView('home');
    document.getElementById('readerListToggle').onclick = () => { readerMode = 'list'; renderReader(); };
    document.getElementById('readerResetBtn').onclick = () => askConfirm(t('resetCatConfirm'), () => resetCategory(activeCatId));

    const prevBtn = document.getElementById('prevDhikrBtn');
    const nextBtn = document.getElementById('nextDhikrBtn');
    if (prevBtn && idx > 0) prevBtn.onclick = () => { clearTimeout(advanceTimer); prog.index = idx - 1; saveState(); renderReader(); };
    if (nextBtn && idx < items.length - 1) nextBtn.onclick = () => { clearTimeout(advanceTimer); prog.index = idx + 1; saveState(); renderReader(); };

    const counterBtn = document.getElementById('mainCounterBtn');
    counterBtn.onclick = () => handleDhikrTap(cat.id, item, idx, items.length);
  }

  function handleDhikrTap(catId, item, idx, totalItems) {
    const prog = getCatProgress(catId);
    const prev = prog.counts[item.id] || 0;
    if (prev >= item.count) {
      // Allow moving forward smoothly if already completed
      if (idx < totalItems - 1) {
        prog.index = idx + 1;
        saveState();
        renderReader();
      }
      return;
    }

    const next = prev + 1;
    prog.counts[item.id] = next;
    saveState();

    const completedNow = next >= item.count;
    playChime(completedNow);

    const stage = document.getElementById('dhikrStage');
    const btn = document.getElementById('mainCounterBtn');
    if (btn) {
      btn.classList.remove('pulse-pop');
      void btn.offsetWidth;
      btn.classList.add('pulse-pop');
    }

    renderReader();

    if (completedNow) {
      const refreshedStage = document.getElementById('dhikrStage');
      if (refreshedStage) refreshedStage.classList.add('just-completed');

      clearTimeout(advanceTimer);
      advanceTimer = setTimeout(() => {
        if (idx < totalItems - 1) {
          prog.index = idx + 1;
          saveState();
          renderReader();
        } else {
          const allDone = getCatCompletedCount(catId) === totalItems;
          if (allDone) {
            prog.completedDate = todayStr();
            recordStreakCompletion();
            readerMode = 'done';
            saveState();
            renderReader();
          }
        }
      }, 420);
    }
  }

  function resetCategory(catId) {
    state.progress[catId] = { index: 0, counts: {}, completedDate: null };
    saveState();
    readerMode = 'card';
    renderReader();
  }

  // -------------------- Render: Digital Tasbih --------------------
  function renderTasbih() {
    const el = document.getElementById('view-tasbih');
    const ts = state.tasbih;
    const phrase = TASBIH_PHRASES[ts.phraseIdx] || TASBIH_PHRASES[0];
    const R = 114;
    const C = 2 * Math.PI * R;
    const ratio = ts.target > 0 ? Math.min(ts.count / ts.target, 1) : ((ts.count % 100) / 100);
    const offset = C * (1 - ratio);

    el.innerHTML = `
      <div class="tasbih-wrap">
        <div class="phrase-chips">
          ${TASBIH_PHRASES.map((p, i) => `
            <button class="chip ${i === ts.phraseIdx ? 'active' : ''}" data-phrase-idx="${i}">
              ${state.lang === 'ar' ? p.ar.split(' ').slice(0, 2).join(' ') : p.en.split(' ').slice(0, 2).join(' ')}
            </button>
          `).join('')}
        </div>

        <div class="tasbih-phrase-display">
          <p class="tasbih-phrase-ar">${escapeHtml(phrase.ar)}</p>
          ${state.lang === 'en' ? `<p class="tasbih-phrase-en">${escapeHtml(phrase.en)} — ${escapeHtml(phrase.meaningEn)}</p>` : ''}
        </div>

        <button class="tasbih-orb-btn" id="tasbihTapBtn" aria-label="${t('tapToCount')}">
          <svg class="tasbih-orb-svg" viewBox="0 0 260 260">
            <circle class="tasbih-orb-track" cx="130" cy="130" r="${R}"/>
            <circle class="tasbih-orb-progress" cx="130" cy="130" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${offset}"/>
          </svg>
          <div class="tasbih-orb-content">
            <span class="tasbih-count-big" id="tasbihNum">${ts.count}</span>
            <span class="tasbih-target-sub">${ts.target > 0 ? `/ ${ts.target}` : t('unlimited')}</span>
            <span class="tasbih-tap-hint">${t('tapToCount')}</span>
          </div>
        </button>

        <div class="segmented" role="group" aria-label="${t('tasbihTarget')}">
          ${[33, 99, 100, 0].map((val) => `
            <button class="${ts.target === val ? 'active' : ''}" data-tasbih-target="${val}">
              ${val === 0 ? t('unlimited') : val}
            </button>
          `).join('')}
        </div>

        <div class="tasbih-stats">
          <div class="stat-box">
            <div class="stat-val">${ts.count}</div>
            <div class="stat-lbl">${t('currentCount')}</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${ts.rounds}</div>
            <div class="stat-lbl">${t('roundsCount')}</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${ts.total}</div>
            <div class="stat-lbl">${t('totalCount')}</div>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
          <button class="pill-btn" id="tasbihUndoBtn">${t('undo')}</button>
          <button class="pill-btn" id="tasbihResetRoundBtn">${ICONS.reset} ${t('resetRound')}</button>
          <button class="pill-btn" id="tasbihResetAllBtn" style="color:var(--hisn-danger)">${t('resetAll')}</button>
        </div>
      </div>
    `;

    document.getElementById('tasbihTapBtn').onclick = () => {
      ts.count += 1;
      ts.total += 1;
      let hitTarget = false;
      if (ts.target > 0 && ts.count >= ts.target) {
        ts.rounds += 1;
        ts.count = 0;
        hitTarget = true;
      }
      saveState();
      playChime(hitTarget);
      renderTasbih();
      const orb = document.getElementById('tasbihTapBtn');
      if (orb) {
        orb.classList.remove('pulse-pop');
        void orb.offsetWidth;
        orb.classList.add('pulse-pop');
      }
    };

    el.querySelectorAll('[data-phrase-idx]').forEach((b) => {
      b.onclick = () => {
        ts.phraseIdx = parseInt(b.getAttribute('data-phrase-idx'), 10);
        saveState();
        renderTasbih();
      };
    });

    el.querySelectorAll('[data-tasbih-target]').forEach((b) => {
      b.onclick = () => {
        ts.target = parseInt(b.getAttribute('data-tasbih-target'), 10);
        if (ts.target > 0 && ts.count >= ts.target) ts.count = 0;
        saveState();
        renderTasbih();
      };
    });

    document.getElementById('tasbihUndoBtn').onclick = () => {
      if (ts.count > 0) {
        ts.count -= 1;
        ts.total = Math.max(0, ts.total - 1);
        saveState();
        renderTasbih();
      }
    };

    document.getElementById('tasbihResetRoundBtn').onclick = () => {
      ts.count = 0;
      saveState();
      renderTasbih();
    };

    document.getElementById('tasbihResetAllBtn').onclick = () => {
      askConfirm(t('resetTasbihConfirm'), () => {
        ts.count = 0;
        ts.total = 0;
        ts.rounds = 0;
        saveState();
        renderTasbih();
      });
    };
  }

  // -------------------- Render: Search (Without Tashkeel + Ruqyah) --------------------
  let lastSearchQuery = '';
  function renderSearchViewShell() {
    const el = document.getElementById('view-search');
    el.innerHTML = `
      <div class="search-box">
        <span class="search-icon-pos">${ICONS.search}</span>
        <input id="searchInput" class="search-input" type="text" inputmode="search" value="${escapeHtml(lastSearchQuery)}" placeholder="${t('searchPlaceholder')}" autocomplete="off" />
        <button id="searchClearBtn" class="search-clear-btn" style="${lastSearchQuery ? '' : 'display:none'}" aria-label="Clear">${ICONS.close}</button>
      </div>
      <div class="phrase-chips" style="justify-content:flex-start;margin-bottom:14px">
        <button class="chip" data-quick-search="رقية">${t('quickRuqyah')}</button>
        <button class="chip" data-quick-search="استغفار">${t('quickIstighfar')}</button>
        <button class="chip" data-quick-search="دين">${t('quickDebt')}</button>
        <button class="chip" data-quick-search="آية الكرسي">${t('quickKursi')}</button>
        <button class="chip" data-quick-search="شفاء">${t('quickHealing')}</button>
      </div>
      <div id="searchResultsBox"></div>
    `;

    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClearBtn');
    input.addEventListener('input', () => {
      lastSearchQuery = input.value;
      clearBtn.style.display = lastSearchQuery ? '' : 'none';
      renderSearchResults();
    });
    clearBtn.onclick = () => {
      lastSearchQuery = '';
      input.value = '';
      clearBtn.style.display = 'none';
      input.focus();
      renderSearchResults();
    };
    el.querySelectorAll('[data-quick-search]').forEach((chip) => {
      chip.onclick = () => {
        lastSearchQuery = chip.getAttribute('data-quick-search');
        input.value = lastSearchQuery;
        clearBtn.style.display = '';
        renderSearchResults();
      };
    });
    renderSearchResults();
  }

  function renderSearchResults() {
    const box = document.getElementById('searchResultsBox');
    if (!box) { renderSearchViewShell(); return; }
    const q = normalizeArabic(lastSearchQuery);
    if (!q) {
      box.innerHTML = `<div class="empty-state">${ICONS.search}<p>${t('searchEmpty')}</p></div>`;
      return;
    }

    const allSearchable = [...RUQYAH, ...ITEMS];
    const matches = allSearchable.filter((item) => {
      const cat = getCategory(item.cat);
      const hay = normalizeArabic([
        item.ar, item.en, item.refAr, item.refEn, item.noteAr, item.noteEn,
        item.titleAr || '', item.titleEn || '', item.tags || '',
        cat ? cat.titleAr : '', cat ? cat.titleEn : ''
      ].join(' '));
      return hay.includes(q);
    });

    if (matches.length === 0) {
      box.innerHTML = `<div class="empty-state"><p>${t('noResults')}</p></div>`;
      return;
    }

    box.innerHTML = matches.map((item) => {
      const cat = getCategory(item.cat);
      const badgeLabel = item.isRuqyah
        ? t('ruqyahBadge')
        : (state.lang === 'ar' ? cat.titleAr : cat.titleEn);
      return `
        <article class="card result-card">
          <div class="result-meta-row">
            <span class="badge ${item.isRuqyah ? 'gold' : ''}">${escapeHtml(badgeLabel)}${item.titleAr ? ` · ${escapeHtml(state.lang === 'ar' ? item.titleAr : item.titleEn)}` : ''}</span>
            <div style="display:flex;gap:5px">
              <button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-fav-id="${item.id}">${isFav(item.id) ? `<span style="color:var(--hisn-gold)">${ICONS.heartFilled}</span>` : ICONS.heart}</button>
              <button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-share-id="${item.id}">${ICONS.share}</button>
            </div>
          </div>
          <p class="result-ar">${escapeHtml(item.ar)}</p>
          ${state.lang === 'en' ? `<p class="result-en">${escapeHtml(item.en)}</p>` : ''}
          <div class="result-foot">
            <span class="dotd-ref">${ICONS.book} ${escapeHtml(state.lang === 'ar' ? item.refAr : item.refEn)}</span>
            ${!item.isRuqyah ? `<button class="pill-btn soft" style="padding:4px 11px;font-size:0.74rem" data-open-item="${item.cat}:${item.id}">${t('startNow')}</button>` : ''}
          </div>
        </article>
      `;
    }).join('');

    bindCommonActions(box);
  }

  // -------------------- Render: Favorites --------------------
  function renderFavorites() {
    const el = document.getElementById('view-favorites');
    const favItems = state.favorites.map(getItemById).filter(Boolean);
    if (favItems.length === 0) {
      el.innerHTML = `
        <div class="section-head"><h2 class="section-title">${t('favTitle')}</h2></div>
        <div class="card empty-state">${ICONS.heart}<p>${t('favEmpty')}</p></div>
      `;
      return;
    }

    el.innerHTML = `
      <div class="section-head">
        <h2 class="section-title">${t('favTitle')}</h2>
        <span class="section-meta">${t('itemsCount', favItems.length)}</span>
      </div>
      ${favItems.map((item) => {
        const cat = getCategory(item.cat);
        const badgeLabel = item.isRuqyah ? t('ruqyahBadge') : (state.lang === 'ar' ? cat.titleAr : cat.titleEn);
        return `
          <article class="card result-card">
            <div class="result-meta-row">
              <span class="badge ${item.isRuqyah ? 'gold' : ''}">${escapeHtml(badgeLabel)}</span>
              <div style="display:flex;gap:5px">
                <button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-fav-id="${item.id}"><span style="color:var(--hisn-gold)">${ICONS.heartFilled}</span></button>
                <button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-share-id="${item.id}">${ICONS.share}</button>
              </div>
            </div>
            <p class="result-ar">${escapeHtml(item.ar)}</p>
            ${state.lang === 'en' ? `<p class="result-en">${escapeHtml(item.en)}</p>` : ''}
            <div class="result-foot">
              <span class="dotd-ref">${ICONS.book} ${escapeHtml(state.lang === 'ar' ? item.refAr : item.refEn)}</span>
              ${!item.isRuqyah ? `<button class="pill-btn soft" style="padding:4px 11px;font-size:0.74rem" data-open-item="${item.cat}:${item.id}">${t('startNow')}</button>` : ''}
            </div>
          </article>
        `;
      }).join('')}
    `;
    bindCommonActions(el);
  }

  // -------------------- Render: Settings --------------------
  function renderSettings() {
    const el = document.getElementById('view-settings');
    el.innerHTML = `
      <div class="section-head"><h2 class="section-title">${t('settingsTitle')}</h2></div>

      <section class="card settings-group">
        <div class="setting-row">
          <span style="font-weight:600;font-size:0.9rem">${t('langLabel')}</span>
          <div class="segmented">
            <button data-set-lang="ar" class="${state.lang === 'ar' ? 'active' : ''}">العربية</button>
            <button data-set-lang="en" class="${state.lang === 'en' ? 'active' : ''}">English</button>
          </div>
        </div>
        <div class="setting-row">
          <span style="font-weight:600;font-size:0.9rem">${t('themeLabel')}</span>
          <div class="segmented">
            <button data-set-theme="auto" class="${state.theme === 'auto' ? 'active' : ''}">${t('themeAuto')}</button>
            <button data-set-theme="light" class="${state.theme === 'light' ? 'active' : ''}">${t('themeLight')}</button>
            <button data-set-theme="dark" class="${state.theme === 'dark' ? 'active' : ''}">${t('themeDark')}</button>
          </div>
        </div>
      </section>

      <section class="card settings-group">
        <h3 class="settings-title">${t('fontLabel')}</h3>
        <div class="font-option-grid">
          <button class="font-opt ${state.font === 'naskh' ? 'active' : ''}" data-set-font="naskh">
            <span class="font-sample" style="font-family:var(--hisn-font-naskh)">ذِكْرُ اللَّهِ</span>
            <span class="font-label">${t('fontNaskh')}</span>
          </button>
          <button class="font-opt ${state.font === 'modern' ? 'active' : ''}" data-set-font="modern">
            <span class="font-sample" style="font-family:var(--hisn-font-modern)">ذِكْرُ اللَّهِ</span>
            <span class="font-label">${t('fontModern')}</span>
          </button>
          <button class="font-opt ${state.font === 'clear' ? 'active' : ''}" data-set-font="clear">
            <span class="font-sample" style="font-family:var(--hisn-font-clear)">ذِكْرُ اللَّهِ</span>
            <span class="font-label">${t('fontClear')}</span>
          </button>
        </div>
        <div class="setting-row" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--hisn-border)">
          <span style="font-weight:600;font-size:0.88rem">${t('fontSizeLabel')}</span>
          <span id="fontSizeReadout" style="font-size:0.82rem;color:var(--hisn-primary);font-weight:700">${state.fontSize}px</span>
        </div>
        <input id="fontSizeSlider" class="range-slider" type="range" min="18" max="38" step="1" value="${state.fontSize}" />
        <div class="preview-dhikr-box" id="fontPreviewBox">${t('fontPreview')}</div>
      </section>

      <section class="card settings-group">
        <div class="setting-row">
          <span style="font-weight:600;font-size:0.9rem">${t('soundLabel')}</span>
          <label class="switch"><input id="soundToggle" type="checkbox" ${state.sound ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
        <div class="setting-row">
          <span style="font-weight:600;font-size:0.9rem">${t('vibrateLabel')}</span>
          <label class="switch"><input id="vibrateToggle" type="checkbox" ${state.vibrate ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
      </section>

      <section class="card settings-group">
        <h3 class="settings-title">${ICONS.adhan} ${t('remindersTitle')}</h3>
        ${['morning', 'evening', 'sleep'].map((key) => {
          const r = state.reminders[key];
          const labelKey = key === 'morning' ? 'morningReminder' : key === 'evening' ? 'eveningReminder' : 'sleepReminder';
          return `
            <div class="setting-row">
              <span style="font-size:0.88rem;font-weight:600">${t(labelKey)}</span>
              <div style="display:flex;align-items:center;gap:10px">
                <input class="time-input" type="time" data-rem-time="${key}" value="${r.time}" />
                <label class="switch"><input type="checkbox" data-rem-toggle="${key}" ${r.enabled ? 'checked' : ''} /><span class="switch-slider"></span></label>
              </div>
            </div>
          `;
        }).join('')}
        <div style="margin-top:14px">
          <button class="pill-btn soft" id="exportIcsBtn">${ICONS.download} ${t('exportIcs')}</button>
        </div>
        <p class="muted-note">${t('remindersNote')}</p>
      </section>

      <section class="card settings-group">
        <h3 class="settings-title">${ICONS.shield} ${t('offlineTitle')}</h3>
        <p class="muted-note" style="font-size:0.82rem;margin:0">${t('offlineNote')}</p>
      </section>
    `;

    el.querySelectorAll('[data-set-lang]').forEach((b) => {
      b.onclick = () => { state.lang = b.getAttribute('data-set-lang'); saveState(); applyPreferences(); renderSettings(); };
    });
    el.querySelectorAll('[data-set-theme]').forEach((b) => {
      b.onclick = () => { state.theme = b.getAttribute('data-set-theme'); saveState(); applyPreferences(); renderSettings(); };
    });
    el.querySelectorAll('[data-set-font]').forEach((b) => {
      b.onclick = () => { state.font = b.getAttribute('data-set-font'); saveState(); applyPreferences(); renderSettings(); };
    });

    const slider = document.getElementById('fontSizeSlider');
    slider.oninput = () => {
      state.fontSize = parseInt(slider.value, 10);
      document.getElementById('fontSizeReadout').textContent = `${state.fontSize}px`;
      document.documentElement.style.setProperty('--hisn-font-size', `${state.fontSize}px`);
      saveState();
    };

    document.getElementById('soundToggle').onchange = (e) => { state.sound = e.target.checked; saveState(); if (state.sound) playChime(false); };
    document.getElementById('vibrateToggle').onchange = (e) => { state.vibrate = e.target.checked; saveState(); };

    el.querySelectorAll('[data-rem-time]').forEach((inp) => {
      inp.onchange = () => {
        const key = inp.getAttribute('data-rem-time');
        state.reminders[key].time = inp.value;
        saveState();
      };
    });

    el.querySelectorAll('[data-rem-toggle]').forEach((chk) => {
      chk.onchange = () => {
        const key = chk.getAttribute('data-rem-toggle');
        state.reminders[key].enabled = chk.checked;
        saveState();
        if (chk.checked && 'Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().then((perm) => {
            if (perm !== 'granted') showToast(t('notifBlocked'));
          }).catch(() => {});
        }
      };
    });

    document.getElementById('exportIcsBtn').onclick = exportRemindersICS;
  }

  // -------------------- Share Text & PNG Card Generator --------------------
  function openShareModal(itemId) {
    const item = getItemById(itemId);
    if (!item) return;
    activeShareItem = item;
    shareCardTheme = resolveTheme() === 'dark' ? 'dark' : 'light';
    const modal = document.getElementById('shareModal');
    modal.classList.add('open');
    renderShareModalContent();
  }

  function closeShareModal() {
    document.getElementById('shareModal').classList.remove('open');
    activeShareItem = null;
  }

  function renderShareModalContent() {
    const item = activeShareItem;
    if (!item) return;
    const body = document.getElementById('shareModalBody');
    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
        <h3 style="margin:0;font-size:1rem">${t('shareTitle')}</h3>
        <button class="icon-btn" id="closeShareBtn" style="width:32px;height:32px">${ICONS.close}</button>
      </div>
      <div class="segmented" style="margin-bottom:8px">
        <button id="cardLightBtn" class="${shareCardTheme === 'light' ? 'active' : ''}">${t('cardStyleLight')}</button>
        <button id="cardDarkBtn" class="${shareCardTheme === 'dark' ? 'active' : ''}">${t('cardStyleDark')}</button>
      </div>
      <canvas id="shareCanvas" width="1080" height="1080" class="share-canvas-preview"></canvas>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button class="pill-btn primary" id="downloadImgBtn">${ICONS.download} ${t('downloadImg')}</button>
        <button class="pill-btn" id="copyTextBtn">${ICONS.copy} ${t('copyText')}</button>
        <button class="pill-btn" id="shareTextBtn">${ICONS.share} ${t('shareText')}</button>
        <button class="pill-btn" id="shareImgBtn">${ICONS.share} ${t('shareImg')}</button>
      </div>
    `;

    document.getElementById('closeShareBtn').onclick = closeShareModal;
    document.getElementById('cardLightBtn').onclick = () => { shareCardTheme = 'light'; renderShareModalContent(); };
    document.getElementById('cardDarkBtn').onclick = () => { shareCardTheme = 'dark'; renderShareModalContent(); };

    drawShareCard(document.getElementById('shareCanvas'), item, shareCardTheme);

    const formattedText = `${item.ar}\n\n${item.refAr}\n— تطبيق الحصن (حصن المسلم)`;

    document.getElementById('copyTextBtn').onclick = async () => {
      try {
        await navigator.clipboard.writeText(formattedText);
        showToast(t('copiedToast'));
      } catch {
        const ta = document.createElement('textarea');
        ta.value = formattedText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(t('copiedToast'));
      }
    };

    document.getElementById('shareTextBtn').onclick = async () => {
      if (navigator.share) {
        try { await navigator.share({ title: t('appName'), text: formattedText }); return; } catch {}
      }
      document.getElementById('copyTextBtn').click();
    };

    document.getElementById('downloadImgBtn').onclick = () => {
      const canvas = document.getElementById('shareCanvas');
      const a = document.createElement('a');
      a.download = `al-hisn-${item.id}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    };

    document.getElementById('shareImgBtn').onclick = () => {
      const canvas = document.getElementById('shareCanvas');
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `al-hisn-${item.id}.png`, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], title: t('appName') }); return; } catch {}
        }
        document.getElementById('downloadImgBtn').click();
      }, 'image/png');
    };
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawShareCard(canvas, item, theme) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const isDark = theme === 'dark';

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    if (isDark) {
      bgGrad.addColorStop(0, '#163D32');
      bgGrad.addColorStop(1, '#0C211C');
    } else {
      bgGrad.addColorStop(0, '#FAF6EE');
      bgGrad.addColorStop(1, '#EFE8DA');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Ornamental frame
    const gold = isDark ? '#D7B779' : '#A98344';
    const primary = isDark ? '#F3EEE4' : '#1D2522';
    const muted = isDark ? 'rgba(243,238,228,0.68)' : '#5C6660';

    ctx.strokeStyle = isDark ? 'rgba(215,183,121,0.38)' : 'rgba(169,131,68,0.42)';
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(64, 64, W - 128, H - 128);

    // Top geometric star ornament
    ctx.save();
    ctx.translate(W / 2, 132);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? 22 : 9;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Dynamic Arabic font sizing to fit cleanly
    const maxWidth = W - 200;
    let fontSize = item.ar.length > 260 ? 34 : item.ar.length > 140 ? 40 : 48;
    let lines = [];
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    while (fontSize >= 24) {
      ctx.font = `600 ${fontSize}px Amiri, "Traditional Arabic", "Noto Naskh Arabic", Georgia, serif`;
      lines = wrapCanvasText(ctx, item.ar, maxWidth);
      if (lines.length * (fontSize * 1.95) <= 610) break;
      fontSize -= 2;
    }

    const lineHeight = fontSize * 1.95;
    const totalHeight = lines.length * lineHeight;
    let y = H / 2 - totalHeight / 2 + lineHeight / 2 - 12;

    ctx.fillStyle = primary;
    for (const ln of lines) {
      ctx.fillText(ln, W / 2, y);
      y += lineHeight;
    }

    // Divider line
    ctx.strokeStyle = isDark ? 'rgba(215,183,121,0.4)' : 'rgba(169,131,68,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 90, H - 196);
    ctx.lineTo(W / 2 + 90, H - 196);
    ctx.stroke();

    // Hadith reference
    ctx.fillStyle = muted;
    ctx.font = '500 26px Tajawal, "Noto Sans Arabic", Arial, sans-serif';
    ctx.fillText(item.refAr, W / 2, H - 154);

    // Brand footer
    ctx.fillStyle = gold;
    ctx.font = '700 24px Tajawal, "Noto Sans Arabic", Arial, sans-serif';
    ctx.fillText('الحِصْن · حصن المسلم', W / 2, H - 108);
  }

  // -------------------- Confirm Modal --------------------
  function askConfirm(message, onConfirm) {
    pendingConfirmAction = onConfirm;
    document.getElementById('confirmModalTitle').textContent = t('resetConfirmTitle');
    document.getElementById('confirmModalMsg').textContent = message;
    document.getElementById('confirmOkBtn').textContent = t('confirm');
    document.getElementById('confirmCancelBtn').textContent = t('cancel');
    document.getElementById('confirmModal').classList.add('open');
  }

  function closeConfirm() {
    document.getElementById('confirmModal').classList.remove('open');
    pendingConfirmAction = null;
  }

  // -------------------- Offline Reminders + .ICS Export --------------------
  function checkReminders() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const currentHM = `${hh}:${mm}`;
    const stamp = `${todayStr()}_${currentHM}`;

    ['morning', 'evening', 'sleep'].forEach((key) => {
      const r = state.reminders[key];
      if (!r || !r.enabled || r.time !== currentHM) return;
      if (state.lastNotified[key] === stamp) return;

      state.lastNotified[key] = stamp;
      saveState();

      const cat = getCategory(key);
      const title = state.lang === 'ar' ? `حان وقت ${cat.titleAr}` : `Time for ${cat.titleEn}`;
      const body = state.lang === 'ar' ? 'خذ دقائق هادئة لذكر الله.' : 'Take a calm moment for remembrance.';

      showReminderBanner(title, key);
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification(title, { body }); } catch {}
      }
    });
  }

  function showReminderBanner(title, catId) {
    const banner = document.getElementById('reminderBanner');
    if (!banner) return;
    banner.innerHTML = `
      <span>${ICONS.adhan} <strong>${escapeHtml(title)}</strong></span>
      <div style="display:flex;gap:6px">
        <button class="pill-btn primary" style="padding:5px 12px;font-size:0.75rem" id="remOpenBtn">${t('openReminder')}</button>
        <button class="pill-btn" style="padding:5px 10px;font-size:0.75rem" id="remDismissBtn">${t('dismiss')}</button>
      </div>
    `;
    banner.classList.add('show');
    document.getElementById('remOpenBtn').onclick = () => { banner.classList.remove('show'); openCategory(catId); };
    document.getElementById('remDismissBtn').onclick = () => banner.classList.remove('show');
  }

  function exportRemindersICS() {
    const events = [];
    const dtStamp = todayStr().replace(/-/g, '') + 'T000000Z';
    const dBase = todayStr().replace(/-/g, '');

    ['morning', 'evening', 'sleep'].forEach((key) => {
      const r = state.reminders[key];
      if (!r) return;
      const [hh, mm] = (r.time || '06:30').split(':');
      const cat = getCategory(key);
      events.push([
        'BEGIN:VEVENT',
        `UID:al-hisn-${key}@offline`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${dBase}T${hh}${mm}00`,
        'RRULE:FREQ=DAILY',
        `SUMMARY:${cat.titleAr} - الحصن`,
        `DESCRIPTION:${cat.subtitleAr}`,
        'BEGIN:VALARM',
        'TRIGGER:PT0M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${cat.titleAr}`,
        'END:VALARM',
        'END:VEVENT'
      ].join('\r\n'));
    });

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Al-Hisn//Offline Adhkar//AR',
      ...events,
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'al-hisn-reminders.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('icsExported'));
  }

  // -------------------- Bind Common Item Actions --------------------
  function bindCommonActions(root) {
    root.querySelectorAll('[data-open-cat]').forEach((btn) => {
      btn.onclick = () => openCategory(btn.getAttribute('data-open-cat'));
    });
    root.querySelectorAll('[data-open-item]').forEach((btn) => {
      btn.onclick = () => {
        const [catId, itemId] = btn.getAttribute('data-open-item').split(':');
        const list = getCategoryItems(catId);
        const idx = list.findIndex((i) => i.id === itemId);
        openCategory(catId, idx >= 0 ? idx : 0);
      };
    });
    root.querySelectorAll('[data-fav-id]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        toggleFav(btn.getAttribute('data-fav-id'));
      };
    });
    root.querySelectorAll('[data-share-id]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        openShareModal(btn.getAttribute('data-share-id'));
      };
    });
  }

  // -------------------- Initialize Shell --------------------
  function init() {
    // Inject brand & nav icons
    // Keep official app icon image if present
    const brandMark = document.getElementById('brandMark');
    if (brandMark && !brandMark.querySelector('img')) brandMark.innerHTML = ICONS.logo;

    const iconMap = {
      home: ICONS.home,
      tasbih: ICONS.beads,
      search: ICONS.search,
      favorites: ICONS.heart,
      settings: ICONS.settings
    };
    document.querySelectorAll('[data-nav-icon]').forEach((el) => {
      el.innerHTML = iconMap[el.getAttribute('data-nav-icon')] || '';
    });

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.onclick = () => switchView(btn.getAttribute('data-nav'));
    });

    document.getElementById('langToggleBtn').onclick = () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      saveState();
      applyPreferences();
      if (currentView === 'search') renderSearchViewShell();
      else renderCurrentView();
    };

    document.getElementById('themeToggleBtn').onclick = () => {
      const current = resolveTheme();
      state.theme = current === 'dark' ? 'light' : 'dark';
      saveState();
      applyPreferences();
    };

    document.getElementById('shareModal').onclick = (e) => {
      if (e.target.id === 'shareModal') closeShareModal();
    };
    document.getElementById('confirmModal').onclick = (e) => {
      if (e.target.id === 'confirmModal') closeConfirm();
    };
    document.getElementById('confirmCancelBtn').onclick = closeConfirm;
    document.getElementById('confirmOkBtn').onclick = () => {
      if (pendingConfirmAction) pendingConfirmAction();
      closeConfirm();
    };

    // Listen to system/host theme changes when in 'auto' mode
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener?.('change', () => {
        if (state.theme === 'auto') applyPreferences();
      });
    }
    window.addEventListener('themechange', () => {
      if (state.theme === 'auto') applyPreferences();
    });

    // Keyboard support in reader & tasbih
    document.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space' && currentView === 'tasbih') {
        e.preventDefault();
        document.getElementById('tasbihTapBtn')?.click();
      } else if (e.code === 'Space' && currentView === 'reader' && readerMode === 'card') {
        e.preventDefault();
        document.getElementById('mainCounterBtn')?.click();
      }
    });

    // Register Service Worker for offline PWA support
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // Reminder polling every 20s while app is open
    setInterval(checkReminders, 20000);
    setTimeout(checkReminders, 1500);

    applyPreferences();
    renderHome();

    const splash = document.getElementById('hisnSplash');
    if (splash) {
      const hideSplash = () => splash.classList.add('hidden');
      const splashTimer = setTimeout(hideSplash, 1900);
      splash.onclick = () => {
        clearTimeout(splashTimer);
        hideSplash();
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
