import type { L } from './types';

export const brand = {
  name: 'Quick Era Developments',
  groupName: 'Kuwait Era Group',
  endorsement: { ar: 'إحدى شركات مجموعة كويت إيرا', en: 'A Kuwait Era Group Company' } as L,
  hotline: '17988',
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '201000000000',
};

export const offices = [
  {
    id: 'new-cairo',
    name: { ar: 'المقر الرئيسي — القاهرة الجديدة', en: 'Corporate Headquarters — New Cairo' } as L,
    address: {
      ar: 'مكتب 410، مبنى ساوث جيت، 335 شارع التسعين الجنوبي، القاهرة الجديدة، القاهرة، مصر',
      en: 'Office 410, Southgate Building, 335 South Teseen Street, New Cairo, Cairo, Egypt',
    } as L,
  },
  {
    id: 'october-gardens',
    name: { ar: 'مكتب حدائق أكتوبر', en: 'October Gardens Office' } as L,
    address: {
      ar: 'مكتب AD7، إيتاليان سكوير مول، طريق الحي الإيطالي، حدائق أكتوبر، الجيزة، مصر',
      en: 'Office AD7, Italian Square Mall, Italian District Road, October Gardens, Giza, Egypt',
    } as L,
  },
];

export const social = [
  { id: 'facebook', label: 'Facebook', href: '#' },
  { id: 'instagram', label: 'Instagram', href: '#' },
  { id: 'linkedin', label: 'LinkedIn', href: '#' },
  { id: 'youtube', label: 'YouTube', href: '#' },
]; // TODO: client to supply real URLs

export const nav = [
  { id: 'home', to: '/', label: { ar: 'الرئيسية', en: 'Home' } as L },
  { id: 'story', to: '/our-story', label: { ar: 'من نحن', en: 'Our Story' } as L },
  { id: 'projects', to: '/projects', label: { ar: 'المشروعات', en: 'Projects' } as L, dropdown: true },
  { id: 'eservices', to: '/e-services', label: { ar: 'الخدمات الإلكترونية', en: 'E-Services' } as L },
  { id: 'brokers', to: '/broker-relations', label: { ar: 'علاقات الوسطاء', en: 'Broker Relations' } as L },
  { id: 'media', to: '/media-room', label: { ar: 'المركز الإعلامي', en: 'Media Room' } as L },
  { id: 'contact', to: '/contact', label: { ar: 'تواصل معنا', en: 'Contact Us' } as L },
];

