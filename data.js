/* =====================================================================
   الحصن — قاعدة بيانات الأذكار والأدعية (مراجعة على كتاب حصن المسلم)
   134 ذكرًا ودعاءً مشكولًا بالكامل + أرشيف آيات وأدعية الرقية للبحث
   ===================================================================== */

window.HISN_CATEGORIES = [
  // Core Daily Adhkar (76 items)
  {
    id: 'morning',
    group: 'core',
    titleAr: 'أذكار الصباح',
    titleEn: 'Morning Adhkar',
    subtitleAr: 'من طلوع الفجر حتى الزوال',
    subtitleEn: 'From dawn until midday',
    icon: 'sun',
    accent: 'morning'
  },
  {
    id: 'evening',
    group: 'core',
    titleAr: 'أذكار المساء',
    titleEn: 'Evening Adhkar',
    subtitleAr: 'من العصر حتى غروب الشمس',
    subtitleEn: 'From afternoon until sunset',
    icon: 'sunset',
    accent: 'evening'
  },
  {
    id: 'after_prayer',
    group: 'core',
    titleAr: 'الأذكار بعد الصلاة',
    titleEn: 'After Prayer',
    subtitleAr: 'عقب السلام من الصلوات المفروضة',
    subtitleEn: 'After completing obligatory prayers',
    icon: 'prayer',
    accent: 'prayer'
  },
  {
    id: 'adhan',
    group: 'core',
    titleAr: 'أذكار الأذان',
    titleEn: 'Adhan Adhkar',
    subtitleAr: 'عند سماع النداء وبعده',
    subtitleEn: 'When hearing and after the call to prayer',
    icon: 'adhan',
    accent: 'adhan'
  },
  {
    id: 'sleep',
    group: 'core',
    titleAr: 'أذكار النوم',
    titleEn: 'Sleep Adhkar',
    subtitleAr: 'قبل النوم على طهارة',
    subtitleEn: 'Before going to sleep',
    icon: 'moon',
    accent: 'sleep'
  },
  {
    id: 'waking',
    group: 'core',
    titleAr: 'أذكار الاستيقاظ',
    titleEn: 'Waking Up',
    subtitleAr: 'عند الاستيقاظ من النوم',
    subtitleEn: 'Upon waking from sleep',
    icon: 'sunrise',
    accent: 'waking'
  },
  // 11 Dua Chapters (58 items)
  {
    id: 'dua_prayer',
    group: 'dua',
    titleAr: 'أدعية الصلاة',
    titleEn: 'Prayer Duas',
    subtitleAr: 'الاستفتاح والركوع والسجود والاستخارة',
    subtitleEn: 'Opening, bowing, prostration & Istikhara',
    icon: 'prayer',
    accent: 'dua'
  },
  {
    id: 'dua_istighfar',
    group: 'dua',
    titleAr: 'الاستغفار والتوبة',
    titleEn: 'Forgiveness & Repentance',
    subtitleAr: 'أدعية طلب المغفرة والإنابة',
    subtitleEn: 'Seeking pardon and turning back to Allah',
    icon: 'heart',
    accent: 'dua'
  },
  {
    id: 'dua_worry',
    group: 'dua',
    titleAr: 'الهم والدَّين',
    titleEn: 'Anxiety & Debt',
    subtitleAr: 'لتفريج الكرب وسداد الدَّين',
    subtitleEn: 'Relief from distress, grief, and debt',
    icon: 'shield',
    accent: 'dua'
  },
  {
    id: 'dua_travel',
    group: 'dua',
    titleAr: 'السفر',
    titleEn: 'Travel',
    subtitleAr: 'الركوب والسفر ودخول القرى والرجوع',
    subtitleEn: 'Boarding, journey, and returning home',
    icon: 'compass',
    accent: 'dua'
  },
  {
    id: 'dua_illness',
    group: 'dua',
    titleAr: 'المرض والعيادة',
    titleEn: 'Illness & Healing',
    subtitleAr: 'عند الوجع وعيادة المريض والتعوذ',
    subtitleEn: 'For pain, visiting the sick, and healing',
    icon: 'leaf',
    accent: 'dua'
  },
  {
    id: 'dua_family',
    group: 'dua',
    titleAr: 'الزواج والأولاد',
    titleEn: 'Marriage & Children',
    subtitleAr: 'التهنئة والتحصين والذرية الصالحة',
    subtitleEn: 'Congratulation, protection & righteous offspring',
    icon: 'users',
    accent: 'dua'
  },
  {
    id: 'dua_food',
    group: 'dua',
    titleAr: 'الطعام والصيام',
    titleEn: 'Food & Fasting',
    subtitleAr: 'قبل الطعام وبعده وعند الإفطار',
    subtitleEn: 'Before and after meals, and breaking fast',
    icon: 'cup',
    accent: 'dua'
  },
  {
    id: 'dua_clothing',
    group: 'dua',
    titleAr: 'اللباس',
    titleEn: 'Clothing',
    subtitleAr: 'لبس الثوب والثوب الجديد ووضعه',
    subtitleEn: 'Wearing new or everyday garments',
    icon: 'shirt',
    accent: 'dua'
  },
  {
    id: 'dua_weather',
    group: 'dua',
    titleAr: 'المطر والريح',
    titleEn: 'Rain & Wind',
    subtitleAr: 'عند الريح والرعد ونزول المطر',
    subtitleEn: 'Wind, thunder, rainfall, and afterward',
    icon: 'cloud',
    accent: 'dua'
  },
  {
    id: 'dua_gatherings',
    group: 'dua',
    titleAr: 'المجالس',
    titleEn: 'Gatherings',
    subtitleAr: 'كفارة المجلس وحسن المعاشرة',
    subtitleEn: 'Expiation of a gathering & gratitude',
    icon: 'chat',
    accent: 'dua'
  },
  {
    id: 'dua_home_mosque',
    group: 'dua',
    titleAr: 'المنزل والمسجد',
    titleEn: 'Home & Mosque',
    subtitleAr: 'دخول المنزل والمسجد والخروج منهما',
    subtitleEn: 'Entering and leaving home and mosque',
    icon: 'home',
    accent: 'dua'
  }
];

