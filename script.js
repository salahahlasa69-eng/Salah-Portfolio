<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const backTop = document.getElementById('backTop');
  const typed = document.querySelector('.typed');
  const avatarWrap = document.getElementById('avatarWrap');

  // ---------- Translations ----------
  const T = {
    en: {
      'meta.title': 'Salah Ihlasa | Web Developer',
      'lang.toggle': 'عربي',
      'theme.label': 'Switch theme',
      'skip': 'Skip to content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.services': 'Services',
      'nav.work': 'Work',
      'nav.contact': 'Contact',
      'nav.cta': "Let's Talk",
      'hero.badge': 'Available for freelance & junior roles',
      'hero.title': "Hi, I'm <span class=\"gradient-text\">Salah Al-den Ihlasa</span>",
      'hero.roles': ['Frontend Developer', 'Web Developer', 'PHP & MySQL Developer'],
      'hero.text': 'I build responsive, clean and interactive websites with HTML, CSS and JavaScript — and connect real projects to PHP and MySQL when they need a backend.',
      'hero.cta1': 'Get in Touch',
      'hero.cta2': 'View My Work',
      'hero.card1': 'Clean Code',
      'hero.card2': 'Responsive',
      'hero.scroll': 'Scroll to explore',
      'hero.avatarAlt': 'Salah Ihlasa profile image',
      'about.tag': 'About Me',
      'about.title': 'Get to Know <span class="gradient-text">Me</span>',
      'about.desc': 'A developer who enjoys clean interfaces, practical code and a smooth experience on every screen.',
      'about.h3': 'Turning ideas into real <span class="gradient-text">web experiences.</span>',
      'about.p1': "I'm Salah Ihlasa, a web developer focused on frontend development with a growing backend skill set in PHP and MySQL. I enjoy taking an idea from a simple sketch to a responsive, working website.",
      'about.p2': 'My current toolbox includes HTML5, CSS3, JavaScript, Bootstrap, PHP, MySQL, Git and GitHub. I also build course projects and small real-world systems to strengthen my development skills.',
      'about.c1': 'Clean, organized code',
      'about.c2': 'Responsive on every screen',
      'about.c3': 'Semantic, accessible HTML',
      'about.c4': 'Learn fast and improve continuously',
      'about.contact': 'Contact Me',
      'about.cv': 'Download CV',
      'info.title': 'Personal Info',
      'info.name': 'Name',
      'info.nameV': 'Salah Al-den Ihlasa',
      'info.role': 'Role',
      'info.roleV': 'Web & Frontend Developer',
      'info.focus': 'Focus',
      'info.focusV': 'Front + Back PHP',
      'info.languages': 'Languages',
      'info.languagesV': 'Arabic, English',
      'info.goal': 'Goal',
      'info.goalV': 'Job / Freelance',
      'info.learning': 'Learning',
      'info.learningV': '3–4 hours / day',
      'edu.title': 'Education',
      'edu.track': 'Current Learning Track',
      'edu.trackV': 'Web Design & Development',
      'edu.desc': 'Interfaces, C#, Web Databases, JavaScript, Bootstrap, PHP & OOP.',
      'mini.title': 'Build • Learn • Create',
      'mini.sub': 'One project at a time.',
      'skills.tag': 'Skills',
      'skills.title': 'My Technical <span class="gradient-text">Skills</span>',
      'skills.desc': 'The tools and technologies I use to build, style and publish web projects.',
      'skills.front': 'Front-End',
      'skills.back': 'Back-End & Tools',
      'skills.responsive': 'Responsive Design',
      'tool.responsive': 'Responsive',
      'services.tag': 'Services',
      'services.title': 'How Can I <span class="gradient-text">Help You?</span>',
      'services.desc': 'Web services focused on clear UI, responsive layouts and practical functionality.',
      'srv1.t': 'Website Development',
      'srv1.p': 'Responsive business, portfolio and landing pages built with clean HTML, CSS and JavaScript.',
      'srv2.t': 'Design to Code',
      'srv2.p': 'Turning a visual design into a real page with accurate spacing, hierarchy and responsive behavior.',
      'srv3.t': 'Responsive Design',
      'srv3.p': 'Layouts that adapt smoothly to phones, tablets, laptops and large screens.',
      'srv4.t': 'PHP & MySQL Pages',
      'srv4.p': 'Forms, authentication pages and simple dashboards connected to databases with PHP.',
      'srv5.t': 'Interactive UI',
      'srv5.p': 'Useful JavaScript interactions, scroll reveals, filters, menus, typing effects and UI feedback.',
      'srv6.t': 'Speed & SEO Basics',
      'srv6.p': 'Semantic HTML, clean structure, lighter pages and useful metadata for search visibility.',
      'projects.tag': 'Portfolio',
      'projects.title': "Projects I've <span class=\"gradient-text\">Built</span>",
      'projects.desc': 'A selection of academic and personal web projects.',
      'filter.all': 'All',
      'filter.web': 'Websites',
      'filter.dash': 'Dashboards',
      'filter.apps': 'Web Apps',
      'filter.sys': 'Systems',
      'badge.web': 'Website',
      'badge.dash': 'Dashboard',
      'badge.sys': 'System',
      'proj1.alt': 'SmileCare project preview',
      'proj1.p': 'Dental appointment website with service selection, booking form and database connection.',
      'proj2.alt': 'Smart City dashboard preview',
      'proj2.t': 'Smart City System',
      'proj2.p': 'Management dashboard concept for students, supervisors, reports, visits and system data.',
      'proj3.alt': 'Employee management dashboard preview',
      'proj3.t': 'Rihal Shoes',
      'proj3.p': 'Employee dashboard with add, list, edit, delete and search interactions built around PHP sessions.',
      'proj4.alt': 'Family census system preview',
      'proj4.t': 'Family Census System',
      'proj4.p': 'Manage families and individuals: add, edit and delete, with filters by age, gender, disability and school, and separate permissions for the admin and the family head.',
      'proj.demo': 'Live Demo',
      'proj.preview': 'Preview',
      'projects.empty': 'No projects in this category yet — more are coming soon.',
      'contact.tag': 'Contact',
      'contact.title': "Let's Build Your Next <span class=\"gradient-text\">Project</span>",
      'contact.desc': "Have an idea, a project or a job opportunity? Send a message and I'll get back to you.",
      'contact.helloTitle': "Let's talk 👋",
      'contact.helloText': 'Whether it is a new project, a question or just a hello, you can reach me through these channels.',
      'contact.email': 'Email',
      'contact.phone': 'WhatsApp / Phone',
      'contact.location': 'Location',
      'contact.locationV': 'Gaza, Palestine',
      'form.name': 'Full Name',
      'form.namePh': 'Your name',
      'form.email': 'Email',
      'form.subject': 'Subject',
      'form.subjectPh': 'What is this about?',
      'form.message': 'Message',
      'form.messagePh': 'Tell me about your project...',
      'form.send': 'Send Message',
      'form.note': 'First submission? Confirm the activation email sent by FormSubmit to the recipient address.',
      'footer.role': 'Web & Frontend Developer — Gaza, Palestine',
      'footer.rights': '© <span id="year"></span> Salah Ihlasa. All rights reserved.',
      'toast.missing': 'The contact email address is missing.',
      'toast.sent': 'Sending your message through the contact form.'
    },
    ar: {
      'meta.title': ' صلاح الدين سمير احلاسة | مطوّر ويب',
      'lang.toggle': 'English',
      'theme.label': 'تبديل المظهر',
      'skip': 'تخطَّ إلى المحتوى',
      'nav.home': 'الرئيسية',
      'nav.about': 'من أنا',
      'nav.skills': 'المهارات',
      'nav.services': 'الخدمات',
      'nav.work': 'أعمالي',
      'nav.contact': 'تواصل',
      'nav.cta': 'تواصل معي',
      'hero.badge': 'متاح للعمل الحر والوظائف المبتدئة',
      'hero.title': 'مرحباً، أنا <span class="gradient-text">صلاح الدين سمير احلاسة</span>',
      'hero.roles': ['مطوّر واجهات أمامية', 'مطوّر ويب', 'مطوّر PHP و MySQL'],
      'hero.text': 'أبني مواقع متجاوبة ونظيفة وتفاعلية باستخدام HTML وCSS وJavaScript، وأربطها بـ PHP وMySQL عندما تحتاج المشاريع إلى خادم خلفي.',
      'hero.cta1': 'ابدأ التواصل',
      'hero.cta2': 'شاهد أعمالي',
      'hero.card1': 'كود نظيف',
      'hero.card2': 'متجاوب',
      'hero.scroll': 'مرّر للاستكشاف',
      'hero.avatarAlt': 'صورة صلاح الدين سمير احلاسة',
      'about.tag': 'عني',
      'about.title': 'تعرّف على <span class="gradient-text">شخصي</span>',
      'about.desc': 'مطوّر يحب الواجهات النظيفة والكود العملي وتجربة سلسة على كل الشاشات.',
      'about.h3': 'أحوّل الأفكار إلى <span class="gradient-text">تجارب ويب حقيقية.</span>',
      'about.p1': 'أنا صلاح إحلاسة، مطوّر ويب أركّز على تطوير الواجهات الأمامية مع مهارات خلفية متنامية في PHP وMySQL. أستمتع بتحويل الفكرة من رسمة بسيطة إلى موقع متجاوب يعمل.',
      'about.p2': 'تشمل أدواتي الحالية HTML5 وCSS3 وJavaScript وBootstrap وPHP وMySQL وGit وGitHub. كما أبني مشاريع دراسية وأنظمة صغيرة واقعية لتقوية مهاراتي.',
      'about.c1': 'كود نظيف ومنظم',
      'about.c2': 'متجاوب على كل الشاشات',
      'about.c3': 'HTML دلالي وسهل الوصول',
      'about.c4': 'أتعلم بسرعة وأطور نفسي باستمرار',
      'about.contact': 'راسلني',
      'about.cv': 'تحميل السيرة الذاتية',
      'info.title': 'معلومات شخصية',
      'info.name': 'الاسم',
      'info.nameV': 'صلاح الدين سمير احلاسة',
      'info.role': 'الدور',
      'info.roleV': 'مطوّر ويب وواجهات أمامية',
      'info.focus': 'التخصص',
      'info.focusV': 'واجهات + PHP خلفي',
      'info.languages': 'اللغات',
      'info.languagesV': 'العربية، الإنجليزية',
      'info.goal': 'الهدف',
      'info.goalV': 'وظيفة / عمل حر',
      'info.learning': 'التعلم',
      'info.learningV': '3–4 ساعات يومياً',
      'edu.title': 'التعليم',
      'edu.track': 'المسار الدراسي الحالي',
      'edu.trackV': 'تصميم وتطوير الويب',
      'edu.desc': 'واجهات، C#، قواعد بيانات الويب، JavaScript، Bootstrap، PHP وOOP.',
      'mini.title': 'أبني • أتعلم • أبدع',
      'mini.sub': 'مشروع واحد في كل مرة.',
      'skills.tag': 'المهارات',
      'skills.title': 'مهاراتي <span class="gradient-text">التقنية</span>',
      'skills.desc': 'الأدوات والتقنيات التي أستخدمها لبناء مشاريع الويب وتنسيقها ونشرها.',
      'skills.front': 'الواجهة الأمامية',
      'skills.back': 'الخلفية والأدوات',
      'skills.responsive': 'التصميم المتجاوب',
      'tool.responsive': 'متجاوب',
      'services.tag': 'الخدمات',
      'services.title': 'كيف يمكنني <span class="gradient-text">مساعدتك؟</span>',
      'services.desc': 'خدمات ويب تركز على واجهة واضحة وتخطيط متجاوب ووظائف عملية.',
      'srv1.t': 'تطوير المواقع',
      'srv1.p': 'صفحات أعمال وأعمال شخصية وصفحات هبوط متجاوبة مبنية بـ HTML وCSS وJavaScript نظيفة.',
      'srv2.t': 'من التصميم إلى الكود',
      'srv2.p': 'تحويل التصميم البصري إلى صفحة حقيقية بمسافات دقيقة وتسلسل هرمي وسلوك متجاوب.',
      'srv3.t': 'تصميم متجاوب',
      'srv3.p': 'تخطيطات تتكيف بسلاسة مع الهواتف والأجهزة اللوحية واللابتوبات والشاشات الكبيرة.',
      'srv4.t': 'صفحات PHP وMySQL',
      'srv4.p': 'نماذج وصفحات تسجيل دخول ولوحات تحكم بسيطة مرتبطة بقواعد البيانات عبر PHP.',
      'srv5.t': 'واجهات تفاعلية',
      'srv5.p': 'تفاعلات JavaScript مفيدة، وتأثيرات ظهور عند التمرير، وفلاتر، وقوائم، وتأثيرات كتابة، وردود فعل للواجهة.',
      'srv6.t': 'أساسيات السرعة والسيو',
      'srv6.p': 'HTML دلالي وبنية نظيفة وصفحات أخف وبيانات وصفية مفيدة لظهور أفضل في محركات البحث.',
      'projects.tag': 'أعمالي',
      'projects.title': 'مشاريع <span class="gradient-text">نفذتها</span>',
      'projects.desc': 'مجموعة مختارة من مشاريع الويب الدراسية والشخصية.',
      'filter.all': 'الكل',
      'filter.web': 'مواقع',
      'filter.dash': 'لوحات تحكم',
      'filter.sys': 'نظام',
      'badge.web': 'موقع',
      'badge.dash': 'لوحة تحكم',
      'badge.dash': 'نظام',
      'proj1.alt': 'معاينة مشروع SmileCare',
      'proj1.p': 'موقع لحجز مواعيد طب الأسنان مع اختيار الخدمات ونموذج حجز واتصال بقاعدة البيانات.',
      'proj2.alt': 'معاينة لوحة المدينة الذكية',
      'proj2.t': 'نظام المدينة الذكية',
      'proj2.p': 'فكرة لوحة إدارة الطوارئ والبلاغات في المدينة من حذف وإضافة بلاغ وتقارير وحالات البلاغ.',
      'proj3.alt': 'معاينة لوحة إدارة الموظفين',
      'proj3.t': 'رحال للأحذية',
      'proj3.p': 'متجر لعرض وبيع الاحذية.',
      'proj4.alt': 'لقطة من نظام حصر بيانات الأسر',
      'proj4.t': 'نظام حصر بيانات الأسر',
      'proj4.p': 'إدارة الأسر والأفراد: إضافة وتعديل وحذف، مع فلترة حسب العمر والجنس والإعاقة والمدرسة، وصلاحيات منفصلة للمدير ولرب الأسرة.',
      'proj.demo': 'عرض مباشر',
      'proj.preview': 'معاينة',
      'projects.empty': 'لا توجد مشاريع في هذا القسم بعد — المزيد قريباً.',
      'contact.tag': 'تواصل',
      'contact.title': 'لنبنِ <span class="gradient-text">مشروعك</span> القادم',
      'contact.desc': 'لديك فكرة أو مشروع أو فرصة عمل؟ أرسل رسالة وسأرد عليك.',
      'contact.helloTitle': 'لنتحدث 👋',
      'contact.helloText': 'سواء كان مشروعاً جديداً أو سؤالاً أو مجرد تحية، يمكنك الوصول إليّ عبر هذه القنوات.',
      'contact.email': 'البريد الإلكتروني',
      'contact.phone': 'واتساب / هاتف',
      'contact.location': 'الموقع',
      'contact.locationV': 'غزة، فلسطين',
      'form.name': 'الاسم الكامل',
      'form.namePh': 'اسمك',
      'form.email': 'البريد الإلكتروني',
      'form.subject': 'الموضوع',
      'form.subjectPh': 'عن ماذا يدور الحديث؟',
      'form.message': 'الرسالة',
      'form.messagePh': 'أخبرني عن مشروعك...',
      'form.send': 'إرسال الرسالة',
      'form.note': 'أول إرسال؟ أكّد رسالة التفعيل التي يرسلها FormSubmit إلى عنوان المستلم.',
      'footer.role': 'مطوّر ويب وواجهات أمامية — غزة، فلسطين',
      'footer.rights': '© <span id="year"></span> صلاح إحلاسة. جميع الحقوق محفوظة.',
      'toast.missing': 'عنوان البريد الإلكتروني غير موجود.',
      'toast.sent': 'جارٍ إرسال رسالتك عبر نموذج التواصل.'
    }
  };

  let currentLang = 'en';
  try { currentLang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch (_) {}

  // Typing effect state
  const getWords = () => {
    try {
      const words = JSON.parse(typed?.dataset.words || '[]');
      return words.length ? words : [''];
    } catch (_) {
      return [''];
    }
  };
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = true;

  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = T[lang];
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const value = dict[el.dataset.i18nHtml];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.alt = dict[el.dataset.i18nAlt];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = dict[el.dataset.i18nPlaceholder];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', dict[el.dataset.i18nAria]);
    });
    document.title = dict['meta.title'];

    if (typed) {
      typed.dataset.words = JSON.stringify(dict['hero.roles']);
      const words = getWords();
      wordIndex = wordIndex % words.length;
      charIndex = Math.min(charIndex, words[wordIndex].length);
      typed.textContent = reduceMotion ? words[0] : words[wordIndex].slice(0, charIndex);
    }

    if (langToggle) {
      langToggle.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }

    document.getElementById('year').textContent = new Date().getFullYear();

    try { localStorage.setItem('lang', lang); } catch (_) {}
  };

  langToggle?.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  // Theme toggle
  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
  });

  // Mobile navigation
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const icon = menuToggle?.querySelector('i');
    if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  menuToggle?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 820 && nav?.classList.contains('open') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
      setMenu(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) setMenu(false);
  });

  // Header + back-to-top state
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 22);
    backTop.classList.toggle('visible', y > 550);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // Active section in navigation
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const sectionSpy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(section => sectionSpy.observe(section));

  // Typing effect (reads the current language's words on every step)
  const typeTick = () => {
    const words = getWords();
    const word = words[wordIndex % words.length];
    if (deleting) {
      charIndex = Math.max(0, Math.min(charIndex, word.length) - 1);
      typed.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeTick, 500);
        return;
      }
      setTimeout(typeTick, 45);
      return;
    }
    charIndex = Math.min(charIndex + 1, word.length);
    typed.textContent = word.slice(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeTick, 1400);
      return;
    }
    setTimeout(typeTick, 75);
  };

  // Apply saved/default language before the typing effect starts
  applyLanguage(currentLang);

  if (typed && !reduceMotion) {
    charIndex = getWords()[0].length;
    deleting = true;
    setTimeout(typeTick, 1500);
  }

  // Scroll reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(el => revealObserver.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('visible'));
  }

  // Skill bar animation
  const skillBars = document.querySelectorAll('.skill-fill');
  if ('IntersectionObserver' in window && skillBars.length) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const level = entry.target.dataset.level;
        entry.target.style.width = `${level}%`;
        observer.unobserve(entry.target);
      });
    }, { threshold: .35 });
    skillBars.forEach(bar => skillObserver.observe(bar));
  } else {
    skillBars.forEach(bar => bar.style.width = `${bar.dataset.level}%`);
  }

  // Project filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const emptyState = document.getElementById('projectsEmpty');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(btn => btn.classList.toggle('active', btn === button));
      let shown = 0;
      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) shown++;
      });
      if (emptyState) emptyState.hidden = shown !== 0;
    });
  });

  // Avatar pointer tilt — disabled for touch devices
  if (avatarWrap && window.matchMedia('(pointer:fine)').matches && !reduceMotion) {
    const avatar = avatarWrap.querySelector('.avatar');
    avatarWrap.addEventListener('pointermove', (e) => {
      const rect = avatarWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;
      avatar.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    });
    avatarWrap.addEventListener('pointerleave', () => { avatar.style.transform = ''; });
  }

  // Contact form feedback — FormSubmit remains the submit destination.
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (message, error = false) => {
    toast.textContent = message;
    toast.classList.toggle('error', error);
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
  };

  form?.addEventListener('submit', (e) => {
    const honeypot = form.querySelector('[name="_honey"]');
    if (honeypot?.value) {
      e.preventDefault();
      form.reset();
      return;
    }

    const endpoint = form.getAttribute('action') || '';
    if (!endpoint || endpoint.includes('YOUR-') || endpoint.includes('example')) {
      e.preventDefault();
      showToast(T[currentLang]['toast.missing'], true);
      return;
    }

    const submit = form.querySelector('.submit-btn');
    if (submit) {
      submit.disabled = true;
      submit.innerHTML = 'Sending...';
    }
    showToast(T[currentLang]['toast.sent']);
  });
});
=======
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const backTop = document.getElementById('backTop');
  const typed = document.querySelector('.typed');
  const avatarWrap = document.getElementById('avatarWrap');

  // ---------- Translations ----------
  const T = {
    en: {
      'meta.title': 'Salah Ihlasa | Web Developer',
      'lang.toggle': 'عربي',
      'theme.label': 'Switch theme',
      'skip': 'Skip to content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.services': 'Services',
      'nav.work': 'Work',
      'nav.contact': 'Contact',
      'nav.cta': "Let's Talk",
      'hero.badge': 'Available for freelance & junior roles',
      'hero.title': "Hi, I'm <span class=\"gradient-text\">Salah Al-den Ihlasa</span>",
      'hero.roles': ['Frontend Developer', 'Web Developer', 'PHP & MySQL Developer'],
      'hero.text': 'I build responsive, clean and interactive websites with HTML, CSS and JavaScript — and connect real projects to PHP and MySQL when they need a backend.',
      'hero.cta1': 'Get in Touch',
      'hero.cta2': 'View My Work',
      'hero.card1': 'Clean Code',
      'hero.card2': 'Responsive',
      'hero.scroll': 'Scroll to explore',
      'hero.avatarAlt': 'Salah Ihlasa profile image',
      'about.tag': 'About Me',
      'about.title': 'Get to Know <span class="gradient-text">Me</span>',
      'about.desc': 'A developer who enjoys clean interfaces, practical code and a smooth experience on every screen.',
      'about.h3': 'Turning ideas into real <span class="gradient-text">web experiences.</span>',
      'about.p1': "I'm Salah Ihlasa, a web developer focused on frontend development with a growing backend skill set in PHP and MySQL. I enjoy taking an idea from a simple sketch to a responsive, working website.",
      'about.p2': 'My current toolbox includes HTML5, CSS3, JavaScript, Bootstrap, PHP, MySQL, Git and GitHub. I also build course projects and small real-world systems to strengthen my development skills.',
      'about.c1': 'Clean, organized code',
      'about.c2': 'Responsive on every screen',
      'about.c3': 'Semantic, accessible HTML',
      'about.c4': 'Learn fast and improve continuously',
      'about.contact': 'Contact Me',
      'about.cv': 'Download CV',
      'info.title': 'Personal Info',
      'info.name': 'Name',
      'info.nameV': 'Salah Al-den Ihlasa',
      'info.role': 'Role',
      'info.roleV': 'Web & Frontend Developer',
      'info.focus': 'Focus',
      'info.focusV': 'Front + Back PHP',
      'info.languages': 'Languages',
      'info.languagesV': 'Arabic, English',
      'info.goal': 'Goal',
      'info.goalV': 'Job / Freelance',
      'info.learning': 'Learning',
      'info.learningV': '3–4 hours / day',
      'edu.title': 'Education',
      'edu.track': 'Current Learning Track',
      'edu.trackV': 'Web Design & Development',
      'edu.desc': 'Interfaces, C#, Web Databases, JavaScript, Bootstrap, PHP & OOP.',
      'mini.title': 'Build • Learn • Create',
      'mini.sub': 'One project at a time.',
      'skills.tag': 'Skills',
      'skills.title': 'My Technical <span class="gradient-text">Skills</span>',
      'skills.desc': 'The tools and technologies I use to build, style and publish web projects.',
      'skills.front': 'Front-End',
      'skills.back': 'Back-End & Tools',
      'skills.responsive': 'Responsive Design',
      'tool.responsive': 'Responsive',
      'services.tag': 'Services',
      'services.title': 'How Can I <span class="gradient-text">Help You?</span>',
      'services.desc': 'Web services focused on clear UI, responsive layouts and practical functionality.',
      'srv1.t': 'Website Development',
      'srv1.p': 'Responsive business, portfolio and landing pages built with clean HTML, CSS and JavaScript.',
      'srv2.t': 'Design to Code',
      'srv2.p': 'Turning a visual design into a real page with accurate spacing, hierarchy and responsive behavior.',
      'srv3.t': 'Responsive Design',
      'srv3.p': 'Layouts that adapt smoothly to phones, tablets, laptops and large screens.',
      'srv4.t': 'PHP & MySQL Pages',
      'srv4.p': 'Forms, authentication pages and simple dashboards connected to databases with PHP.',
      'srv5.t': 'Interactive UI',
      'srv5.p': 'Useful JavaScript interactions, scroll reveals, filters, menus, typing effects and UI feedback.',
      'srv6.t': 'Speed & SEO Basics',
      'srv6.p': 'Semantic HTML, clean structure, lighter pages and useful metadata for search visibility.',
      'projects.tag': 'Portfolio',
      'projects.title': "Projects I've <span class=\"gradient-text\">Built</span>",
      'projects.desc': 'A selection of academic and personal web projects.',
      'filter.all': 'All',
      'filter.web': 'Websites',
      'filter.dash': 'Dashboards',
      'filter.apps': 'Web Apps',
      'badge.web': 'Website',
      'badge.dash': 'Dashboard',
      'proj1.alt': 'SmileCare project preview',
      'proj1.p': 'Dental appointment website with service selection, booking form and database connection.',
      'proj2.alt': 'Smart City dashboard preview',
      'proj2.t': 'Smart City System',
      'proj2.p': 'Management dashboard concept for students, supervisors, reports, visits and system data.',
      'proj3.alt': 'Employee management dashboard preview',
      'proj3.t': 'Rihal Shoes',
      'proj3.p': 'Employee dashboard with add, list, edit, delete and search interactions built around PHP sessions.',
      'proj4.alt': 'Family census system preview',
      'proj4.t': 'Family Census System',
      'proj4.p': 'Manage families and individuals: add, edit and delete, with filters by age, gender, disability and school, and separate permissions for the admin and the family head.',
      'proj.demo': 'Live Demo',
      'proj.preview': 'Preview',
      'projects.empty': 'No projects in this category yet — more are coming soon.',
      'contact.tag': 'Contact',
      'contact.title': "Let's Build Your Next <span class=\"gradient-text\">Project</span>",
      'contact.desc': "Have an idea, a project or a job opportunity? Send a message and I'll get back to you.",
      'contact.helloTitle': "Let's talk 👋",
      'contact.helloText': 'Whether it is a new project, a question or just a hello, you can reach me through these channels.',
      'contact.email': 'Email',
      'contact.phone': 'WhatsApp / Phone',
      'contact.location': 'Location',
      'contact.locationV': 'Gaza, Palestine',
      'form.name': 'Full Name',
      'form.namePh': 'Your name',
      'form.email': 'Email',
      'form.subject': 'Subject',
      'form.subjectPh': 'What is this about?',
      'form.message': 'Message',
      'form.messagePh': 'Tell me about your project...',
      'form.send': 'Send Message',
      'form.note': 'First submission? Confirm the activation email sent by FormSubmit to the recipient address.',
      'footer.role': 'Web & Frontend Developer — Gaza, Palestine',
      'footer.rights': '© <span id="year"></span> Salah Ihlasa. All rights reserved.',
      'toast.missing': 'The contact email address is missing.',
      'toast.sent': 'Your email app should open. Review the message and press Send.'
    },
    ar: {
      'meta.title': ' صلاح الدين سمير احلاسة | مطوّر ويب',
      'lang.toggle': 'English',
      'theme.label': 'تبديل المظهر',
      'skip': 'تخطَّ إلى المحتوى',
      'nav.home': 'الرئيسية',
      'nav.about': 'من أنا',
      'nav.skills': 'المهارات',
      'nav.services': 'الخدمات',
      'nav.work': 'أعمالي',
      'nav.contact': 'تواصل',
      'nav.cta': 'تواصل معي',
      'hero.badge': 'متاح للعمل الحر والوظائف المبتدئة',
      'hero.title': 'مرحباً، أنا <span class="gradient-text">صلاح الدين سمير احلاسة</span>',
      'hero.roles': ['مطوّر واجهات أمامية', 'مطوّر ويب', 'مطوّر PHP و MySQL'],
      'hero.text': 'أبني مواقع متجاوبة ونظيفة وتفاعلية باستخدام HTML وCSS وJavaScript، وأربطها بـ PHP وMySQL عندما تحتاج المشاريع إلى خادم خلفي.',
      'hero.cta1': 'ابدأ التواصل',
      'hero.cta2': 'شاهد أعمالي',
      'hero.card1': 'كود نظيف',
      'hero.card2': 'متجاوب',
      'hero.scroll': 'مرّر للاستكشاف',
      'hero.avatarAlt': 'صورة صلاح الدين سمير احلاسة',
      'about.tag': 'عني',
      'about.title': 'تعرّف على <span class="gradient-text">شخصي</span>',
      'about.desc': 'مطوّر يحب الواجهات النظيفة والكود العملي وتجربة سلسة على كل الشاشات.',
      'about.h3': 'أحوّل الأفكار إلى <span class="gradient-text">تجارب ويب حقيقية.</span>',
      'about.p1': 'أنا صلاح إحلاسة، مطوّر ويب أركّز على تطوير الواجهات الأمامية مع مهارات خلفية متنامية في PHP وMySQL. أستمتع بتحويل الفكرة من رسمة بسيطة إلى موقع متجاوب يعمل.',
      'about.p2': 'تشمل أدواتي الحالية HTML5 وCSS3 وJavaScript وBootstrap وPHP وMySQL وGit وGitHub. كما أبني مشاريع دراسية وأنظمة صغيرة واقعية لتقوية مهاراتي.',
      'about.c1': 'كود نظيف ومنظم',
      'about.c2': 'متجاوب على كل الشاشات',
      'about.c3': 'HTML دلالي وسهل الوصول',
      'about.c4': 'أتعلم بسرعة وأطور نفسي باستمرار',
      'about.contact': 'راسلني',
      'about.cv': 'تحميل السيرة الذاتية',
      'info.title': 'معلومات شخصية',
      'info.name': 'الاسم',
      'info.nameV': 'صلاح الدين سمير احلاسة',
      'info.role': 'الدور',
      'info.roleV': 'مطوّر ويب وواجهات أمامية',
      'info.focus': 'التخصص',
      'info.focusV': 'واجهات + PHP خلفي',
      'info.languages': 'اللغات',
      'info.languagesV': 'العربية، الإنجليزية',
      'info.goal': 'الهدف',
      'info.goalV': 'وظيفة / عمل حر',
      'info.learning': 'التعلم',
      'info.learningV': '3–4 ساعات يومياً',
      'edu.title': 'التعليم',
      'edu.track': 'المسار الدراسي الحالي',
      'edu.trackV': 'تصميم وتطوير الويب',
      'edu.desc': 'واجهات، C#، قواعد بيانات الويب، JavaScript، Bootstrap، PHP وOOP.',
      'mini.title': 'أبني • أتعلم • أبدع',
      'mini.sub': 'مشروع واحد في كل مرة.',
      'skills.tag': 'المهارات',
      'skills.title': 'مهاراتي <span class="gradient-text">التقنية</span>',
      'skills.desc': 'الأدوات والتقنيات التي أستخدمها لبناء مشاريع الويب وتنسيقها ونشرها.',
      'skills.front': 'الواجهة الأمامية',
      'skills.back': 'الخلفية والأدوات',
      'skills.responsive': 'التصميم المتجاوب',
      'tool.responsive': 'متجاوب',
      'services.tag': 'الخدمات',
      'services.title': 'كيف يمكنني <span class="gradient-text">مساعدتك؟</span>',
      'services.desc': 'خدمات ويب تركز على واجهة واضحة وتخطيط متجاوب ووظائف عملية.',
      'srv1.t': 'تطوير المواقع',
      'srv1.p': 'صفحات أعمال وأعمال شخصية وصفحات هبوط متجاوبة مبنية بـ HTML وCSS وJavaScript نظيفة.',
      'srv2.t': 'من التصميم إلى الكود',
      'srv2.p': 'تحويل التصميم البصري إلى صفحة حقيقية بمسافات دقيقة وتسلسل هرمي وسلوك متجاوب.',
      'srv3.t': 'تصميم متجاوب',
      'srv3.p': 'تخطيطات تتكيف بسلاسة مع الهواتف والأجهزة اللوحية واللابتوبات والشاشات الكبيرة.',
      'srv4.t': 'صفحات PHP وMySQL',
      'srv4.p': 'نماذج وصفحات تسجيل دخول ولوحات تحكم بسيطة مرتبطة بقواعد البيانات عبر PHP.',
      'srv5.t': 'واجهات تفاعلية',
      'srv5.p': 'تفاعلات JavaScript مفيدة، وتأثيرات ظهور عند التمرير، وفلاتر، وقوائم، وتأثيرات كتابة، وردود فعل للواجهة.',
      'srv6.t': 'أساسيات السرعة والسيو',
      'srv6.p': 'HTML دلالي وبنية نظيفة وصفحات أخف وبيانات وصفية مفيدة لظهور أفضل في محركات البحث.',
      'projects.tag': 'أعمالي',
      'projects.title': 'مشاريع <span class="gradient-text">نفذتها</span>',
      'projects.desc': 'مجموعة مختارة من مشاريع الويب الدراسية والشخصية.',
      'filter.all': 'الكل',
      'filter.web': 'مواقع',
      'filter.dash': 'لوحات تحكم',
      'filter.apps': 'تطبيقات ويب',
      'badge.web': 'موقع',
      'badge.dash': 'لوحة تحكم',
      'proj1.alt': 'معاينة مشروع SmileCare',
      'proj1.p': 'موقع لحجز مواعيد طب الأسنان مع اختيار الخدمات ونموذج حجز واتصال بقاعدة البيانات.',
      'proj2.alt': 'معاينة لوحة المدينة الذكية',
      'proj2.t': 'نظام المدينة الذكية',
      'proj2.p': 'فكرة لوحة إدارة للطلاب والمشرفين والتقارير والزيارات وبيانات النظام.',
      'proj3.alt': 'معاينة لوحة إدارة الموظفين',
      'proj3.t': 'رحال للأحذية',
      'proj3.p': 'لوحة موظفين مع إضافة وعرض وتعديل وحذف وبحث، مبنية على جلسات PHP.',
      'proj4.alt': 'لقطة من نظام حصر بيانات الأسر',
      'proj4.t': 'نظام حصر بيانات الأسر',
      'proj4.p': 'إدارة الأسر والأفراد: إضافة وتعديل وحذف، مع فلترة حسب العمر والجنس والإعاقة والمدرسة، وصلاحيات منفصلة للمدير ولرب الأسرة.',
      'proj.demo': 'عرض مباشر',
      'proj.preview': 'معاينة',
      'projects.empty': 'لا توجد مشاريع في هذا القسم بعد — المزيد قريباً.',
      'contact.tag': 'تواصل',
      'contact.title': 'لنبنِ <span class="gradient-text">مشروعك</span> القادم',
      'contact.desc': 'لديك فكرة أو مشروع أو فرصة عمل؟ أرسل رسالة وسأرد عليك.',
      'contact.helloTitle': 'لنتحدث 👋',
      'contact.helloText': 'سواء كان مشروعاً جديداً أو سؤالاً أو مجرد تحية، يمكنك الوصول إليّ عبر هذه القنوات.',
      'contact.email': 'البريد الإلكتروني',
      'contact.phone': 'واتساب / هاتف',
      'contact.location': 'الموقع',
      'contact.locationV': 'غزة، فلسطين',
      'form.name': 'الاسم الكامل',
      'form.namePh': 'اسمك',
      'form.email': 'البريد الإلكتروني',
      'form.subject': 'الموضوع',
      'form.subjectPh': 'عن ماذا يدور الحديث؟',
      'form.message': 'الرسالة',
      'form.messagePh': 'أخبرني عن مشروعك...',
      'form.send': 'إرسال الرسالة',
      'form.note': 'أول إرسال؟ أكّد رسالة التفعيل التي يرسلها FormSubmit إلى عنوان المستلم.',
      'footer.role': 'مطوّر ويب وواجهات أمامية — غزة، فلسطين',
      'footer.rights': '© <span id="year"></span> صلاح إحلاسة. جميع الحقوق محفوظة.',
      'toast.missing': 'عنوان البريد الإلكتروني غير موجود.',
      'toast.sent': 'يجب أن يفتح تطبيق البريد. راجع الرسالة واضغط إرسال.'
    }
  };

  let currentLang = 'en';
  try { currentLang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch (_) {}

  // Typing effect state
  const getWords = () => {
    try {
      const words = JSON.parse(typed?.dataset.words || '[]');
      return words.length ? words : [''];
    } catch (_) {
      return [''];
    }
  };
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = true;

  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = T[lang];
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const value = dict[el.dataset.i18nHtml];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.alt = dict[el.dataset.i18nAlt];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = dict[el.dataset.i18nPlaceholder];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', dict[el.dataset.i18nAria]);
    });
    document.title = dict['meta.title'];

    if (typed) {
      typed.dataset.words = JSON.stringify(dict['hero.roles']);
      const words = getWords();
      wordIndex = wordIndex % words.length;
      charIndex = Math.min(charIndex, words[wordIndex].length);
      typed.textContent = reduceMotion ? words[0] : words[wordIndex].slice(0, charIndex);
    }

    if (langToggle) {
      langToggle.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }

    document.getElementById('year').textContent = new Date().getFullYear();

    try { localStorage.setItem('lang', lang); } catch (_) {}
  };

  langToggle?.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  // Theme toggle
  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
  });

  // Mobile navigation
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const icon = menuToggle?.querySelector('i');
    if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  menuToggle?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 820 && nav?.classList.contains('open') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
      setMenu(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) setMenu(false);
  });

  // Header + back-to-top state
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 22);
    backTop.classList.toggle('visible', y > 550);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // Active section in navigation
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const sectionSpy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(section => sectionSpy.observe(section));

  // Typing effect (reads the current language's words on every step)
  const typeTick = () => {
    const words = getWords();
    const word = words[wordIndex % words.length];
    if (deleting) {
      charIndex = Math.max(0, Math.min(charIndex, word.length) - 1);
      typed.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeTick, 500);
        return;
      }
      setTimeout(typeTick, 45);
      return;
    }
    charIndex = Math.min(charIndex + 1, word.length);
    typed.textContent = word.slice(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeTick, 1400);
      return;
    }
    setTimeout(typeTick, 75);
  };

  // Apply saved/default language before the typing effect starts
  applyLanguage(currentLang);

  if (typed && !reduceMotion) {
    charIndex = getWords()[0].length;
    deleting = true;
    setTimeout(typeTick, 1500);
  }

  // Scroll reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(el => revealObserver.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('visible'));
  }

  // Skill bar animation
  const skillBars = document.querySelectorAll('.skill-fill');
  if ('IntersectionObserver' in window && skillBars.length) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const level = entry.target.dataset.level;
        entry.target.style.width = `${level}%`;
        observer.unobserve(entry.target);
      });
    }, { threshold: .35 });
    skillBars.forEach(bar => skillObserver.observe(bar));
  } else {
    skillBars.forEach(bar => bar.style.width = `${bar.dataset.level}%`);
  }

  // Project filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const emptyState = document.getElementById('projectsEmpty');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(btn => btn.classList.toggle('active', btn === button));
      let shown = 0;
      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) shown++;
      });
      if (emptyState) emptyState.hidden = shown !== 0;
    });
  });

  // Avatar pointer tilt — disabled for touch devices
  if (avatarWrap && window.matchMedia('(pointer:fine)').matches && !reduceMotion) {
    const avatar = avatarWrap.querySelector('.avatar');
    avatarWrap.addEventListener('pointermove', (e) => {
      const rect = avatarWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;
      avatar.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    });
    avatarWrap.addEventListener('pointerleave', () => { avatar.style.transform = ''; });
  }

  // Contact form opens a prefilled message in the visitor's email app.
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (message, error = false) => {
    toast.textContent = message;
    toast.classList.toggle('error', error);
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const honeypot = form.querySelector('[name="_honey"]');
    if (honeypot?.value) {
      form.reset();
      return;
    }

    const recipient = form.getAttribute('action')?.replace(/^mailto:/i, '');
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const subject = form.querySelector('[name="subject"]').value.replace(/[\r\n]+/g, ' ').trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!recipient) {
      showToast(T[currentLang]['toast.missing'], true);
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(T[currentLang]['toast.sent']);
  });
});
>>>>>>> c88226e (Update Salah Portfolio)