/** Shared UI strings. Add new keys here; reference as t(ui.key). */
export const ui = {
  register: { ar: 'سجّل الآن', en: 'Register' } as L,
  enquire: { ar: 'استفسر الآن', en: 'Enquire' } as L,
  explore: { ar: 'استكشف', en: 'Explore' } as L,
  exploreProjects: { ar: 'استكشف المشروعات', en: 'Explore projects' } as L,
  readStory: { ar: 'اقرأ قصتنا', en: 'Read our story' } as L,
  projects: { ar: 'المشروعات', en: 'Projects' } as L,
  location: { ar: 'الموقع', en: 'Location' } as L,
  hotline: { ar: 'الخط الساخن', en: 'Client hotline' } as L,
  offices: { ar: 'مكاتبنا', en: 'Our offices' } as L,
  companies: { ar: 'شركات المجموعة', en: 'Group companies' } as L,
  visitSite: { ar: 'زيارة الموقع', en: 'Visit website' } as L,
  comingSoon: { ar: 'هذه الصفحة قيد الإعداد', en: 'This page is being prepared' } as L,
  comingSoonBody: { ar: 'سيتم إضافة المحتوى قريبًا.', en: 'Content will be added soon.' } as L,
  contentPending: { ar: 'المحتوى قيد الإعداد', en: 'Content to be added' } as L,
  notFound: { ar: 'الصفحة غير موجودة', en: 'Page not found' } as L,
  backHome: { ar: 'العودة للرئيسية', en: 'Back to home' } as L,
  whatsapp: { ar: 'تواصل عبر واتساب', en: 'Chat on WhatsApp' } as L,
  close: { ar: 'إغلاق', en: 'Close' } as L,
  rights: { ar: 'جميع الحقوق محفوظة', en: 'All rights reserved' } as L,
  privacy: { ar: 'سياسة الخصوصية', en: 'Privacy policy' } as L,
  form: {
    title: { ar: 'سجّل اهتمامك', en: 'Register your interest' } as L,
    intro: { ar: 'اترك بياناتك وسيتواصل معك فريقنا.', en: 'Leave your details and our team will contact you.' } as L,
    name: { ar: 'الاسم الكامل', en: 'Full name' } as L,
    phone: { ar: 'رقم الهاتف', en: 'Phone number' } as L,
    email: { ar: 'البريد الإلكتروني (اختياري)', en: 'Email (optional)' } as L,
    interest: { ar: 'مهتم بـ', en: 'Interested in' } as L,
    commercial: { ar: 'وحدات تجارية', en: 'Commercial units' } as L,
    medical: { ar: 'وحدات طبية', en: 'Medical units' } as L,
    other: { ar: 'أخرى', en: 'Other' } as L,
    message: { ar: 'رسالتك (اختياري)', en: 'Message (optional)' } as L,
    submit: { ar: 'إرسال', en: 'Send' } as L,
    sending: { ar: 'جارٍ الإرسال…', en: 'Sending…' } as L,
    errName: { ar: 'يرجى إدخال الاسم الكامل.', en: 'Please enter your full name.' } as L,
    errPhone: { ar: 'يرجى إدخال رقم هاتف صحيح.', en: 'Please enter a valid phone number.' } as L,
    errEmail: { ar: 'يرجى إدخال بريد إلكتروني صحيح.', en: 'Please enter a valid email address.' } as L,
    errSend: { ar: 'تعذّر الإرسال. حاول مرة أخرى.', en: 'We could not send your details. Please try again.' } as L,
    okTitle: { ar: 'تم استلام بياناتك', en: 'Details received' } as L,
    okBody: { ar: 'سيتواصل معك فريقنا قريبًا.', en: 'Our team will be in touch shortly.' } as L,
  },
};

export const home = {
  heroTitle: { ar: 'تطوير هادف، يستند إلى الخبرة.', en: 'Purposeful development, built on experience.' } as L,
  heroBody: {
    ar: 'وجهات متعددة الاستخدامات تجمع بين الأنشطة التجارية والإدارية والطبية، في القاهرة الجديدة وحدائق أكتوبر.',
    en: 'Mixed-use destinations bringing together commercial, administrative and medical activity, in New Cairo and October Gardens.',
  } as L,
  introTitle: { ar: 'كل بداية تحمل إرثًا من الخبرة، وكل خطوة نحو المستقبل تبدأ برؤية واضحة.', en: 'Every beginning carries a legacy of experience, and every step forward starts with a clear vision.' } as L,
  heritageTitle: { ar: 'ثلاثون عامًا من الخبرة', en: 'Thirty years of experience' } as L,
  ctaTitle: { ar: 'ابدأ رحلتك مع إيرا', en: 'Start your journey with Era' } as L,
  ctaBody: { ar: 'سجّل اهتمامك وسيعرض عليك فريقنا الوحدات المتاحة.', en: 'Register your interest and our team will walk you through the available units.' } as L,
};

