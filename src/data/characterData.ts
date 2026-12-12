export type OutfitId = 'lsbd' | 'iaa';

export interface CharacterAngle {
  id: string;
  label: string;
  shortLabel: string;
  degrees: number;
  src: string;
  description: string;
}

export interface OutfitDefinition {
  id: OutfitId;
  buttonLabel: string;
  fullName: string;
  departmentAr: string;
  summary: string;
  details: string[];
  angles: CharacterAngle[];
}

export const OUTFITS: Record<OutfitId, OutfitDefinition> = {
  lsbd: {
    id: 'lsbd',
    buttonLabel: 'L.S.B.D',
    fullName: 'Los Santos Police Department (LSPD)',
    departmentAr: 'الزي العسكري الرسمي · LSPD',
    summary: 'البدلة العسكرية الكاملة لقطاع الشرطة مع الشارة الرسمية، كاميرا الصدر، وحزام التجهيزات التكتيكي.',
    details: [
      'قميص شرطي كحلي بأكمام قصيرة ورتب الأكتاف',
      'كاميرا ميدانية مثبتة على الصدر مع الشارة الرسمية',
      'حزام تكتيكي متكامل (صاعق كهربائي، جهاز اتصال، ومعدات)',
      'بنطال كارغو كحلي وحذاء قتالي أسود'
    ],
    angles: [
      {
        id: 'lsbd-front',
        label: 'الجهة الأمامية',
        shortLabel: 'أمامي',
        degrees: 0,
        src: '/assets/aistudio/image_71c92b54.png',
        description: 'الصورة الأساسية للشخصية بالزي العسكري الكامل'
      },
      {
        id: 'lsbd-back',
        label: 'الجهة الخلفية',
        shortLabel: 'خلفي',
        degrees: 180,
        src: '/src/assets/images/lspd_back_1797010049812.jpg',
        description: 'المظهر الخلفي لزي LSPD وشعار الشرطة والتجهيزات'
      }
    ]
  },
  iaa: {
    id: 'iaa',
    buttonLabel: 'I.A.A',
    fullName: 'International Affairs Agency (IAA)',
    departmentAr: 'زي قطاع الاستخبارات · IAA',
    summary: 'الزي التكتيكي السري لعملاء IAA بالسترة الجلدية السوداء وشعار IAA الأصفر في الأمام والخلف والقبعة واللثام.',
    details: [
      'قبعة سوداء مطبوع عليها شعار IAA باللون الأصفر',
      'نظارة داكنة ولثام جمجمة تكتيكي للعمل الميداني والتخفي',
      'سترة جلدية سوداء بشعار IAA على الصدر والظهر',
      'قفازات تكتيكية، بنطال أسود، وحذاء ميداني'
    ],
    angles: [
      {
        id: 'iaa-front',
        label: 'الجهة الأمامية',
        shortLabel: 'أمامي',
        degrees: 0,
        src: '/assets/aistudio/image_64ac8223.png',
        description: 'الواجهة الأمامية الكاملة: قبعة IAA، السترة الجلدية السوداء، وشعار الصدر'
      },
      {
        id: 'iaa-quarter-front',
        label: 'الزاوية الأمامية الجانبية',
        shortLabel: 'أمامي جانبي',
        degrees: 45,
        src: '/src/assets/images/iaa_quarter_front_1797010047981.jpg',
        description: 'زاوية 45 درجة تبرز السترة المفتوحة والدرع الصدري IAA'
      },
      {
        id: 'iaa-side-left',
        label: 'الجهة الجانبية اليسرى',
        shortLabel: 'جانبي يسار',
        degrees: 90,
        src: '/src/assets/images/iaa_side_left_1797010052302.jpg',
        description: 'المنظور الجانبي الأيسر الكامل للسترة والقبعة'
      },
      {
        id: 'iaa-back',
        label: 'الجهة الخلفية',
        shortLabel: 'خلفي',
        degrees: 180,
        src: '/src/assets/images/iaa_back_1797010049917.jpg',
        description: 'الظهر الكامل مع شعار IAA الأصفر العريض على الأكتاف'
      },
      {
        id: 'iaa-side-right',
        label: 'الجهة الجانبية اليمنى',
        shortLabel: 'جانبي يمين',
        degrees: 235,
        src: '/src/assets/images/iaa_side_right_1797010048627.jpg',
        description: 'المنظور الجانبي الخلفي الأيمن مع وضوح شعار الظهر واللثام'
      }
    ]
  }
};

export interface DossierPage {
  title: string;
  heading: string;
  subtitle: string;
  paragraphs?: { label: string; text: string }[];
  info?: { label: string; value: string }[];
  bars?: { label: string; value: number }[];
  cards?: { title: string; subtitle: string; items: string[]; full?: boolean }[];
  singleCol?: boolean;
}