window.HISN_ITEMS = [
  // ===================== 1. أذكار الصباح (22) =====================
  {
    id: 'm1', cat: 'morning', count: 1,
    ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: ﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.',
    en: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
    refAr: 'سورة البقرة: ٢٥٥ · أخرجه النسائي في السنن الكبرى',
    refEn: 'Surah Al-Baqarah 2:255 · An-Nasa\'i (Al-Kubra)',
    noteAr: 'من قالها حين يصبح أُجير من الجن حتى يمسي.',
    noteEn: 'Whoever recites it in the morning is protected from the jinn until evening.',
    tags: 'آية الكرسي حفظ رقية'
  },
  {
    id: 'm2', cat: 'morning', count: 3,
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ﴾.',
    en: 'Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.',
    refAr: 'سورة الإخلاص · أخرجه أبو داود والترمذي',
    refEn: 'Surah Al-Ikhlas · Abu Dawud & At-Tirmidhi',
    noteAr: 'من قالها مع المعوذتين ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء.',
    noteEn: 'Reciting Al-Ikhlas, Al-Falaq, and An-Nas three times suffices against everything.',
    tags: 'الإخلاص المعوذات رقية حفظ'
  },
  {
    id: 'm3', cat: 'morning', count: 3,
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • مِنْ شَرِّ مَا خَلَقَ • وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ • وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ • وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾.',
    en: 'Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.',
    refAr: 'سورة الفلق · أخرجه أبو داود والترمذي',
    refEn: 'Surah Al-Falaq · Abu Dawud & At-Tirmidhi',
    noteAr: 'تكفيك من كل شيء بإذن الله.',
    noteEn: 'Protection from all harm and envy by Allah\'s permission.',
    tags: 'الفلق المعوذات حسد رقية حفظ'
  },
  {
    id: 'm4', cat: 'morning', count: 3,
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ • مَلِكِ النَّاسِ • إِلَٰهِ النَّاسِ • مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ • الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ • مِنَ الْجِنَّةِ وَالنَّاسِ﴾.',
    en: 'Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers into the breasts of mankind, from among the jinn and mankind.',
    refAr: 'سورة الناس · أخرجه أبو داود والترمذي',
    refEn: 'Surah An-Nas · Abu Dawud & At-Tirmidhi',
    noteAr: 'تكفيك من كل شيء بإذن الله.',
    noteEn: 'Protection from whispers and harm.',
    tags: 'الناس المعوذات وسواس رقية حفظ'
  },
  {
    id: 'm5', cat: 'morning', count: 1,
    ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',
    en: 'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent. My Lord, I ask You for the good of this day and the good of what follows it, and I seek refuge in You from the evil of this day and the evil of what follows it. My Lord, I seek refuge in You from laziness and senility. My Lord, I seek refuge in You from torment in the Fire and torment in the grave.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'm6', cat: 'morning', count: 1,
    ar: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.',
    en: 'O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening, by Your leave we live and die, and unto You is our resurrection.',
    refAr: 'رواه الترمذي وأبو داود وابن ماجه',
    refEn: 'At-Tirmidhi, Abu Dawud & Ibn Majah',
    noteAr: '', noteEn: ''
  },
  {
    id: 'm7', cat: 'morning', count: 1,
    ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    en: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
    refAr: 'رواه البخاري (سيد الاستغفار)',
    refEn: 'Sahih al-Bukhari (Master of Seeking Forgiveness)',
    noteAr: 'من قالها من النهار موقنًا بها فمات من يومه قبل أن يمسي فهو من أهل الجنة.',
    noteEn: 'Whoever says it with conviction in the morning and dies that day before evening enters Paradise.',
    tags: 'سيد الاستغفار توبة مغفرة'
  },
  {
    id: 'm8', cat: 'morning', count: 4,
    ar: 'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    en: 'O Allah, verily I have reached the morning and call on You, the bearers of Your Throne, Your angels, and all of Your creation to witness that You are Allah, none has the right to be worshipped except You alone, without partner, and that Muhammad is Your servant and Messenger.',
    refAr: 'أخرجه أبو داود والنسائي',
    refEn: 'Abu Dawud & An-Nasa\'i',
    noteAr: 'من قالها أربع مرات حين يصبح أعتقه الله من النار.',
    noteEn: 'Whoever says it four times in the morning, Allah frees him from the Fire.'
  },
  {
    id: 'm9', cat: 'morning', count: 1,
    ar: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',
    en: 'O Allah, what blessing I or any of Your creation have risen upon is from You alone, without partner, so for You is all praise and unto You all thanks.',
    refAr: 'أخرجه أبو داود والنسائي',
    refEn: 'Abu Dawud & An-Nasa\'i',
    noteAr: 'من قالها حين يصبح فقد أدّى شكر يومه.',
    noteEn: 'Whoever says it in the morning has fulfilled his gratitude for the day.'
  },
  {
    id: 'm10', cat: 'morning', count: 3,
    ar: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.',
    en: 'O Allah, grant my body health, O Allah, grant my hearing health, O Allah, grant my sight health. None has the right to be worshipped except You. O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. None has the right to be worshipped except You.',
    refAr: 'أخرجه أبو داود وأحمد',
    refEn: 'Abu Dawud & Ahmad',
    noteAr: '', noteEn: '',
    tags: 'عافية صحة شفاء'
  },
  {
    id: 'm11', cat: 'morning', count: 7,
    ar: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    en: 'Allah is sufficient for me; none has the right to be worshipped except Him. Upon Him I have relied, and He is the Lord of the Great Throne.',
    refAr: 'سورة التوبة: ١٢٩ · أخرجه ابن السني وأبو داود',
    refEn: 'Surah At-Tawbah 9:129 · Ibn As-Sunni & Abu Dawud',
    noteAr: 'من قالها سبع مرات حين يصبح وحين يمسي كفاه الله ما أهمّه.',
    noteEn: 'Whoever says it seven times morning and evening, Allah suffices him against what worries him.',
    tags: 'توكل هم كرب'
  },
  {
    id: 'm12', cat: 'morning', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.',
    en: 'O Allah, I ask You for pardon and well-being in this life and the next. O Allah, I ask You for pardon and well-being in my religion, my worldly affairs, my family, and my wealth. O Allah, conceal my faults and calm my fears. O Allah, guard me from in front of me and behind me, from my right and my left, and from above me, and I seek refuge in Your greatness from being struck down from beneath me.',
    refAr: 'أخرجه أبو داود وابن ماجه',
    refEn: 'Abu Dawud & Ibn Majah',
    noteAr: '', noteEn: '',
    tags: 'حفظ عافية'
  },
  {
    id: 'm13', cat: 'morning', count: 1,
    ar: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.',
    en: 'O Allah, Knower of the unseen and the seen, Creator of the heavens and the earth, Lord and Sovereign of all things, I bear witness that none has the right to be worshipped except You. I seek refuge in You from the evil of my soul and from the evil of Satan and his call to shirk, and from committing wrong against myself or bringing it upon a Muslim.',
    refAr: 'رواه الترمذي وأبو داود',
    refEn: 'At-Tirmidhi & Abu Dawud',
    noteAr: '', noteEn: ''
  },
  {
    id: 'm14', cat: 'morning', count: 3,
    ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    en: 'In the name of Allah, with whose name nothing can cause harm on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    refAr: 'رواه أبو داود والترمذي وابن ماجه',
    refEn: 'Abu Dawud, At-Tirmidhi & Ibn Majah',
    noteAr: 'من قالها ثلاث مرات لم يضره شيء.',
    noteEn: 'Whoever says it three times will not be harmed by anything.',
    tags: 'حفظ رقية'
  },
  {
    id: 'm15', cat: 'morning', count: 3,
    ar: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
    en: 'I am pleased with Allah as a Lord, with Islam as a religion, and with Muhammad (peace and blessings of Allah be upon him) as a Prophet.',
    refAr: 'أخرجه أحمد وأبو داود والنسائي',
    refEn: 'Ahmad, Abu Dawud & An-Nasa\'i',
    noteAr: 'من قالها ثلاث مرات حين يصبح وحين يمسي كان حقًّا على الله أن يرضيه يوم القيامة.',
    noteEn: 'Allah has promised to please whoever says it three times morning and evening.'
  },
  {
    id: 'm16', cat: 'morning', count: 1,
    ar: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.',
    en: 'O Ever-Living, O Sustainer of all, in Your mercy I seek relief. Rectify for me all of my affairs, and do not leave me to myself even for the blink of an eye.',
    refAr: 'أخرجه النسائي في الكبرى والحاكم',
    refEn: 'An-Nasa\'i (Al-Kubra) & Al-Hakim',
    noteAr: '', noteEn: '',
    tags: 'استغاثة رحمة'
  },
  {
    id: 'm17', cat: 'morning', count: 1,
    ar: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ.',
    en: 'We have reached the morning upon the natural religion of Islam, upon the word of sincere devotion, upon the religion of our Prophet Muhammad (peace and blessings be upon him), and upon the faith of our father Ibrahim, upright and Muslim, and he was not of the polytheists.',
    refAr: 'أخرجه أحمد والنسائي',
    refEn: 'Ahmad & An-Nasa\'i',
    noteAr: '', noteEn: ''
  },
  {
    id: 'm18', cat: 'morning', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.',
    en: 'O Allah, I ask You for beneficial knowledge, pure provision, and accepted deeds.',
    refAr: 'أخرجه ابن ماجه وأحمد',
    refEn: 'Ibn Majah & Ahmad',
    noteAr: 'يقال إذا أصبح وبعد السلام من صلاة الفجر.',
    noteEn: 'Said in the morning and after the Fajr prayer.',
    tags: 'رزق علم عمل'
  },
  {
    id: 'm19', cat: 'morning', count: 3,
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.',
    en: 'Glory is to Allah and praise is to Him, by the multitude of His creation, by His pleasure, by the weight of His Throne, and by the extent of His words.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'm20', cat: 'morning', count: 100,
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
    en: 'Glory is to Allah and praise is to Him.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'من قالها حين يصبح وحين يمسي مائة مرة لم يأتِ أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه.',
    noteEn: 'Whoever says it 100 times morning and evening brings the best of deeds on the Day of Resurrection.'
  },
  {
    id: 'm21', cat: 'morning', count: 10,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    en: 'None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: 'وتُقال مائة مرة عند فراغ ونشاط.',
    noteEn: 'May also be recited 100 times for even greater reward.'
  },
  {
    id: 'm22', cat: 'morning', count: 100,
    ar: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.',
    en: 'I seek the forgiveness of Allah and repent unto Him.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: 'في اليوم مائة مرة.',
    noteEn: 'Recited 100 times a day.',
    tags: 'استغفار توبة'
  },

  // ===================== 2. أذكار المساء (22) =====================
  {
    id: 'e1', cat: 'evening', count: 1,
    ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: ﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.',
    en: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
    refAr: 'سورة البقرة: ٢٥٥ · أخرجه النسائي في السنن الكبرى',
    refEn: 'Surah Al-Baqarah 2:255 · An-Nasa\'i (Al-Kubra)',
    noteAr: 'من قالها حين يمسي أُجير من الجن حتى يصبح.',
    noteEn: 'Whoever recites it in the evening is protected from the jinn until morning.',
    tags: 'آية الكرسي حفظ رقية'
  },
  {
    id: 'e2', cat: 'evening', count: 3,
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ﴾.',
    en: 'Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.',
    refAr: 'سورة الإخلاص · أخرجه أبو داود والترمذي',
    refEn: 'Surah Al-Ikhlas · Abu Dawud & At-Tirmidhi',
    noteAr: 'من قالها مع المعوذتين ثلاث مرات حين يمسي كفته من كل شيء.',
    noteEn: 'Reciting the three surahs three times suffices against everything.',
    tags: 'الإخلاص المعوذات رقية'
  },
  {
    id: 'e3', cat: 'evening', count: 3,
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • مِنْ شَرِّ مَا خَلَقَ • وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ • وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ • وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾.',
    en: 'Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.',
    refAr: 'سورة الفلق · أخرجه أبو داود والترمذي',
    refEn: 'Surah Al-Falaq · Abu Dawud & At-Tirmidhi',
    noteAr: '', noteEn: '',
    tags: 'الفلق المعوذات حسد رقية'
  },
  {
    id: 'e4', cat: 'evening', count: 3,
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ • مَلِكِ النَّاسِ • إِلَٰهِ النَّاسِ • مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ • الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ • مِنَ الْجِنَّةِ وَالنَّاسِ﴾.',
    en: 'Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers into the breasts of mankind, from among the jinn and mankind.',
    refAr: 'سورة الناس · أخرجه أبو داود والترمذي',
    refEn: 'Surah An-Nas · Abu Dawud & At-Tirmidhi',
    noteAr: '', noteEn: '',
    tags: 'الناس المعوذات وسواس رقية'
  },
  {
    id: 'e5', cat: 'evening', count: 1,
    ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.',
    en: 'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise and He is over all things omnipotent. My Lord, I ask You for the good of this night and the good of what follows it, and I seek refuge in You from the evil of this night and the evil of what follows it. My Lord, I seek refuge in You from laziness and senility. My Lord, I seek refuge in You from torment in the Fire and torment in the grave.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e6', cat: 'evening', count: 1,
    ar: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.',
    en: 'O Allah, by Your leave we have reached the evening and by Your leave we have reached the morning, by Your leave we live and die, and unto You is our return.',
    refAr: 'رواه الترمذي وأبو داود وابن ماجه',
    refEn: 'At-Tirmidhi, Abu Dawud & Ibn Majah',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e7', cat: 'evening', count: 1,
    ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    en: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
    refAr: 'رواه البخاري (سيد الاستغفار)',
    refEn: 'Sahih al-Bukhari (Master of Seeking Forgiveness)',
    noteAr: 'من قالها من الليل موقنًا بها فمات قبل أن يصبح فهو من أهل الجنة.',
    noteEn: 'Whoever says it with conviction in the evening and dies before morning enters Paradise.',
    tags: 'سيد الاستغفار توبة'
  },
  {
    id: 'e8', cat: 'evening', count: 4,
    ar: 'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    en: 'O Allah, verily I have reached the evening and call on You, the bearers of Your Throne, Your angels, and all of Your creation to witness that You are Allah, none has the right to be worshipped except You alone, without partner, and that Muhammad is Your servant and Messenger.',
    refAr: 'أخرجه أبو داود والنسائي',
    refEn: 'Abu Dawud & An-Nasa\'i',
    noteAr: 'من قالها أربع مرات حين يمسي أعتقه الله من النار.',
    noteEn: 'Whoever says it four times in the evening, Allah frees him from the Fire.'
  },
  {
    id: 'e9', cat: 'evening', count: 1,
    ar: 'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.',
    en: 'O Allah, what blessing I or any of Your creation have reached this evening upon is from You alone, without partner, so for You is all praise and unto You all thanks.',
    refAr: 'أخرجه أبو داود والنسائي',
    refEn: 'Abu Dawud & An-Nasa\'i',
    noteAr: 'من قالها حين يمسي فقد أدّى شكر ليلته.',
    noteEn: 'Whoever says it in the evening has fulfilled his gratitude for the night.'
  },
  {
    id: 'e10', cat: 'evening', count: 3,
    ar: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ.',
    en: 'O Allah, grant my body health, O Allah, grant my hearing health, O Allah, grant my sight health. None has the right to be worshipped except You. O Allah, I seek refuge in You from disbelief and poverty, and from the punishment of the grave. None has the right to be worshipped except You.',
    refAr: 'أخرجه أبو داود وأحمد',
    refEn: 'Abu Dawud & Ahmad',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e11', cat: 'evening', count: 7,
    ar: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
    en: 'Allah is sufficient for me; none has the right to be worshipped except Him. Upon Him I have relied, and He is the Lord of the Great Throne.',
    refAr: 'سورة التوبة: ١٢٩ · أخرجه ابن السني وأبو داود',
    refEn: 'Surah At-Tawbah 9:129 · Ibn As-Sunni & Abu Dawud',
    noteAr: 'سبع مرات حين يمسي كفاه الله ما أهمّه.',
    noteEn: 'Seven times in the evening suffices against what worries you.'
  },
  {
    id: 'e12', cat: 'evening', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.',
    en: 'O Allah, I ask You for pardon and well-being in this life and the next, in my religion, worldly affairs, family, and wealth. Conceal my faults and calm my fears. Guard me from before me, behind me, my right, my left, and above me, and I seek refuge in Your greatness from being struck down from beneath me.',
    refAr: 'أخرجه أبو داود وابن ماجه',
    refEn: 'Abu Dawud & Ibn Majah',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e13', cat: 'evening', count: 1,
    ar: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.',
    en: 'O Allah, Knower of the unseen and seen, Creator of the heavens and earth, Lord and Sovereign of all things, I bear witness that none has the right to be worshipped except You. I seek refuge in You from the evil of my soul, Satan and his shirk, and from harming myself or another Muslim.',
    refAr: 'رواه الترمذي وأبو داود',
    refEn: 'At-Tirmidhi & Abu Dawud',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e14', cat: 'evening', count: 3,
    ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    en: 'In the name of Allah, with whose name nothing can cause harm on earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    refAr: 'رواه أبو داود والترمذي وابن ماجه',
    refEn: 'Abu Dawud, At-Tirmidhi & Ibn Majah',
    noteAr: 'ثلاث مرات حين يمسي.',
    noteEn: 'Recited three times in the evening.',
    tags: 'حفظ رقية'
  },
  {
    id: 'e15', cat: 'evening', count: 3,
    ar: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
    en: 'I am pleased with Allah as a Lord, with Islam as a religion, and with Muhammad (peace and blessings of Allah be upon him) as a Prophet.',
    refAr: 'أخرجه أحمد وأبو داود والنسائي',
    refEn: 'Ahmad, Abu Dawud & An-Nasa\'i',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e16', cat: 'evening', count: 1,
    ar: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.',
    en: 'O Ever-Living, O Sustainer of all, in Your mercy I seek relief. Rectify for me all of my affairs, and do not leave me to myself even for the blink of an eye.',
    refAr: 'أخرجه النسائي في الكبرى والحاكم',
    refEn: 'An-Nasa\'i (Al-Kubra) & Al-Hakim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e17', cat: 'evening', count: 1,
    ar: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ.',
    en: 'We have reached the evening upon the natural religion of Islam, upon the word of sincere devotion, upon the religion of our Prophet Muhammad (peace and blessings be upon him), and upon the faith of our father Ibrahim, upright and Muslim, and he was not of the polytheists.',
    refAr: 'أخرجه أحمد والنسائي',
    refEn: 'Ahmad & An-Nasa\'i',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e18', cat: 'evening', count: 3,
    ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
    en: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
    refAr: 'رواه مسلم وأحمد والترمذي',
    refEn: 'Sahih Muslim, Ahmad & At-Tirmidhi',
    noteAr: 'من قالها حين يمسي ثلاث مرات لم تضره حُمَةُ تلك الليلة.',
    noteEn: 'Whoever says it three times in the evening will not be harmed by venomous stings that night.',
    tags: 'حفظ رقية لدغ'
  },
  {
    id: 'e19', cat: 'evening', count: 10,
    ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.',
    en: 'O Allah, send prayers and peace upon our Prophet Muhammad.',
    refAr: 'أخرجه الطبراني',
    refEn: 'At-Tabarani',
    noteAr: 'من صلى عليَّ حين يصبح عشرًا وحين يمسي عشرًا أدركته شفاعتي يوم القيامة.',
    noteEn: 'Sending blessings ten times morning and evening earns the Prophet\'s intercession.',
    tags: 'صلاة على النبي'
  },
  {
    id: 'e20', cat: 'evening', count: 100,
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
    en: 'Glory is to Allah and praise is to Him.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e21', cat: 'evening', count: 10,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    en: 'None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'e22', cat: 'evening', count: 1,
    ar: '﴿آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ • لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ﴾.',
    en: 'The Messenger has believed in what was revealed to him from his Lord, and so have the believers... Allah does not charge a soul except with that within its capacity... Our Lord, do not impose blame upon us if we have forgotten or erred... Pardon us, forgive us, and have mercy upon us.',
    refAr: 'سورة البقرة: ٢٨٥-٢٨٦ · رواه البخاري ومسلم',
    refEn: 'Surah Al-Baqarah 2:285-286 · Bukhari & Muslim',
    noteAr: 'من قرأهما في ليلة كفتاه.',
    noteEn: 'Whoever recites these two verses at night, they will suffice him.',
    tags: 'أواخر البقرة رقية حفظ'
  },

  // ===================== 3. الأذكار بعد الصلاة (10) =====================
  {
    id: 'p1', cat: 'after_prayer', count: 3,
    ar: 'أَسْتَغْفِرُ اللَّهَ.',
    en: 'I seek the forgiveness of Allah.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'تُقال ثلاث مرات فور السلام من الصلاة.',
    noteEn: 'Said three times immediately after the salam.',
    tags: 'استغفار'
  },
  {
    id: 'p2', cat: 'after_prayer', count: 1,
    ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.',
    en: 'O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'p3', cat: 'after_prayer', count: 1,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.',
    en: 'None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent. O Allah, none can withhold what You have given, and none can give what You have withheld, and no wealth or majesty can benefit anyone against You.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'p4', cat: 'after_prayer', count: 1,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ.',
    en: 'None has the right to be worshipped except Allah alone, without partner. There is no might nor power except by Allah. We worship none but Him; to Him belong all favor, grace, and fair praise. None has the right to be worshipped except Allah, sincere in devotion to Him even if the disbelievers dislike it.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'p5', cat: 'after_prayer', count: 33,
    ar: 'سُبْحَانَ اللَّهِ.',
    en: 'Glory is to Allah.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'التسبيح ثلاثًا وثلاثين مرة دبر كل صلاة.',
    noteEn: 'SubhanAllah 33 times after each prayer.'
  },
  {
    id: 'p6', cat: 'after_prayer', count: 33,
    ar: 'الْحَمْدُ لِلَّهِ.',
    en: 'All praise is due to Allah.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'التحميد ثلاثًا وثلاثين مرة دبر كل صلاة.',
    noteEn: 'Alhamdulillah 33 times after each prayer.'
  },
  {
    id: 'p7', cat: 'after_prayer', count: 33,
    ar: 'اللَّهُ أَكْبَرُ.',
    en: 'Allah is the Greatest.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'التكبير ثلاثًا وثلاثين مرة، ثم تمام المائة بالتهليل.',
    noteEn: 'Allahu Akbar 33 times, then complete the hundred with the following dhikr.'
  },
  {
    id: 'p8', cat: 'after_prayer', count: 1,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    en: 'None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'غُفرت خطاياه وإن كانت مثل زبد البحر.',
    noteEn: 'His sins are forgiven even if they were like the foam of the sea.'
  },
  {
    id: 'p9', cat: 'after_prayer', count: 1,
    ar: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ.',
    en: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best of manners.',
    refAr: 'أخرجه أبو داود والنسائي',
    refEn: 'Abu Dawud & An-Nasa\'i',
    noteAr: 'وصية النبي ﷺ لمعاذ بن جبل رضي الله عنه دبر كل صلاة.',
    noteEn: 'Advice of the Prophet (peace be upon him) to Mu\'adh ibn Jabal after every prayer.'
  },
  {
    id: 'p10', cat: 'after_prayer', count: 1,
    ar: 'قِرَاءَةُ آيَةِ الْكُرْسِيِّ، ثُمَّ سُورَةِ الْإِخْلَاصِ وَالْفَلَقِ وَالنَّاسِ (مَرَّةً وَاحِدَةً، وَثَلَاثًا بَعْدَ الْفَجْرِ وَالْمَغْرِبِ).',
    en: 'Recite Ayat al-Kursi (2:255), followed by Surahs Al-Ikhlas, Al-Falaq, and An-Nas (once after Dhuhr, Asr, and Isha; three times after Fajr and Maghrib).',
    refAr: 'أخرجه النسائي وأبو داود والترمذي',
    refEn: 'An-Nasa\'i, Abu Dawud & At-Tirmidhi',
    noteAr: 'من قرأ آية الكرسي دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت.',
    noteEn: 'Whoever recites Ayat al-Kursi after every obligatory prayer, nothing stands between him and Paradise except death.',
    tags: 'آية الكرسي المعوذات'
  },

  // ===================== 4. أذكار الأذان (6) =====================
  {
    id: 'a1', cat: 'adhan', count: 1,
    ar: 'يَقُولُ مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ إِلَّا فِي «حَيَّ عَلَى الصَّلَاةِ» وَ«حَيَّ عَلَى الْفَلَاحِ»، فَيَقُولُ: «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».',
    en: 'Repeat what the mu\'adhdhin says, except for "Hayya \'alas-Salah" and "Hayya \'alal-Falah," in response to which say: "La hawla wa la quwwata illa billah" (There is no might nor power except by Allah).',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'a2', cat: 'adhan', count: 1,
    ar: 'وَأَنَا أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا.',
    en: 'And I bear witness that none has the right to be worshipped except Allah alone, without partner, and that Muhammad is His servant and Messenger. I am pleased with Allah as Lord, with Muhammad as Messenger, and with Islam as religion.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'يقول ذلك عقب تشهد المؤذن، غُفر له ذنبه.',
    noteEn: 'Said after the mu\'adhdhin\'s testimony of faith; his sins are forgiven.'
  },
  {
    id: 'a3', cat: 'adhan', count: 1,
    ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.',
    en: 'O Allah, send prayers and peace upon Muhammad and the family of Muhammad, as You sent prayers upon Ibrahim and the family of Ibrahim; indeed You are Praiseworthy and Glorious.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'يصلي على النبي ﷺ بعد فراغه من إجابة المؤذن.',
    noteEn: 'Recite blessings upon the Prophet after answering the mu\'adhdhin.'
  },
  {
    id: 'a4', cat: 'adhan', count: 1,
    ar: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ.',
    en: 'O Allah, Lord of this perfect call and established prayer, grant Muhammad the Wasilah and virtue, and raise him to the praised station that You have promised him.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'حَلّت له شفاعتي يوم القيامة.',
    noteEn: 'My intercession will be lawful for him on the Day of Resurrection.'
  },
  {
    id: 'a5', cat: 'adhan', count: 1,
    ar: 'يَدْعُو لِنَفْسِهِ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ؛ فَإِنَّ الدُّعَاءَ حِينَئِذٍ لَا يُرَدُّ.',
    en: 'Supplicate for yourself between the Adhan and the Iqamah, for indeed the supplication made at that time is not rejected.',
    refAr: 'أخرجه أبو داود والترمذي وأحمد',
    refEn: 'Abu Dawud, At-Tirmidhi & Ahmad',
    noteAr: '', noteEn: ''
  },
  {
    id: 'a6', cat: 'adhan', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ.',
    en: 'O Allah, I ask You for pardon and well-being in this world and the Hereafter.',
    refAr: 'أخرجه الترمذي وأحمد',
    refEn: 'At-Tirmidhi & Ahmad',
    noteAr: 'من أجمع الأدعية بين الأذان والإقامة.',
    noteEn: 'One of the most comprehensive supplications between the Adhan and Iqamah.'
  },

  // ===================== 5. أذكار النوم (11) =====================
  {
    id: 's1', cat: 'sleep', count: 3,
    ar: 'يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ فِيهِمَا: سُورَةَ الْإِخْلَاصِ، وَالْفَلَقِ، وَالنَّاسِ، ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ؛ يَبْدَأُ بِهِمَا عَلَى رَأْسِهِ وَوَجْهِهِ وَمَا أَقْبَلَ مِنْ جَسَدِهِ (ثَلَاثَ مَرَّاتٍ).',
    en: 'Cup your palms together, blow gently into them, recite Surahs Al-Ikhlas, Al-Falaq, and An-Nas, then wipe over as much of your body as you can, beginning with your head, face, and the front of your body (three times).',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: '',
    tags: 'المعوذات رقية نوم'
  },
  {
    id: 's2', cat: 'sleep', count: 1,
    ar: '﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.',
    en: 'Ayat al-Kursi: Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence...',
    refAr: 'سورة البقرة: ٢٥٥ · رواه البخاري',
    refEn: 'Surah Al-Baqarah 2:255 · Sahih al-Bukhari',
    noteAr: 'لا يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح.',
    noteEn: 'A guardian from Allah remains over you and no devil comes near until morning.',
    tags: 'آية الكرسي حفظ رقية'
  },
  {
    id: 's3', cat: 'sleep', count: 1,
    ar: '﴿آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ • لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ﴾.',
    en: 'The final two verses of Surah Al-Baqarah (2:285-286), affirming faith, reliance on Allah\'s mercy, and asking Him for pardon and protection.',
    refAr: 'سورة البقرة: ٢٨٥-٢٨٦ · رواه البخاري ومسلم',
    refEn: 'Surah Al-Baqarah 2:285-286 · Bukhari & Muslim',
    noteAr: 'من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه.',
    noteEn: 'Whoever recites these two verses at night, they suffice him.',
    tags: 'أواخر البقرة رقية'
  },
  {
    id: 's4', cat: 'sleep', count: 1,
    ar: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
    en: 'In Your name, my Lord, I lay my side down, and by You I raise it. If You take my soul, have mercy on it; and if You release it, guard it with that by which You guard Your righteous servants.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 's5', cat: 'sleep', count: 1,
    ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
    en: 'In Your name, O Allah, I die and I live.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 's6', cat: 'sleep', count: 1,
    ar: 'اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ.',
    en: 'O Allah, verily You created my soul and You take its life; to You belongs its death and its life. If You keep it alive, protect it; and if You cause it to die, forgive it. O Allah, I ask You for well-being.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 's7', cat: 'sleep', count: 3,
    ar: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
    en: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'يضع يده اليمنى تحت خده ويقولها.',
    noteEn: 'Place your right hand under your cheek and recite.'
  },
  {
    id: 's8', cat: 'sleep', count: 1,
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.',
    en: 'All praise is due to Allah, who fed us and gave us drink, who sufficed us and sheltered us; how many are those with none to suffice or shelter them.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 's9', cat: 'sleep', count: 33,
    ar: 'سُبْحَانَ اللَّهِ (٣٣)، وَالْحَمْدُ لِلَّهِ (٣٣)، وَاللَّهُ أَكْبَرُ (٣٤).',
    en: 'SubhanAllah (33 times), Alhamdulillah (33 times), and Allahu Akbar (34 times).',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: 'خيرٌ لك من خادم (وصية النبي ﷺ لفاطمة وعلي رضي الله عنهما).',
    noteEn: 'Better than a servant, as taught by the Prophet to Fatimah and Ali.'
  },
  {
    id: 's10', cat: 'sleep', count: 1,
    ar: 'اللَّهُمَّ رَبَّ السَّمَاوَاتِ وَرَبَّ الْأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ.',
    en: 'O Allah, Lord of the heavens, Lord of the earth, and Lord of the Great Throne, our Lord and Lord of all things, Splitter of the seed and the date-stone, Revealer of the Torah, Gospel, and Criterion: I seek refuge in You from the evil of everything You seize by the forelock. You are the First, nothing before You; the Last, nothing after You; the Apparent, nothing above You; the Hidden, nothing beyond You. Settle our debt and enrich us from poverty.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: '', noteEn: '',
    tags: 'دين فقر'
  },
  {
    id: 's11', cat: 'sleep', count: 1,
    ar: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.',
    en: 'O Allah, I submit my soul to You, entrust my affair to You, turn my face to You, and rely upon You in hope and fear. There is no refuge nor escape from You except to You. I believe in Your Book which You revealed and Your Prophet whom You sent.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: 'فإن متَّ من ليلتك متَّ على الفطرة، واجعلهن آخر ما تتكلم به.',
    noteEn: 'If you die that night, you die upon the natural faith (fitrah); make them your last words.'
  },

  // ===================== 6. أذكار الاستيقاظ (5) =====================
  {
    id: 'w1', cat: 'waking', count: 1,
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ.',
    en: 'All praise is due to Allah, who gave us life after causing us to die, and unto Him is the resurrection.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Sahih al-Bukhari & Sahih Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'w2', cat: 'waking', count: 1,
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.',
    en: 'All praise is due to Allah, who granted well-being to my body, returned my soul to me, and permitted me to remember Him.',
    refAr: 'رواه الترمذي',
    refEn: 'At-Tirmidhi',
    noteAr: '', noteEn: ''
  },
  {
    id: 'w3', cat: 'waking', count: 1,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي.',
    en: 'None has the right to be worshipped except Allah alone, without partner. Glory be to Allah, praise be to Allah, none is worthy of worship but Allah, Allah is the Greatest, and there is no might nor power except by Allah the Most High, the Most Great. My Lord, forgive me.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'من تعارّ من الليل فقالها ثم دعا استُجيب له، فإن توضأ وصلى قُبلت صلاته.',
    noteEn: 'Whoever wakes at night and says this, then supplicates, will be answered.'
  },
  {
    id: 'w4', cat: 'waking', count: 1,
    ar: '﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ﴾... إلى آخر سورة آل عمران.',
    en: 'Recite the last ten verses of Surah Aal \'Imran (3:190-200): "Indeed, in the creation of the heavens and the earth and the alternation of the night and the day are signs for those of understanding..."',
    refAr: 'سورة آل عمران: ١٩٠-٢٠٠ · رواه البخاري ومسلم',
    refEn: 'Surah Aal \'Imran 3:190-200 · Bukhari & Muslim',
    noteAr: '', noteEn: ''
  },
  {
    id: 'w5', cat: 'waking', count: 1,
    ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ.',
    en: 'I seek protection in Allah\'s complete words from His wrath and punishment, from the harm of His creatures, and from the temptations of devils and their presence.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'يُقال عند الفزع أو القلق في النوم.',
    noteEn: 'Said when waking startled or uneasy.',
    tags: 'فزع نوم قلق رقية'
  }
];