export const about = {
  title: { ar: 'من نحن', en: 'Who we are' } as L,
  lead: {
    ar: 'كل بداية تحمل إرثًا من الخبرة، وكل خطوة نحو المستقبل تبدأ برؤية واضحة.',
    en: 'Every beginning carries a legacy of experience, and every step toward the future starts with a clear vision.',
  } as L,
  paragraphs: [
    {
      ar: 'في عالم يتطور باستمرار، نؤمن بأن قيمة التطوير العقاري لا تكمن فقط في إنشاء المباني، بل في فهم ما يجعل المكان وجهة ذات معنى؛ مكانًا يستجيب لاحتياجات السوق، ويحتضن تطلعات الأعمال، ويخلق فرصًا حقيقية للنمو.',
      en: 'In a constantly evolving world, we believe the value of real estate development lies not only in constructing buildings, but in understanding what makes a place a meaningful destination: one that responds to market needs, embraces business aspirations and creates real opportunities for growth.',
    },
    {
      ar: 'جاءت Quick Era Developments لتتبنى رؤية في التطوير العقاري تستند إلى الخبرة، ويقودها فهم السوق، ويحدد مسارها هدف واضح نحو خلق قيمة تمتد إلى المستقبل.',
      en: 'Quick Era Developments was founded on a vision of real estate development that draws on experience, is led by market understanding, and is directed by a clear purpose: creating value that extends into the future.',
    },
    {
      ar: 'نرى أن كل مشروع يبدأ قبل أن تتشكل ملامحه على أرض الواقع؛ يبدأ بقراءة الموقع، وفهم محيطه، والتعرف على احتياجات من سيستخدمونه، واستيعاب الفرص التي يمكن أن يتيحها.',
      en: 'We see every project as beginning before it takes shape on the ground: by reading the site, understanding its surroundings, learning the needs of the people who will use it and recognising the opportunities it can offer.',
    },
  ] as L[],
  motto: { ar: 'الخبرة ترسم نهجنا. والهدف يوجّه تطويرنا. والأدلة تبني الثقة.', en: 'Experience shapes our approach. Purpose guides our development. Proof builds trust.' } as L,
};

export const founder = {
  name: { ar: 'محمود حسين', en: 'Mahmoud Hussein' } as L, // PDF signature reads "محمود شحيش" — confirm spelling with client
  role: { ar: 'مؤسس ورئيس مجلس إدارة مجموعة كويت إيرا والشركات التابعة لها', en: 'Founder & Chairman, Kuwait Era Group and its affiliated companies' } as L,
  title: { ar: 'كلمة المؤسس ورئيس مجلس الإدارة', en: "Founder & Chairman's Message" } as L,
  headline: { ar: 'ثلاثون عامًا من الخبرة شكّلت مسيرتنا، والثقة التي بنيناها مع عملائنا ترسم ملامح مستقبلنا.', en: 'Thirty years of experience shaped our journey, and the trust we built with our clients shapes our future.' } as L,
  paragraphs: [
    {
      ar: 'منذ تأسيس Kuwait Era Group، كان طموحي أن أبني منظومة أعمال تستند إلى الخبرة، وتقوم على تنوع التخصصات، وتؤمن بأن لكل مجال متطلباته، ولكل مرحلة من مراحل العمل مسؤولياتها.',
      en: 'Since founding Kuwait Era Group, my ambition has been to build a business ecosystem grounded in experience and diversity of expertise, one that believes every field has its requirements and every stage of work its responsibilities.',
    },
    {
      ar: 'وأؤمن بأن القيمة الحقيقية لأي مؤسسة لا تكمن في تنوع أنشطتها فحسب، بل في الأشخاص الذين يقفون وراءها، وما يحملونه من معرفة وخبرة وإخلاص في العمل.',
      en: 'I believe the true value of any institution lies not only in the range of its activities, but in the people behind it, and the knowledge, experience and dedication they bring to their work.',
    },
    {
      ar: 'واليوم، تمثل Quick Era Developments امتدادًا جديدًا لهذه المسيرة، وخطوة نحو مجال التطوير العقاري في جمهورية مصر العربية. وقد تأسست كعلامة مؤسسية مستقلة بهوية ورؤية خاصتين، تنطلق بمنظور معاصر يركز على فهم السوق، والتخطيط الهادف، وتطوير وجهات تستجيب لاحتياجات الأفراد والأعمال.',
      en: 'Today, Quick Era Developments is a new extension of this journey and a step into real estate development in the Arab Republic of Egypt. It was established as an independent institutional brand with its own identity and vision, taking a contemporary view centred on market understanding, purposeful planning and destinations that respond to the needs of individuals and businesses.',
    },
    {
      ar: 'فالخبرة تمنحنا منظورنا، والأشخاص يصنعون إنجازاتنا، وثقة عملائنا تظل مسؤوليتنا، والطموح يفتح أمامنا آفاقًا جديدة نمضي إليها بوعي وهدف واضح.',
      en: 'Experience gives us perspective, people create our achievements, our clients’ trust remains our responsibility, and ambition opens new horizons that we approach with awareness and a clear purpose.',
    },
  ] as L[],
};