export const DOSSIER_PAGES: DossierPage[] = [
  {
    title: 'ملف المتقدم',
    heading: 'مساعد بن عبدالله',
    subtitle: 'مقدّم لقطاع الاستخبارات IAA',
    paragraphs: [
      {
        label: 'الهدف الوظيفي',
        text: 'الانضمام إلى قطاع الاستخبارات IAA وخدمة الوطن وحماية المواطنين، مستنداً إلى خبرة عسكرية تزيد عن ست سنوات في LSPD، وإجادة للتحقيق، وقدرة على العمل الميداني والمكتبي، وإلى مهارة التخفي والاندماج بين العناصر الإجرامية لجمع المعلومات بدقة وسرية.'
      },
      {
        label: 'نبذة',
        text: 'عنصر ذو خلفية عسكرية، خدمت في LSPD لأكثر من ست سنوات، وأجيد التحقيق بحكم عملي مع جهاد الأطرش، وأجمع بين الخبرة الميدانية والمكتبية وإعداد التقارير، وأتميّز بالتخفي والاندماج بين العناصر الإجرامية، وهدفي خدمة الوطن وحماية المواطنين.'
      }
    ],
    info: [
      { label: 'العمر', value: '24 سنة' },
      { label: 'المدينة', value: 'لوس سانتوس' },
      { label: 'الخدمة في LSPD', value: 'أكثر من 6 سنوات' }
    ],
    bars: [
      { label: 'التخفي والاندماج', value: 95 },
      { label: 'التحقيق', value: 92 },
      { label: 'كتابة التقارير', value: 90 },
      { label: 'العمل الميداني', value: 90 },
      { label: 'العمل المكتبي', value: 85 }
    ]
  },
  {
    title: 'الخبرات العملية',
    heading: 'الخبرات العملية',
    subtitle: 'عسكري سابق في LSPD لأكثر من 6 سنوات',
    singleCol: true,
    cards: [
      {
        title: 'الخدمة في القطاعات العسكرية',
        subtitle: 'عسكري سابق في LSPD · أكثر من 6 سنوات',
        items: [
          'خدمة متواصلة في LSPD لأكثر من ست سنوات.',
          'تنفيذ المهام وفق الأوامر والتعليمات بانضباط عالٍ.',
          'الالتزام بالسرية التامة والعمل ضمن فريق منظّم.'
        ]
      },
      {
        title: 'الخبرة في التحقيق',
        subtitle: 'العمل مع جهاد الأطرش',
        items: [
          'إجادة التحقيق واستجواب المشتبه بهم بحكم العمل مع جهاد الأطرش.',
          'ربط الأدلة والمعلومات للوصول إلى الحقيقة وتوثيق مجريات التحقيق.'
        ]
      },
      {
        title: 'الخبرة الميدانية',
        subtitle: 'عمل ميداني · رصد ومتابعة',
        items: [
          'التخفي والاندماج بين المجرمين وجمع المعلومات من الميدان.',
          'رصد التحركات المشبوهة ورفع المعلومات بدقة وسرعة.'
        ]
      },
      {
        title: 'الخبرة المكتبية وإعداد التقارير',
        subtitle: 'عمل مكتبي · تحليل وتوثيق',
        items: [
          'كتابة التقارير المنظّمة والواضحة ورفعها للجهات المختصة.',
          'تنظيم الملفات والمعلومات وحفظها بسرية.'
        ]
      }
    ]
  },
  {
    title: 'المهارات',
    heading: 'المهارات',
    subtitle: 'ميدانية · تكتيكية · تقنية · إدارية وشخصية',
    cards: [
      {
        title: 'المهارات الأساسية',
        subtitle: '',
        full: true,
        items: [
          'التخفي والاندماج',
          'التحقيق',
          'كتابة التقارير',
          'العمل المكتبي',
          'جمع المعلومات',
          'العمل الميداني',
          'الانضباط والسرية'
        ]
      },
      {
        title: 'مهارات ميدانية',
        subtitle: '',
        items: [
          'تنفيذ الدوريات والكمائن والسيطرة على موقع الحدث',
          'الاقتحام والتعامل مع المباني والمواقع المغلقة',
          'الاندساس والعمل متخفي بين العصابات والمجرمين'
        ]
      },
      {
        title: 'مهارات تكتيكية',
        subtitle: '',
        items: [
          'اتخاذ القرار السريع تحت الضغط',
          'قيادة الفريق وتوزيع الأدوار في العملية',
          'التفاوض والتعامل مع الرهائن'
        ]
      },
      {
        title: 'مهارات تقنية',
        subtitle: '',
        items: [
          'التعامل الآمن مع الأسلحة والالتزام بقواعد الاشتباك',
          'القيادة التكتيكية والمطاردات',
          'الاتصال اللاسلكي والتبليغ الدقيق بالأكواد',
          'الإسعافات الأولية في الميدان'
        ]
      },
      {
        title: 'مهارات إدارية وشخصية',
        subtitle: '',
        items: [
          'كتابة التقارير وتوثيق الأدلة والبلاغات',
          'الانضباط والولاء وطاعة الأوامر',
          'العمل بروح الفريق وحفظ سرية المعلومات'
        ]
      }
    ]
  },
  {
    title: 'الونقات',
    heading: 'الونقات',
    subtitle: '3 ونقات تخصصية',
    cards: [
      { title: 'التفاوض', subtitle: 'Negotiation', items: ['التفاوض والتعامل مع الرهائن.'] },
      { title: 'هلي', subtitle: 'Heli', items: ['العمل ضمن وحدة الطيران ودعم الميدان.'] },
      { title: 'الدسباش', subtitle: 'Dispatch', items: ['الاتصال اللاسلكي وتوجيه الدوريات والتبليغ بالأكواد.'] }
    ]
  },
  {
    title: 'لماذا IAA؟',
    heading: 'لماذا IAA؟',
    subtitle: 'رسالة المتقدم',
    paragraphs: [
      {
        label: '',
        text: 'أؤمن بأن حماية المواطنين تبدأ من المعلومة الدقيقة في الوقت المناسب، وأسعى لأن أكون عنصراً موثوقاً داخل القطاع يخدم الوطن بإخلاص وانضباط.'
      }
    ]
  }
];