// ===================== 11 بابًا للأدعية (58) =====================
window.HISN_ITEMS.push(
  // --- 1. أدعية الصلاة (8) ---
  {
    id: 'd_p1', cat: 'dua_prayer', count: 1,
    ar: 'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ.',
    en: 'O Allah, distance me from my mistakes as far as East from West; purify me like a white garment from stains; wash away my errors with snow, water, and hail.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'من أدعية الاستفتاح في الصلاة.',
    noteEn: 'An opening supplication in prayer.',
    tags: 'استفتاح صلاة'
  },
  {
    id: 'd_p2', cat: 'dua_prayer', count: 1,
    ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ.',
    en: 'Glory and praise be to You, O Allah. Blessed is Your name, exalted is Your majesty, and no god exists beside You.',
    refAr: 'أخرجه أبو داود والترمذي والنسائي وابن ماجه',
    refEn: 'Abu Dawud, At-Tirmidhi, An-Nasa\'i & Ibn Majah',
    noteAr: 'دعاء الاستفتاح.',
    noteEn: 'Opening supplication of prayer.',
    tags: 'استفتاح صلاة'
  },
  {
    id: 'd_p3', cat: 'dua_prayer', count: 3,
    ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ.',
    en: 'Glory be to my Lord, the Tremendous.',
    refAr: 'أخرجه أبو داود والترمذي والنسائي',
    refEn: 'Abu Dawud, At-Tirmidhi & An-Nasa\'i',
    noteAr: 'في الركوع (أدنى الكمال ثلاث مرات).',
    noteEn: 'Recited while bowing (at least three times).',
    tags: 'ركوع صلاة'
  },
  {
    id: 'd_p4', cat: 'dua_prayer', count: 1,
    ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ.',
    en: 'Allah hears those who praise Him. Our Lord, abundant, pure, and blessed praise belongs to You.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'عند الرفع من الركوع.',
    noteEn: 'Upon rising from bowing.',
    tags: 'رفع ركوع صلاة'
  },
  {
    id: 'd_p5', cat: 'dua_prayer', count: 3,
    ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَى.',
    en: 'Glory be to my Lord, the Most High.',
    refAr: 'أخرجه أبو داود والترمذي والنسائي',
    refEn: 'Abu Dawud, At-Tirmidhi & An-Nasa\'i',
    noteAr: 'في السجود، ويُستحب الإكثار من الدعاء فيه.',
    noteEn: 'Recited in prostration, a blessed moment for supplication.',
    tags: 'سجود صلاة'
  },
  {
    id: 'd_p6', cat: 'dua_prayer', count: 1,
    ar: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي.',
    en: 'My Lord, forgive me; my Lord, forgive me.',
    refAr: 'أخرجه أبو داود وابن ماجه',
    refEn: 'Abu Dawud & Ibn Majah',
    noteAr: 'بين السجدتين.',
    noteEn: 'Between the two prostrations.',
    tags: 'بين السجدتين صلاة مغفرة'
  },
  {
    id: 'd_p7', cat: 'dua_prayer', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ.',
    en: 'O Allah, shield me from Hellfire, the punishment of the grave, the trials of life and death, and the trial of the false messiah.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'بعد التشهد الأخير وقبل السلام.',
    noteEn: 'After the final Tashahhud before the salam.',
    tags: 'تشهد سلام صلاة'
  },
  {
    id: 'd_p8', cat: 'dua_prayer', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ.',
    en: 'O Allah, I seek Your guidance through Your knowledge, strength through Your power, and Your immense grace. If this matter is good for my faith, life, and outcome, ordain and ease it for me with blessing; and if it is harmful, turn it away from me and me from it, and decree goodness wherever it may be, then make me content with it.',
    refAr: 'رواه البخاري (دعاء الاستخارة)',
    refEn: 'Sahih al-Bukhari (Istikhara)',
    noteAr: 'يسمي حاجته عند قوله «هذا الأمر».',
    noteEn: 'Mention the specific matter when saying "this matter".',
    tags: 'استخارة صلاة'
  },

  // --- 2. الاستغفار والتوبة (6) ---
  {
    id: 'd_i1', cat: 'dua_istighfar', count: 1,
    ar: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ.',
    en: 'I seek pardon from Allah the Almighty, besides whom none is worshipped, the Ever-Living, the Sustainer, and I turn to Him in repentance.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'من قالها غُفر له وإن كان فرّ من الزحف.',
    noteEn: 'A comprehensive formula for forgiveness and repentance.',
    tags: 'استغفار توبة مغفرة'
  },
  {
    id: 'd_i2', cat: 'dua_istighfar', count: 1,
    ar: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ.',
    en: 'My Lord, forgive me and accept my repentance; You are surely the Ever-Accepting of repentance, the Merciful.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'كان النبي ﷺ يعدها في المجلس الواحد مائة مرة.',
    noteEn: 'The Prophet would recite this repeatedly in a single sitting.',
    tags: 'توبة استغفار'
  },
  {
    id: 'd_i3', cat: 'dua_istighfar', count: 1,
    ar: 'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ.',
    en: 'O Allah, I have greatly wronged myself, and none forgives sins except You. Grant me forgiveness from Yourself and have mercy on me; You are the Forgiving, the Merciful.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'علّمه النبي ﷺ أبا بكر الصديق رضي الله عنه.',
    noteEn: 'Taught by the Prophet to Abu Bakr as-Siddiq.',
    tags: 'مغفرة رحمة توبة'
  },
  {
    id: 'd_i4', cat: 'dua_istighfar', count: 1,
    ar: 'اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي، وَخَطَئِي وَعَمْدِي، وَكُلُّ ذَلِكَ عِنْدِي.',
    en: 'O Allah, forgive my faults, ignorance, excess, and all that You know better than I; pardon what I did in earnest or jest, by mistake or intentionally, for all of that is within me.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: '', noteEn: '',
    tags: 'استغفار خطايا'
  },
  {
    id: 'd_i5', cat: 'dua_istighfar', count: 1,
    ar: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ.',
    en: 'O Allah, forgive all my sins: small and great, first and last, open and secret.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'يُقال في السجود وغيره.',
    noteEn: 'Often recited in prostration and at any time.',
    tags: 'مغفرة ذنوب'
  },
  {
    id: 'd_i6', cat: 'dua_istighfar', count: 1,
    ar: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ.',
    en: 'Our Lord, we have wronged ourselves; if You do not forgive us and show us mercy, we will surely be among the losers.',
    refAr: 'سورة الأعراف: ٢٣',
    refEn: 'Surah Al-A\'raf 7:23',
    noteAr: 'دعاء أبينا آدم وأمنا حواء عليهما السلام.',
    noteEn: 'The repentance supplication of Adam and Hawwa.',
    tags: 'توبة قرآن'
  },

  // --- 3. الهم والدَّين (6) ---
  {
    id: 'd_w1', cat: 'dua_worry', count: 1,
    ar: 'اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.',
    en: 'O Allah, I am Your servant, wholly in Your hand; Your decree is just. By every name belonging to You, make the Quran the spring of my heart, light of my chest, clearing of my sorrow, and departure of my anxiety.',
    refAr: 'أخرجه أحمد',
    refEn: 'Musnad Ahmad',
    noteAr: 'أذهب الله همه وحزنه وأبدله مكانه فرحًا.',
    noteEn: 'Allah removes sorrow and replaces it with relief and joy.',
    tags: 'هم حزن كرب قرآن'
  },
  {
    id: 'd_w2', cat: 'dua_worry', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.',
    en: 'O Allah, I seek refuge in You from worry and sorrow, helplessness and laziness, miserliness and cowardice, the burden of debt, and being overpowered by others.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: '', noteEn: '',
    tags: 'هم حزن دين'
  },
  {
    id: 'd_w3', cat: 'dua_worry', count: 1,
    ar: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.',
    en: 'None is worthy of worship but Allah, the Mighty, the Forbearing; none but Allah, Lord of the Mighty Throne; none but Allah, Lord of the heavens, earth, and Noble Throne.',
    refAr: 'رواه البخاري ومسلم (دعاء الكرب)',
    refEn: 'Bukhari & Muslim (Supplication for Distress)',
    noteAr: '', noteEn: '',
    tags: 'كرب شدة هم'
  },
  {
    id: 'd_w4', cat: 'dua_worry', count: 1,
    ar: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.',
    en: 'There is no deity except You; glory be to You, indeed I have been among the wrongdoers.',
    refAr: 'سورة الأنبياء: ٨٧ · أخرجه الترمذي وأحمد',
    refEn: 'Surah Al-Anbiya 21:87 · At-Tirmidhi & Ahmad',
    noteAr: 'دعوة ذي النون، ما دعا بها مسلم في شيء قط إلا استجاب الله له.',
    noteEn: 'The prayer of Prophet Yunus; Allah responds to the believer who calls with it.',
    tags: 'كرب يونس فرج'
  },
  {
    id: 'd_w5', cat: 'dua_worry', count: 1,
    ar: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.',
    en: 'O Allah, suffice me with what You have made lawful over what is forbidden, and enrich me by Your grace so I need none beside You.',
    refAr: 'أخرجه الترمذي',
    refEn: 'At-Tirmidhi',
    noteAr: 'لقضاء الدَّين وطلب الرزق الحلال.',
    noteEn: 'For settling debt and seeking lawful provision.',
    tags: 'دين رزق حلال'
  },
  {
    id: 'd_w6', cat: 'dua_worry', count: 1,
    ar: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا.',
    en: 'O Allah, nothing is easy except what You make easy, and when You will, You make the hardest obstacle smooth.',
    refAr: 'أخرجه ابن حبان وابن السني',
    refEn: 'Ibn Hibban & Ibn As-Sunni',
    noteAr: 'يُقال لمن استصعب عليه أمرٌ ما.',
    noteEn: 'Said when facing any difficult task or situation.',
    tags: 'تيسير صعب كرب'
  },

  // --- 4. السفر (5) ---
  {
    id: 'd_t1', cat: 'dua_travel', count: 1,
    ar: 'بِسْمِ اللَّهِ، الْحَمْدُ لِلَّهِ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ.',
    en: 'In Allah\'s name, all praise to Him. Glory to the One who placed this mount under our control, which we could not have managed alone; to our Lord we will return.',
    refAr: 'سورة الزخرف: ١٣-١٤ · رواه مسلم',
    refEn: 'Surah Az-Zukhruf 43:13-14 · Sahih Muslim',
    noteAr: 'عند ركوب الدابة أو المركبة.',
    noteEn: 'When boarding a vehicle or mount.',
    tags: 'سفر ركوب'
  },
  {
    id: 'd_t2', cat: 'dua_travel', count: 1,
    ar: 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ.',
    en: 'Allah is the Greatest (3x). We ask You on this journey for righteousness, piety, and pleasing deeds. Ease our travel and shorten its distance. You are our Companion on the road and Guardian over our family. Shield us from travel hardship, grim sights, and ill return to family and wealth.',
    refAr: 'رواه مسلم (دعاء السفر)',
    refEn: 'Sahih Muslim (Travel Supplication)',
    noteAr: '', noteEn: '',
    tags: 'سفر'
  },
  {
    id: 'd_t3', cat: 'dua_travel', count: 1,
    ar: 'آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ.',
    en: 'Returning, repenting, worshipping, and praising our Lord.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'يُزاد في آخر دعاء السفر عند الرجوع.',
    noteEn: 'Added to the travel supplication upon returning home.',
    tags: 'سفر رجوع'
  },
  {
    id: 'd_t4', cat: 'dua_travel', count: 1,
    ar: 'أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ.',
    en: 'I entrust your faith, your responsibilities, and the outcome of your deeds to Allah.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'دعاء المقيم للمسافر.',
    noteEn: 'Said to someone departing on a journey.',
    tags: 'مسافر وداع سفر'
  },
  {
    id: 'd_t5', cat: 'dua_travel', count: 1,
    ar: 'زَوَّدَكَ اللَّهُ التَّقْوَى، وَغَفَرَ ذَنْبَكَ، وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُ مَا كُنْتَ.',
    en: 'May Allah provision you with piety, forgive your sins, and make goodness easy for you wherever you are.',
    refAr: 'أخرجه الترمذي',
    refEn: 'At-Tirmidhi',
    noteAr: 'دعاء المسافر أو توديعه.',
    noteEn: 'A farewell blessing for travelers.',
    tags: 'مسافر تقوى سفر'
  },

  // --- 5. المرض والعيادة (6) ---
  {
    id: 'd_m1', cat: 'dua_illness', count: 1,
    ar: 'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ.',
    en: 'No harm; may it be a purification, if Allah wills.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'عند عيادة المريض.',
    noteEn: 'Said when visiting someone who is unwell.',
    tags: 'مريض عيادة شفاء'
  },
  {
    id: 'd_m2', cat: 'dua_illness', count: 7,
    ar: 'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ.',
    en: 'I ask Allah the Almighty, Lord of the Mighty Throne, to heal you.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'ما من عبد مسلم يعود مريضًا فيقولها سبع مرات إلا عوفي.',
    noteEn: 'Recited seven times when visiting a sick person.',
    tags: 'شفاء مريض رقية'
  },
  {
    id: 'd_m3', cat: 'dua_illness', count: 1,
    ar: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.',
    en: 'O Allah, Lord of humanity, remove the illness and heal, for You are the Healer; there is no cure except Yours, a cure leaving no sickness behind.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'من أدعية الرقية النبوية وعيادة المريض.',
    noteEn: 'Prophetic supplication for healing and Ruqyah.',
    tags: 'رقية شفاء مرض ألم'
  },
  {
    id: 'd_m4', cat: 'dua_illness', count: 7,
    ar: 'ضَعْ يَدَكَ عَلَى الَّذِي تَأَلَّمَ مِنْ جَسَدِكَ وَقُلْ: «بِسْمِ اللَّهِ» ثَلَاثًا، وَقُلْ سَبْعَ مَرَّاتٍ: «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ».',
    en: 'Place your hand on the area of pain, say "Bismillah" three times, then say seven times: "I seek refuge in Allah and His power from the evil of what I feel and fear."',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'دعاء لمن أحس وجعًا في جسده.',
    noteEn: 'Recited for physical pain anywhere in the body.',
    tags: 'وجع ألم شفاء رقية'
  },
  {
    id: 'd_m5', cat: 'dua_illness', count: 1,
    ar: 'بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ.',
    en: 'In Allah\'s name I perform ruqyah for you, from everything that harms you, from the evil of any soul or envious eye; may Allah heal you.',
    refAr: 'رواه مسلم (رقية جبريل)',
    refEn: 'Sahih Muslim (Ruqyah of Jibril)',
    noteAr: 'رقية جبريل عليه السلام للنبي ﷺ.',
    noteEn: 'The ruqyah Angel Jibril recited for the Prophet.',
    tags: 'رقية عين حسد شفاء'
  },
  {
    id: 'd_m6', cat: 'dua_illness', count: 1,
    ar: 'اللَّهُمَّ اشْفِ مَرْضَانَا وَمَرْضَى الْمُسْلِمِينَ، وَأَلْبِسْهُمْ ثَوْبَ الصِّحَّةِ وَالْعَافِيَةِ.',
    en: 'O Allah, heal our sick and all who are ill, and clothe them in health and well-being.',
    refAr: 'دعاء جامع مأثور المعنى',
    refEn: 'General authentic meaning',
    noteAr: 'يُقال بصدق وإخلاص لكل مريض.',
    noteEn: 'A heartfelt supplication for all who are unwell.',
    tags: 'مرض شفاء عافية'
  },

  // --- 6. الزواج والأولاد (5) ---
  {
    id: 'd_f1', cat: 'dua_family', count: 1,
    ar: 'بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ.',
    en: 'May Allah bless you, shower blessings upon you, and unite you both in goodness.',
    refAr: 'أخرجه أبو داود والترمذي وابن ماجه',
    refEn: 'Abu Dawud, At-Tirmidhi & Ibn Majah',
    noteAr: 'لتهنئة المتزوج.',
    noteEn: 'Congratulating a newly married couple.',
    tags: 'زواج تهنئة'
  },
  {
    id: 'd_f2', cat: 'dua_family', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ.',
    en: 'O Allah, I ask You for her goodness and the goodness You placed in her nature, and seek refuge from her harm and any harm in her nature.',
    refAr: 'أخرجه أبو داود وابن ماجه',
    refEn: 'Abu Dawud & Ibn Majah',
    noteAr: 'دعاء المتزوج عند البناء.',
    noteEn: 'Recited upon entering marriage.',
    tags: 'زواج'
  },
  {
    id: 'd_f3', cat: 'dua_family', count: 1,
    ar: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ.',
    en: 'I seek protection for you in Allah\'s perfect words from every devil, harmful creature, and envious evil eye.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'كان النبي ﷺ يعوذ بهما الحسن والحسين.',
    noteEn: 'Used by the Prophet to protect Al-Hasan and Al-Husayn.',
    tags: 'أولاد تحصين عين رقية'
  },
  {
    id: 'd_f4', cat: 'dua_family', count: 1,
    ar: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا.',
    en: 'Our Lord, grant us from our spouses and children comfort for our eyes, and make us leaders for the righteous.',
    refAr: 'سورة الفرقان: ٧٤',
    refEn: 'Surah Al-Furqan 25:74',
    noteAr: 'من أدعية عباد الرحمن.',
    noteEn: 'Supplication for righteous family and offspring.',
    tags: 'أولاد ذرية زواج قرآن'
  },
  {
    id: 'd_f5', cat: 'dua_family', count: 1,
    ar: 'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ.',
    en: 'My Lord, grant me righteous offspring.',
    refAr: 'سورة الصافات: ١٠٠',
    refEn: 'Surah As-Saffat 37:100',
    noteAr: 'دعاء إبراهيم عليه السلام لطلب الذرية الصالحة.',
    noteEn: 'Prophet Ibrahim\'s prayer for righteous children.',
    tags: 'ذرية أولاد قرآن'
  },

  // --- 7. الطعام والصيام (6) ---
  {
    id: 'd_fd1', cat: 'dua_food', count: 1,
    ar: 'بِسْمِ اللَّهِ، فَإِنْ نَسِيَ فِي أَوَّلِهِ فَلْيَقُلْ: «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ».',
    en: 'Say "Bismillah" before eating; if forgotten at the start, say "Bismillah at its beginning and its end."',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: '', noteEn: '',
    tags: 'طعام أكل'
  },
  {
    id: 'd_fd2', cat: 'dua_food', count: 1,
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.',
    en: 'Praise be to Allah who fed me this and provided it to me with no strength or power from myself.',
    refAr: 'أخرجه أبو داود والترمذي وابن ماجه',
    refEn: 'Abu Dawud, At-Tirmidhi & Ibn Majah',
    noteAr: 'غُفر له ما تقدم من ذنبه.',
    noteEn: 'Said after finishing a meal.',
    tags: 'طعام بعد الأكل'
  },
  {
    id: 'd_fd3', cat: 'dua_food', count: 1,
    ar: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا.',
    en: 'Abundant, pure, and blessed praise belongs to Allah—never enough, never forsaken, and never unneeded, our Lord.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'عند رفع المائدة والفراغ من الطعام.',
    noteEn: 'Said upon finishing a meal.',
    tags: 'طعام حمد'
  },
  {
    id: 'd_fd4', cat: 'dua_food', count: 1,
    ar: 'اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ.',
    en: 'O Allah, bless them in what You have provided, forgive them, and show them mercy.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'دعاء الضيف لصاحب الطعام.',
    noteEn: 'Guest\'s supplication for the host.',
    tags: 'ضيف طعام'
  },
  {
    id: 'd_fd5', cat: 'dua_food', count: 1,
    ar: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ.',
    en: 'Thirst has gone, veins are moistened, and the reward is confirmed, if Allah wills.',
    refAr: 'أخرجه أبو داود',
    refEn: 'Abu Dawud',
    noteAr: 'عند الإفطار للصائم.',
    noteEn: 'Said when breaking the fast.',
    tags: 'صيام إفطار رمضان'
  },
  {
    id: 'd_fd6', cat: 'dua_food', count: 1,
    ar: 'أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ، وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ، وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ.',
    en: 'May the fasting break their fast with you, the righteous eat your food, and the angels pray for you.',
    refAr: 'أخرجه أبو داود وابن ماجه',
    refEn: 'Abu Dawud & Ibn Majah',
    noteAr: 'دعاء الصائم إذا أفطر عند أهل بيت.',
    noteEn: 'Said to hosts after breaking fast with them.',
    tags: 'صيام إفطار ضيف'
  },

  // --- 8. اللباس (4) ---
  {
    id: 'd_c1', cat: 'dua_clothing', count: 1,
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.',
    en: 'Praise be to Allah who clothed me in this garment and provided it with no power or strength from me.',
    refAr: 'أخرجه أبو داود والترمذي وابن ماجه',
    refEn: 'Abu Dawud, At-Tirmidhi & Ibn Majah',
    noteAr: 'دعاء لبس الثوب.',
    noteEn: 'When putting on clothing.',
    tags: 'لباس ثوب'
  },
  {
    id: 'd_c2', cat: 'dua_clothing', count: 1,
    ar: 'اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ.',
    en: 'O Allah, praise to You for clothing me with it. I ask You for its good and the purpose it serves, and seek refuge from its harm.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'دعاء لبس الثوب الجديد.',
    noteEn: 'When wearing a new garment.',
    tags: 'لباس جديد'
  },
  {
    id: 'd_c3', cat: 'dua_clothing', count: 1,
    ar: 'تُبْلِي وَيُخْلِفُ اللَّهُ تَعَالَى.',
    en: 'May you wear it out and may Allah replace it with better.',
    refAr: 'أخرجه أبو داود',
    refEn: 'Abu Dawud',
    noteAr: 'الدعاء لمن لبس ثوبًا جديدًا.',
    noteEn: 'Said to someone wearing new clothes.',
    tags: 'لباس جديد تهنئة'
  },
  {
    id: 'd_c4', cat: 'dua_clothing', count: 1,
    ar: 'بِسْمِ اللَّهِ.',
    en: 'In the name of Allah.',
    refAr: 'أخرجه الترمذي',
    refEn: 'At-Tirmidhi',
    noteAr: 'عند وضع الثوب.',
    noteEn: 'Said when taking off clothing.',
    tags: 'لباس'
  },

  // --- 9. المطر والريح (4) ---
  {
    id: 'd_we1', cat: 'dua_weather', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا، وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ مَا فِيهَا، وَشَرِّ مَا أُرْسِلَتْ بِهِ.',
    en: 'O Allah, I ask You for its good and what it brings, and seek refuge in You from its evil and what it was sent with.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'دعاء هبوب الريح.',
    noteEn: 'When strong wind blows.',
    tags: 'ريح هواء مطر'
  },
  {
    id: 'd_we2', cat: 'dua_weather', count: 1,
    ar: 'سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ.',
    en: 'Glory to the One whom the thunder glorifies with His praise, and the angels in awe of Him.',
    refAr: 'موطأ مالك والأدب المفرد للبخاري',
    refEn: 'Muwatta Malik & Al-Adab Al-Mufrad',
    noteAr: 'عند سماع صوت الرعد.',
    noteEn: 'When hearing thunder.',
    tags: 'رعد برق مطر'
  },
  {
    id: 'd_we3', cat: 'dua_weather', count: 1,
    ar: 'اللَّهُمَّ صَيِّبًا نَافِعًا.',
    en: 'O Allah, make it a beneficial, pouring rain.',
    refAr: 'رواه البخاري',
    refEn: 'Sahih al-Bukhari',
    noteAr: 'عند نزول المطر.',
    noteEn: 'When rain begins to fall.',
    tags: 'مطر غيث'
  },
  {
    id: 'd_we4', cat: 'dua_weather', count: 1,
    ar: 'مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ.',
    en: 'We have been blessed with rain by Allah\'s grace and mercy.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'بعد نزول المطر.',
    noteEn: 'After rainfall.',
    tags: 'مطر رحمة'
  },

  // --- 10. المجالس (4) ---
  {
    id: 'd_g1', cat: 'dua_gatherings', count: 1,
    ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ.',
    en: 'Glory and praise to You, O Allah. I testify none is worthy of worship but You; I seek Your forgiveness and repent to You.',
    refAr: 'أخرجه أبو داود والترمذي والنسائي (كفارة المجلس)',
    refEn: 'Abu Dawud, At-Tirmidhi & An-Nasa\'i',
    noteAr: 'غُفر له ما كان في مجلسه ذلك.',
    noteEn: 'Expiation for slips said during a gathering.',
    tags: 'كفارة مجلس'
  },
  {
    id: 'd_g2', cat: 'dua_gatherings', count: 1,
    ar: 'جَزَاكَ اللَّهُ خَيْرًا.',
    en: 'May Allah reward you with goodness.',
    refAr: 'أخرجه الترمذي والنسائي',
    refEn: 'At-Tirmidhi & An-Nasa\'i',
    noteAr: 'لمن صنع إليك معروفًا؛ فقد أبلغ في الثناء.',
    noteEn: 'The finest way to thank someone who did you a favor.',
    tags: 'شكر معروف مجلس'
  },
  {
    id: 'd_g3', cat: 'dua_gatherings', count: 1,
    ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.',
    en: 'Peace, Allah\'s mercy, and His blessings be upon you.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'إفشاء السلام عند الدخول والانصراف.',
    noteEn: 'Greeting upon entering and leaving a gathering.',
    tags: 'سلام مجلس'
  },
  {
    id: 'd_g4', cat: 'dua_gatherings', count: 1,
    ar: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا.',
    en: 'To Allah we belong and to Him we return. O Allah, reward me in my calamity and replace it with something better.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'دعاء من أصابته مصيبة أو فقد عزيزًا.',
    noteEn: 'When struck by misfortune or loss.',
    tags: 'مصيبة صبر عزاء'
  },

  // --- 11. المنزل والمسجد (4) ---
  {
    id: 'd_hm1', cat: 'dua_home_mosque', count: 1,
    ar: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.',
    en: 'In Allah\'s name; I place my trust in Allah, and there is no power or strength except through Him.',
    refAr: 'أخرجه أبو داود والترمذي',
    refEn: 'Abu Dawud & At-Tirmidhi',
    noteAr: 'عند الخروج من المنزل؛ يقال: كُفيت ووُقيت وهُديت.',
    noteEn: 'When leaving home: you are guided, sufficed, and protected.',
    tags: 'خروج منزل بيت'
  },
  {
    id: 'd_hm2', cat: 'dua_home_mosque', count: 1,
    ar: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا، ثُمَّ لِيُسَلِّمْ عَلَى أَهْلِهِ.',
    en: 'In Allah\'s name we enter, in Allah\'s name we leave, and upon our Lord we rely; then greet those inside.',
    refAr: 'أخرجه أبو داود',
    refEn: 'Abu Dawud',
    noteAr: 'عند دخول المنزل.',
    noteEn: 'When entering the home.',
    tags: 'دخول منزل بيت'
  },
  {
    id: 'd_hm3', cat: 'dua_home_mosque', count: 1,
    ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.',
    en: 'O Allah, open for me the doors of Your mercy.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'عند دخول المسجد بالقدم اليمنى.',
    noteEn: 'When entering the mosque with the right foot.',
    tags: 'مسجد دخول'
  },
  {
    id: 'd_hm4', cat: 'dua_home_mosque', count: 1,
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.',
    en: 'O Allah, I ask You from Your bounty.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'عند الخروج من المسجد بالقدم اليسرى.',
    noteEn: 'When leaving the mosque with the left foot.',
    tags: 'مسجد خروج فضل'
  }
);