export const vision = {
  title: { ar: 'رؤيتنا', en: 'Our vision' } as L,
  headline: { ar: 'أن نصبح شركة تطوير عقاري تحظى بالثقة في السوق المصري، من خلال إنشاء وجهات هادفة تسهم في تحقيق قيمة مستدامة.', en: 'To become a trusted real estate developer in the Egyptian market by creating purposeful destinations that contribute to sustainable value.' } as L,
};
export const mission = {
  title: { ar: 'رسالتنا', en: 'Our mission' } as L,
  headline: { ar: 'تطوير وجهات عقارية هادفة، من خلال الجمع بين الفكر المستنير، وفهم السوق، والالتزام بتحقيق قيمة مستدامة.', en: 'To develop purposeful real estate destinations by combining informed thinking, market understanding and a commitment to sustainable value.' } as L,
};
export const philosophy = {
  title: { ar: 'فلسفتنا في التطوير', en: 'Our development philosophy' } as L,
  headline: { ar: 'تطوير هادف، يستند إلى الخبرة.', en: 'Purposeful development, built on experience.' } as L,
  body: {
    ar: 'فنحن لا ننظر إلى المشروع باعتباره مجرد مساحة تُطوَّر، بل باعتباره مكانًا ينبغي أن تكون لكل عنصر فيه وظيفة، ولكل قرار فيه مبررات، ولكل وجهة دور واضح ضمن محيطها والسوق الذي تخدمه.',
    en: 'We do not view a project as merely a space to be developed, but as a place where every element should have a function, every decision a reason, and every destination a clear role within its surroundings and the market it serves.',
  } as L,
};

export const values: { id: string; title: L; body: L }[] = [
  { id: 'experience', title: { ar: 'الخبرة برؤية أوسع', en: 'Experience with broader vision' }, body: { ar: 'نتعلم من خبراتنا، ونستخلص منها منظورًا أعمق يساعدنا على قراءة المواقف بصورة أكثر شمولًا، واتخاذ قرارات أكثر وعيًا واستنارة.', en: 'We learn from our experience and draw from it a deeper perspective that helps us read situations more fully and make more informed, considered decisions.' } },
  { id: 'progress', title: { ar: 'التقدم الهادف', en: 'Purposeful progress' }, body: { ar: 'نؤمن بأن التقدم الحقيقي يبدأ بوضوح الغاية. لذلك، نمضي بخطوات مدروسة، تستند إلى أهداف واضحة وتوجه يحدد قيمة كل خطوة وأثرها.', en: 'We believe real progress begins with clarity of purpose. We move in considered steps, guided by clear goals and a direction that defines the value and impact of each one.' } },
  { id: 'integrity', title: { ar: 'النزاهة والمسؤولية', en: 'Integrity and responsibility' }, body: { ar: 'نعتبر النزاهة أساس التعاملات، والمسؤولية التزامًا تجاه ما نتعهد به، ونعمل على أن تنعكس هذه المبادئ في قراراتنا وعلاقاتنا وطريقة الوفاء بالتزاماتنا.', en: 'We treat integrity as the foundation of every dealing and responsibility as a commitment to what we promise, and we work to reflect both in our decisions, relationships and the way we meet our obligations.' } },
  { id: 'market', title: { ar: 'فهم السوق', en: 'Market understanding' }, body: { ar: 'نؤمن بأن التطوير الهادف يبدأ بفهم السوق الذي نعمل فيه، واحتياجاته، وطبيعة الفرص التي يقدمها.', en: 'We believe purposeful development begins with understanding the market we work in, its needs and the nature of the opportunities it offers.' } },
  { id: 'long-term', title: { ar: 'القيمة طويلة الأمد', en: 'Long-term value' }, body: { ar: 'نتطلع إلى ما يتجاوز النتائج الآنية، ونضع في اعتبارنا الأثر الذي يمكن أن تتركه قراراتنا ومشروعاتنا بمرور الوقت.', en: 'We look beyond immediate results and consider the impact our decisions and projects can have over time, placing sustainable value at the centre of our long-term direction.' } },
];

export interface Subsidiary {
  id: 'kuwait-era' | 'hopes-international' | 'center-claimer' | 'quick-era';
  name: string;
  founded?: number;
  domain?: string; // undefined = existing domain TBC
  role: L;
  description: L;
}
export const group = {
  name: 'Kuwait Era Group',
  domain: 'kuwaiteragroup.com',
  years: 30,
  heritageTitle: { ar: 'جذورنا المؤسسية', en: 'Our institutional roots' } as L,
  heritageBody: {
    ar: 'تأتي Quick Era Developments كعلامة مؤسسية مستقلة ضمن منظومة الأعمال الأوسع لمجموعة Kuwait Era Group، مستندةً إلى خلفية راسخة تشكلت عبر سنوات من العمل في المقاولات، والخدمات الصناعية، والأعمال الإنشائية، والتشطيبات، والاستشارات الهندسية والتعاقدية.',
    en: 'Quick Era Developments is an independent institutional brand within the wider ecosystem of Kuwait Era Group, grounded in a solid background built over years of work in contracting, industrial services, construction, finishing, and engineering and contractual consultancy.',
  } as L,
  subsidiaries: [
    { id: 'kuwait-era', name: 'Kuwait Era', founded: 1996, domain: 'kuwaitera.com', role: { ar: 'الإنشاءات والخدمات الصناعية', en: 'Construction & industrial services' }, description: { ar: 'تأسست في دولة الكويت عام 1996 (المعروفة سابقًا باسم Best Crane)، وتعمل في الإنشاءات والخدمات الصناعية والهندسة وتوريد المعدات والخدمات اللوجستية لقطاعات النفط والغاز والبتروكيماويات والبنية التحتية.', en: 'Established in Kuwait in 1996 (formerly Best Crane), working in construction, industrial services, engineering, equipment supply and logistics for the oil and gas, petrochemicals and infrastructure sectors.' } },
    { id: 'hopes-international', name: 'Hopes International', founded: 1999, role: { ar: 'تنفيذ المباني والتشطيبات', en: 'Building works & finishing' }, description: { ar: 'تأسست في دولة الكويت عام 1999، وتخصصت في المقاولات العامة وإنشاء المباني والتشطيبات والعزل المائي والخدمات الفنية المتخصصة للمباني.', en: 'Established in Kuwait in 1999, specialising in general contracting, building construction, finishing, waterproofing and specialist technical services for buildings.' } },
    { id: 'center-claimer', name: 'Center Claimer', domain: 'centerclaimer.org', role: { ar: 'الاستشارات الهندسية والتعاقدية', en: 'Engineering & contractual consultancy' }, description: { ar: 'تقدم استشارات فنية وإدارية واقتصادية وهندسية وتعاقدية، مع تركيز على العقود والتكاليف والمطالبات وإدارة المشروعات.', en: 'Provides technical, managerial, economic, engineering and contractual consultancy, focused on contracts, costs, claims and project management.' } },
    { id: 'quick-era', name: 'Quick Era Developments', domain: 'quickeradevelopments.com', role: { ar: 'التطوير العقاري في مصر', en: 'Real estate development in Egypt' }, description: { ar: 'علامة مستقلة للتطوير العقاري في مصر، تقدم وجهات متعددة الاستخدامات تجمع الأنشطة التجارية والإدارية والطبية.', en: 'An independent real estate development brand in Egypt, delivering mixed-use destinations that combine commercial, administrative and medical activity.' } },
  ] as Subsidiary[],
};