// ===================== أرشيف آيات وأدعية الرقية (يُوصل إليه عبر البحث) =====================
window.HISN_RUQYAH = [
  {
    id: 'rq1', isRuqyah: true, cat: 'ruqyah', count: 1,
    titleAr: 'سورة الفاتحة (الشافية)',
    titleEn: 'Surah Al-Fatihah (The Healer)',
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ • الرَّحْمَٰنِ الرَّحِيمِ • مَالِكِ يَوْمِ الدِّينِ • إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ • اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ • صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ.',
    en: 'The opening chapter of the Quran—praising the Lord of all worlds, seeking guidance on the straight path, and asking solely for His aid.',
    refAr: 'سورة الفاتحة · رواه البخاري ومسلم (رقية)',
    refEn: 'Surah Al-Fatihah · Bukhari & Muslim (Ruqyah)',
    noteAr: 'أعظم سورة في القرآن وهي رقية شافية بإذن الله.',
    noteEn: 'The greatest chapter of the Quran and a blessed ruqyah.',
    tags: 'رقية الرقية الشرعية الفاتحة شفاء مرض عين حسد سحر'
  },
  {
    id: 'rq2', isRuqyah: true, cat: 'ruqyah', count: 1,
    titleAr: 'آية الكرسي للرقية والتحصين',
    titleEn: 'Ayat al-Kursi (Protection)',
    ar: '﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.',
    en: 'The supreme verse affirming Allah\'s sole sovereignty, vigilance, knowledge, and effortless protection of all creation.',
    refAr: 'سورة البقرة: ٢٥٥ · رواه البخاري',
    refEn: 'Surah Al-Baqarah 2:255 · Sahih al-Bukhari',
    noteAr: 'من أعظم آيات الرقية الشرعية والحفظ من الشيطان.',
    noteEn: 'One of the strongest verses of protection in ruqyah.',
    tags: 'رقية الرقية الكرسي حفظ تحصين سحر عين'
  },
  {
    id: 'rq3', isRuqyah: true, cat: 'ruqyah', count: 1,
    titleAr: 'آية الشفاء من سورة يونس',
    titleEn: 'Verse of Healing (Yunus 10:57)',
    ar: '﴿يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُمْ مَوْعِظَةٌ مِنْ رَبِّكُمْ وَشِفَاءٌ لِمَا فِي الصُّدُورِ وَهُدًى وَرَحْمَةٌ لِلْمُؤْمِنِينَ﴾.',
    en: 'A reminder has come from your Lord—healing for what is in the hearts, guidance, and mercy for the believers.',
    refAr: 'سورة يونس: ٥٧',
    refEn: 'Surah Yunus 10:57',
    noteAr: 'من آيات الشفاء والطمأنينة في الرقية.',
    noteEn: 'Recited for tranquility and healing of the heart.',
    tags: 'رقية الرقية شفاء صدور هم قلق آيات الشفاء'
  },
  {
    id: 'rq4', isRuqyah: true, cat: 'ruqyah', count: 1,
    titleAr: 'آية الشفاء من سورة الإسراء',
    titleEn: 'Verse of Healing (Al-Isra 17:82)',
    ar: '﴿وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ﴾.',
    en: 'We send down in the Quran that which is healing and mercy for the believers.',
    refAr: 'سورة الإسراء: ٨٢',
    refEn: 'Surah Al-Isra 17:82',
    noteAr: 'من آيات الشفاء في الرقية الشرعية.',
    noteEn: 'A core verse affirming the Quran\'s healing and mercy.',
    tags: 'رقية الرقية شفاء رحمة آيات الشفاء'
  },
  {
    id: 'rq5', isRuqyah: true, cat: 'ruqyah', count: 1,
    titleAr: 'آية الشفاء من سورة فصلت',
    titleEn: 'Verse of Healing (Fussilat 41:44)',
    ar: '﴿قُلْ هُوَ لِلَّذِينَ آمَنُوا هُدًى وَشِفَاءٌ﴾.',
    en: 'Say: for those who believe, it is guidance and healing.',
    refAr: 'سورة فصلت: ٤٤',
    refEn: 'Surah Fussilat 41:44',
    noteAr: 'يُقرأ بها في الرقية للشفاء والهداية.',
    noteEn: 'Recited in ruqyah for healing and guidance.',
    tags: 'رقية الرقية شفاء هداية آيات الشفاء'
  },
  {
    id: 'rq6', isRuqyah: true, cat: 'ruqyah', count: 1,
    titleAr: 'آية السكينة وحفظ الله',
    titleEn: 'Verse of Protection (Al-Qalam 68:51)',
    ar: '﴿وَإِنْ يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ • وَمَا هُوَ إِلَّا ذِكْرٌ لِلْعَالَمِينَ﴾.',
    en: 'A reminder of Allah\'s protection when disbelievers glare in envy upon hearing the Reminder; it is purely a reminder for all worlds.',
    refAr: 'سورة القلم: ٥١-٥٢',
    refEn: 'Surah Al-Qalam 68:51-52',
    noteAr: 'يقرؤها كثير من أهل العلم مع آيات الرقية للعين والحسد.',
    noteEn: 'Commonly recited with ruqyah verses for envy and the evil eye.',
    tags: 'رقية الرقية عين حسد حفظ'
  },
  {
    id: 'rq7', isRuqyah: true, cat: 'ruqyah', count: 3,
    titleAr: 'المعوذات للرقية الشرعية',
    titleEn: 'The Three Surahs of Refuge',
    ar: 'قِرَاءَةُ سُورَةِ الْإِخْلَاصِ، وَسُورَةِ الْفَلَقِ، وَسُورَةِ النَّاسِ (ثَلَاثَ مَرَّاتٍ) مَعَ النَّفْثِ وَالْمَسْحِ.',
    en: 'Recite Al-Ikhlas, Al-Falaq, and An-Nas three times with gentle blowing into cupped hands and wiping.',
    refAr: 'رواه البخاري ومسلم',
    refEn: 'Bukhari & Muslim',
    noteAr: 'ما تعوّذ متعوّذ بمثل المعوذتين.',
    noteEn: 'Nothing compares to Al-Falaq and An-Nas for seeking refuge.',
    tags: 'رقية الرقية معوذات إخلاص فلق ناس حسد عين سحر'
  },
  {
    id: 'rq8', isRuqyah: true, cat: 'ruqyah', count: 3,
    titleAr: 'رقية جبريل الشاملة',
    titleEn: 'Comprehensive Ruqyah of Jibril',
    ar: 'بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ.',
    en: 'In Allah\'s name I perform ruqyah for you from every harm, every soul, and every envious eye; may Allah cure you.',
    refAr: 'رواه مسلم',
    refEn: 'Sahih Muslim',
    noteAr: 'دعاء رقية نبوي صحيح، ويصح قوله للنفس وللغير.',
    noteEn: 'Authentic prophetic ruqyah supplication.',
    tags: 'رقية الرقية عين حسد شفاء مرض جبريل'
  }
];

// 6 Phrases for Digital Tasbih
window.HISN_TASBIH = [
  { id: 't1', ar: 'سُبْحَانَ اللَّهِ', en: 'SubhanAllah', meaningEn: 'Glory be to Allah' },
  { id: 't2', ar: 'الْحَمْدُ لِلَّهِ', en: 'Alhamdulillah', meaningEn: 'All praise is due to Allah' },
  { id: 't3', ar: 'اللَّهُ أَكْبَرُ', en: 'Allahu Akbar', meaningEn: 'Allah is the Greatest' },
  { id: 't4', ar: 'لَا إِلَهَ إِلَّا اللَّهُ', en: 'La ilaha illallah', meaningEn: 'None is worthy of worship but Allah' },
  { id: 't5', ar: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ', en: 'Astaghfirullah al-\'Azim', meaningEn: 'I seek Allah\'s forgiveness' },
  { id: 't6', ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', en: 'Allahumma salli wa sallim \'ala nabiyyina Muhammad', meaningEn: 'Peace & blessings upon Prophet Muhammad' }
];
