/* All the content of the site in English and Arabic. Edit projects, skills and experience here. */

/* Arabic for every element with data-t. The English text is in index.html. */
const AR = {
  'skip': 'انتقل إلى المحتوى',
  'name': 'صلاح درباس',
  'nav.projects': 'المشاريع', 'nav.ai': 'الذكاء الاصطناعي', 'nav.exp': 'الخبرة', 'nav.skills': 'المهارات', 'nav.contact': 'تواصل',
  'hero.role': 'مهندس برمجيات بالذكاء الاصطناعي. أبني',
  'hero.lead': 'أبني منتجات كاملة وأوظّف الذكاء الاصطناعي داخلها: Laravel وNode.js على الخادم، وReact وNext.js على الشاشة، مع نماذج Claude وOpenAI. أكثر من 6 سنوات خبرة، و40 مشروعاً، و20 عميلاً.',
  'hero.work': 'شاهد مشاريعي', 'hero.cv': 'حمّل السيرة الذاتية',
  'ask.label': 'اسأل عن عملي', 'ask.note': 'كتبت هذه الإجابات بنفسي، ولا يعمل هنا أي نموذج ذكاء اصطناعي.',
  'p.h': 'أفضل مشروع شخصي: StepsSite',
  'p.big': 'منصة منيو QR للمطاعم والمقاهي. أصمّمها وأطوّرها وأديرها بنفسي.',
  'p.1': 'يمسح الزبون الرمز ويتصفح ويطلب من المتصفح، بلا أي تطبيق.',
  'p.2': 'يغيّر صاحب المطعم السعر مرة واحدة فيظهر على كل الطاولات.',
  'p.3': 'المنيو ولوحة التحكم بالعربية والإنكليزية.',
  'p.4': 'قريباً: مساعد ذكاء اصطناعي يحوّل صورة المنيو الورقي إلى منيو رقمي ويجيب الزبائن منه.',
  'p.go': 'زُر stepssite.com',
  'd.cafe': 'مقهى تجريبي', 'd.price': 'غيّر سعراً', 'd.new': 'جديد', 'd.prep': 'قيد التحضير', 'd.ready': 'جاهز',
  'w.h': 'المشاريع',
  'ai.h': 'الذكاء الاصطناعي جزء من عملي',
  'ai.1h': 'داخل المنتجات', 'ai.1': 'في منصة Banai يكتب Claude مواصفات المنتج من النص والصور وملفات PDF، ويولّد OpenAI صور المنتجات.',
  'ai.2h': 'أثناء كتابة الكود', 'ai.2': 'يساعدني Claude Code وCodex وCursor وGitHub Copilot في التخطيط والكتابة وإعادة الهيكلة.',
  'ai.3h': 'عند المقارنة بين الحلول', 'ai.3': 'آخذ رأياً ثانياً من ChatGPT وGemini وDeepSeek وKimi.',
  'ai.4h': 'قبل أي إطلاق', 'ai.4': 'أقرأ النتيجة وأختبرها وأتحمل مسؤوليتها.',
  'f.h': 'أبني المسار كاملاً',
  'f.sub': 'تابع طلباً واحداً من لمسة الزبون حتى الرد. أصمّم كل خطوة وأبنيها وأختبرها وأصونها.',
  'f.1h': 'الواجهة', 'f.1': 'شاشات متجاوبة بـ React وNext.js وVue وTypeScript.',
  'f.2h': 'الـ API', 'f.2': 'خدمات REST بـ Laravel وNode.js وExpress مع الصلاحيات وتسجيل الدخول.',
  'f.3h': 'الذكاء', 'f.3': 'نماذج Claude وOpenAI تقرأ وتكتب وتولّد.',
  'f.4h': 'البيانات', 'f.4': 'MySQL وMongoDB. إعادة كتابة استعلامات سرّعت نظاماً بنسبة 40%.',
  'f.5h': 'الدفع', 'f.5': 'PayPal وPayMob وTap وVisa.',
  'f.6h': 'الإطلاق', 'f.6': 'Docker وJenkins وخوادم Linux، ثم الصيانة بعد الإطلاق.',
  'r.h': 'الخبرة والتعليم', 'r.sub': 'عملي مع الشركات على خط واحد، والعمل الحر فرع إلى جانبه.',
  's.h': 'صندوق الأدوات', 's.sub': 'اللغات وأطر العمل وأدوات الذكاء الاصطناعي التي أعمل بها.',
  'c.h': 'لنبنِ شيئاً معاً', 'c.sub': 'متاح للمشاريع الحرة والوظائف بدوام كامل والتعاون الطويل الأمد حول العالم.',
  'ft.role': 'مهندس برمجيات بالذكاء الاصطناعي ومطوّر Full Stack أول. متاح لمشاريع جديدة.',
  'ft.site': 'الموقع', 'ft.work': 'مشاريع', 'ft.me': 'تواصل', 'ft.time': 'الوقت الآن في عمّان', 'ft.top': 'إلى الأعلى', 'ft.mail': 'البريد الإلكتروني', 'ft.wa': 'واتساب',
  'c.copy': 'انسخ البريد', 'c.wa': 'راسلني على واتساب', 'c.city': 'عمّان، الأردن'
};

/* Short texts used by the script: [English, Arabic] */
const UI = {
  ask: ['Ask about my work', 'اسأل عن عملي'],
  live: ['Live', 'الموقع'],
  priv: ['The code of this project is private. Opening my GitHub profile.', 'كود هذا المشروع خاص (Private). سننقلك إلى صفحتي على GitHub.'],
  profile: ['Open GitHub profile', 'افتح صفحة GitHub'],
  soon: ['This site is launching soon.', 'هذا الموقع قيد الإطلاق قريباً.'],
  nolive: ['This project has no live site. You can read its code on GitHub.', 'لا يوجد موقع مباشر لهذا المشروع. يمكنك قراءة الكود على GitHub.'],
  eng: ['Eng.', 'المهندس'],
  copied: ['Email copied', 'تم نسخ البريد'], select: ['Select the address to copy it', 'حدّد العنوان لنسخه'],
  table: ['Table', 'طاولة'], jd: ['JD', 'د.أ'], add: ['Order', 'اطلب'],
  title: ['Salah Derbas | AI Software Engineer, Full Stack', 'المهندس صلاح درباس | مهندس برمجيات بالذكاء الاصطناعي']
};

const TYPED = [
  ['SaaS platforms', 'AI features', 'REST APIs', 'online stores', 'payment systems'],
  ['منصات SaaS', 'مزايا ذكية', 'واجهات REST API', 'متاجر إلكترونية', 'أنظمة دفع']
];

/* who each project was built with; use the key in a project's "by" */
const COMPANY = {
  free: ['Freelance', 'عمل حر'],
  csp: ['For CSP', 'لصالح شركة CSP'],
  media: ['For Media World', 'لصالح شركة Media World'],
  geel: ['For Geel Tech', 'لصالح شركة Geel Tech']
};

/* name, text, tech, live link, code link, and a logo file or an icon [name, colour].
   No code link means the repository is private: the button explains that and opens the GitHub profile.
   Nqla: when the site is ready, replace soon: true with live: 'https://nqla.ai/' */
const PROJECTS = [
  { name: ['StepsSite'], by: 'free', img: 'StepsSite.png', live: 'https://stepssite.com/', tech: 'Laravel, MySQL, REST API, Bootstrap',
    text: ['QR menu platform for restaurants and cafés: guests order from their phones. An AI assistant that reads paper menus is on the way.', 'منصة منيو QR للمطاعم والمقاهي: يطلب الزبون من هاتفه. وقريباً مساعد ذكاء اصطناعي يقرأ المنيو الورقي.'] },
  { name: ['3abeeGO'], by: 'media', img: '3abeego.webp', live: 'https://3abeego.com/', tech: 'Laravel, MySQL, REST API',
    text: ['eSIM platform with automatic activation, an admin dashboard and mobile APIs.', 'منصة شرائح eSIM بتفعيل تلقائي ولوحة إدارة وواجهات API للتطبيق.'] },
  { name: ['3abee'], by: 'media', img: '3abee.png', live: 'https://3abee.com/', tech: 'Laravel, React, MySQL',
    text: ['Digital cards for businesses and consumers, used by more than 10,000 people.', 'بطاقات رقمية للشركات والأفراد يستخدمها أكثر من 10 آلاف شخص.'] },
  { name: ['Banai AI'], by: 'csp', img: 'banai.webp', live: 'https://banai.ai/', tech: 'Laravel, Claude API, OpenAI Images',
    text: ['Building materials marketplace. Claude drafts the specifications, OpenAI creates the images, and contractors compare prices.', 'سوق مواد بناء: يكتب Claude المواصفات، ويولّد OpenAI الصور، ويقارن المقاولون الأسعار.'] },
  { name: ['Wasl', 'وصل'], by: 'free', img: 'wasl.webp', live: 'https://waslgaith.com/', tech: 'Google Sign-In, Calendar, Meet',
    text: ['Free lessons that connect students in Gaza with volunteer teachers, with calendar booking and Meet links.', 'دروس مجانية تجمع طلاب غزة بمعلمين متطوعين، مع حجز بالتقويم وروابط Meet.'] },
  { name: ['Mazadak', 'مزادك'], by: 'geel', img: 'mazadak.png', live: 'https://b2b.mazadak.sa/', tech: 'Laravel, MySQL, REST API',
    text: ['Auctions with real-time bidding and online payment.', 'مزادات بمزايدة فورية ودفع إلكتروني.'] },
  { name: ['Hafatha & Fursan', 'حفظة وفرسان'], by: 'free', img: 'Hafiza_Fursan.png', live: 'https://hafatha.com/', tech: 'Laravel, MySQL, REST API',
    text: ['Quran learning platform for administrators, teachers and students.', 'منصة لتعليم القرآن للإدارة والمعلمين والطلاب.'] },
  { name: ['Al-Noor Mosque', 'جامع النور'], by: 'free', img: 'alnoor.webp', live: 'https://alnoor-mosque.vercel.app/', code: 'https://github.com/SalahDerbas/alnoor-mosque', tech: 'JavaScript, WebGL, Claude Code',
    text: ['Mosque website with course registration, live prayer times and an honor board. Developed with Claude Code.', 'موقع جامع مع تسجيل بالدورات ومواقيت صلاة مباشرة ولوحة شرف. طُوّر بمساعدة Claude Code.'] },
  { name: ['CSP'], by: 'csp', img: 'csp.svg', live: 'https://csp.sa/', tech: 'Laravel, MySQL, Bootstrap',
    text: ['Contracts and project management for contractors and consultants.', 'إدارة العقود والمشاريع للمقاولين والاستشاريين.'] },
  { name: ['Nqla', 'نقله'], by: 'csp', img: 'nqla.webp', soon: true, tech: 'Laravel, OpenAPI, Claude API',
    text: ['Transport coordinator for building sites. Claude estimates the size and weight of the load, and every stop keeps photo evidence.', 'منسّق نقل لمواقع البناء. يقدّر Claude حجم الحمولة ووزنها، وتُحفظ صور إثبات عند كل محطة.'] },
  { name: ['BioFood'], by: 'geel', img: 'bio.webp', live: 'http://biofood.website/', tech: 'Laravel, MySQL, Firebase',
    text: ['Food ordering APIs with invoices and real-time order updates.', 'واجهات API لطلب الطعام مع فواتير وتحديثات فورية.'] },
  { name: ['Mueeen', 'مُعين'], by: 'free', img: 'mueeen.png', live: 'https://mueeen.com/', tech: 'Laravel, MySQL, REST API',
    text: ['Cloud platform for remote access to computing resources.', 'منصة سحابية للوصول إلى موارد الحوسبة عن بُعد.'] },
  { name: ['FNCS'], by: 'geel', img: 'FCNS.png', live: 'https://fncs-jo.com/', tech: 'Laravel, jQuery, MySQL',
    text: ['Content management and reporting dashboards.', 'إدارة محتوى ولوحات تقارير.'] },
  { name: ['AlAndalus', 'الأندلس'], by: 'free', img: 'AlAndalus.jpg', live: 'https://soraat.com/', tech: 'Laravel, MySQL, REST API',
    text: ['Learning platform and mobile app for students and teachers.', 'منصة تعليمية وتطبيق جوال للطلاب والمعلمين.'] },
  { name: ['Haanot'], by: 'free', img: 'hannot.webp', live: 'https://haanot.com/', tech: 'Laravel, MySQL, REST API',
    text: ['Online store for gold products.', 'متجر إلكتروني لمنتجات الذهب.'] },
  { name: ['Task Manager API', 'إدارة المهام'], by: 'free', icon: ['tasks', '#1c6b3f'], code: 'https://github.com/SalahDerbas/Task-Manager-API---Node-JS', tech: 'Node.js, Express, NestJS, Docker',
    text: ['One tested REST API built in Express, then again in NestJS, with queues and Docker.', 'واجهة REST واحدة مختبرة، مبنية بـ Express ثم NestJS، مع طوابير وDocker.'] },
  { name: ['Payment Gateways', 'بوابات الدفع'], by: 'free', icon: ['card', '#6b0014'], code: 'https://github.com/SalahDerbas/Payment-Gateways', tech: 'Laravel, MySQL, REST API',
    text: ['One interface over PayPal, PayMob and Tap.', 'واجهة واحدة فوق PayPal وPayMob وTap.'] },
  { name: ['HR Management API', 'إدارة الموارد البشرية'], by: 'free', icon: ['users', '#1238c9'], code: 'https://github.com/SalahDerbas/HR', tech: 'Laravel, MySQL, REST API',
    text: ['HR operations, authentication, roles and permissions.', 'عمليات الموارد البشرية والأدوار والصلاحيات.'] },
  { name: ['School Management', 'إدارة المدارس'], by: 'free', icon: ['school', '#00796b'], code: 'https://github.com/SalahDerbas/School', tech: 'Laravel, MySQL, Bootstrap',
    text: ['One system for administrators, teachers, students and parents.', 'نظام واحد للإدارة والمعلمين والطلاب والأهل.'] },
  { name: ['Restaurant Management', 'إدارة المطاعم'], by: 'free', icon: ['food', '#b04f00'], code: 'https://github.com/SalahDerbas/RestManagementSystem', tech: 'Laravel, jQuery, MySQL',
    text: ['Reservations, cashier, products and invoices.', 'حجوزات وكاشير ومنتجات وفواتير.'] },
  { name: ['Invoice Management', 'إدارة الفواتير'], by: 'free', icon: ['invoice', '#5b2a9d'], code: 'https://github.com/SalahDerbas/Invoicing_bill', tech: 'Laravel, jQuery, MySQL',
    text: ['Invoice tracking with role permissions and reports.', 'متابعة الفواتير مع الصلاحيات والتقارير.'] },
  { name: ['E-commerce', 'متجر إلكتروني'], by: 'free', icon: ['cart', '#c2185b'], code: 'https://github.com/SalahDerbas/E-commerce', tech: 'Laravel, MySQL',
    text: ['Online store with an admin dashboard.', 'متجر إلكتروني مع لوحة إدارة.'] },
  { name: ['Admin Dashboard', 'لوحة إدارة'], by: 'free', icon: ['gauge', '#2e5aac'], code: 'https://github.com/SalahDerbas/Dashboard-Advanced', tech: 'Laravel, Bootstrap',
    text: ['A ready admin dashboard with the modules most projects need.', 'لوحة إدارة جاهزة بالوحدات التي تحتاجها معظم المشاريع.'] },
  { name: ['Company Website', 'موقع شركة'], by: 'free', icon: ['building', '#37546b'], code: 'https://github.com/SalahDerbas/Company-Dynamic', tech: 'Laravel, MySQL',
    text: ['Company website with a content management panel.', 'موقع شركة مع لوحة لإدارة المحتوى.'] },
  { name: ['Portfolio CMS', 'إدارة معرض أعمال'], by: 'free', icon: ['badge', '#7a4a00'], code: 'https://github.com/SalahDerbas/PortfolioDynamic', tech: 'Laravel, MySQL',
    text: ['Portfolio website with a content management panel.', 'موقع معرض أعمال مع لوحة لإدارة المحتوى.'] },
  { name: ['Chart Statistics', 'إحصاءات ورسوم'], by: 'free', icon: ['chart', '#1b7f3b'], code: 'https://github.com/SalahDerbas/Chart', tech: 'PHP, CanvasJS',
    text: ['Charts drawn from CSV data.', 'رسوم بيانية من ملفات CSV.'] },
  { name: ['React Shopping', 'متجر React'], by: 'free', icon: ['bag', '#00728f'], code: 'https://github.com/SalahDerbas/ShoppingReact', tech: 'React, Firebase',
    text: ['Online store built with React and Firebase.', 'متجر إلكتروني بـ React وFirebase.'] },
  { name: ['Live Chat', 'محادثة مباشرة'], by: 'free', icon: ['chat', '#8e2ea8'], code: 'https://github.com/SalahDerbas/Chat-in-Livewire', tech: 'Laravel, Livewire',
    text: ['Real-time chat with Laravel Livewire.', 'محادثة فورية بـ Laravel Livewire.'] }
];

/* tools shown around the logo in the AI section */
const AI_TOOLS = [
  [['Claude', 'ai-claude'], ['ChatGPT', 'ai-chatgpt'], ['Cursor', 'ai-cursor']],
  [['Claude Code', 'ai-claudecode'], ['DeepSeek', 'ai-deepseek'], ['Kimi', 'ai-kimi'], ['Gemini', 'ai-gemini'], ['Copilot', 'ai-copilot'], ['Codex', 'ai-codex']]
];

const SKILLS = [
  { name: ['AI', 'الذكاء الاصطناعي'], list: [['Claude', 'ai-claude'], ['Claude Code', 'ai-claudecode'], ['ChatGPT', 'ai-chatgpt'], ['Codex', 'ai-codex'], ['Cursor', 'ai-cursor'], ['GitHub Copilot', 'ai-copilot'], ['Gemini', 'ai-gemini'], ['DeepSeek', 'ai-deepseek'], ['Kimi', 'ai-kimi']] },
  { name: ['Backend', 'الواجهة الخلفية'], list: [['PHP', 'php'], ['Laravel', 'laravel'], ['Livewire', 'livewire'], ['Node.js', 'nodejs'], ['Express.js', 'express'], ['Spring Boot', 'spring'], ['Ruby', 'ruby'], ['REST API', '#plug'], ['Payments', '#card']] },
  { name: ['Frontend', 'الواجهة الأمامية'], list: [['React', 'react'], ['Next.js', 'nextjs'], ['Vue', 'vuejs'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Bootstrap', 'bootstrap'], ['HTML5', 'html5'], ['CSS3', 'css3']] },
  { name: ['Databases', 'قواعد البيانات'], list: [['MySQL', 'mysql'], ['MongoDB', 'mongodb'], ['Firebase', 'firebase']] },
  { name: ['Release and testing', 'الإطلاق والاختبار'], list: [['Docker', 'docker'], ['Jenkins', 'jenkins'], ['Linux', 'linux'], ['Jest', 'jest']] },
  { name: ['Everyday tools', 'أدوات يومية'], list: [['Git', 'git'], ['GitHub', 'github'], ['Bitbucket', 'bitbucket'], ['Postman', 'postman'], ['VS Code', 'vscode'], ['PhpStorm', 'phpstorm'], ['Jira', 'jira'], ['Trello', 'trello']] }
];

/* date, title, text. branch: true draws the row on the freelance branch, senior: true adds the Senior badge */
const JOBS = [
  { branch: true, t: ['Apr 2020 – present', 'نيسان 2020 – الآن'], h: ['AI Software Engineer, Freelance', 'مهندس برمجيات بالذكاء الاصطناعي، عمل حر'], p: ['Amman and Damascus. Full stack systems for more than 20 clients, StepsSite, and AI built into the work with Claude, Cursor and ChatGPT.', 'عمّان ودمشق. أنظمة متكاملة لأكثر من 20 عميلاً، وStepsSite، مع توظيف الذكاء الاصطناعي عبر Claude وCursor وChatGPT.'] },
  { senior: true, t: ['Mar 2025 – present', 'آذار 2025 – الآن'], h: ['Full Stack Developer, CSP', 'مطوّر Full Stack، شركة CSP'], p: ['Riyadh, Saudi Arabia. Building the CSP contract platform, Banai AI with Claude and OpenAI inside, and the Nqla transport backend.', 'الرياض، السعودية. تطوير منصة CSP للعقود، وBanai AI بنماذج Claude وOpenAI، والنظام الخلفي لمنصة نقله.'] },
  { t: ['Apr 2023 – May 2025', 'نيسان 2023 – أيار 2025'], h: ['Full Stack Developer, Media World', 'مطوّر Full Stack، شركة Media World'], p: ['Amman, Jordan. Laravel services, mobile APIs and dashboards for 3abee and 3abeeGO.', 'عمّان، الأردن. خدمات Laravel وواجهات للجوال ولوحات تحكم لمنصتي 3abee و3abeeGO.'] },
  { t: ['Sep 2022 – Mar 2023', 'أيلول 2022 – آذار 2023'], h: ['Backend Developer, Geel Tech', 'مطوّر Backend، شركة Geel Tech'], p: ['Amman, Jordan. Connected four payment gateways and shipped APIs for Mazadak, BioFood and FNCS.', 'عمّان، الأردن. ربط أربع بوابات دفع وإطلاق واجهات API لـ Mazadak وBioFood وFNCS.'] },
  { t: ['Jul 2021 – Jul 2022', 'تموز 2021 – تموز 2022'], h: ['Frontend Developer, TandraTech', 'مطوّر Frontend، شركة TandraTech'], p: ['Damascus, Syria. Responsive interfaces with React and JavaScript.', 'دمشق، سوريا. واجهات متجاوبة بـ React وJavaScript.'] },
  { t: ['Sep 2020 – Mar 2021', 'أيلول 2020 – آذار 2021'], h: ['Backend Developer, StorexWeb', 'مطوّر Backend، شركة StorexWeb'], p: ['Damascus, Syria. Rewrote slow database queries and refactored legacy PHP.', 'دمشق، سوريا. إعادة كتابة استعلامات بطيئة وتحسين كود PHP قديم.'] },
  { t: ['Oct 2015 – Jul 2021', 'تشرين الأول 2015 – تموز 2021'], h: ["Bachelor's degree in Software Engineering", 'بكالوريوس في هندسة البرمجيات'], p: ['University of Damascus.', 'جامعة دمشق.'] }
];

/* The "ask" box: question chip, words that lead to the answer, the answer, and a link */
const ASK = [
  { q: ['What do you do?', 'ماذا تعمل؟'], k: /who|what do you do|about|hello|^hi\b|مين|من أنت|ماذا تعمل|شو بتشتغل|مرحبا|السلام/i,
    a: ['I am an AI software engineer based in Amman. I take a product from the first screen to the server it runs on, and add AI where it saves people real work.', 'أنا مهندس برمجيات بالذكاء الاصطناعي في عمّان. آخذ المنتج من أول شاشة حتى الخادم الذي يعمل عليه، وأضيف الذكاء الاصطناعي حيث يوفّر جهداً حقيقياً.'], go: ['#portfolio', 'See the projects', 'شاهد المشاريع'] },
  { q: ['How do you use AI?', 'كيف تستخدم الذكاء الاصطناعي؟'], k: /\bai\b|claude|gpt|openai|cursor|deepseek|kimi|gemini|copilot|codex|llm|ذكاء|كلود/i,
    a: ['In two ways. Inside products: Claude drafts specifications in Banai and OpenAI creates its product images. While I build: Claude Code, Cursor and others help me write code that I review and test myself.', 'بطريقتين. داخل المنتجات: يكتب Claude المواصفات في Banai ويولّد OpenAI صور المنتجات. وأثناء البناء: يساعدني Claude Code وCursor وغيرهما في كتابة كود أراجعه وأختبره بنفسي.'], go: ['#ai', 'More about AI', 'المزيد عن الذكاء الاصطناعي'] },
  { q: ['What is StepsSite?', 'ما هو StepsSite؟'], k: /steps|\bqr\b|menu|restaurant|منيو|مطعم|ستيبس/i,
    a: ['My top personal project: a QR menu platform for restaurants and cafés. Guests order from their phones and the kitchen sees it at once.', 'أفضل مشاريعي الشخصية: منصة منيو QR للمطاعم والمقاهي. يطلب الزبون من هاتفه ويصل الطلب إلى المطبخ فوراً.'], go: ['#product', 'Try the demo', 'جرّب العرض'] },
  { k: /pay|visa|دفع|بوابة|بوابات/i,
    a: ['I have connected PayPal, PayMob, Tap and Visa, and published a Laravel project that puts PayPal, PayMob and Tap behind one interface.', 'ربطت PayPal وPayMob وTap وVisa، ونشرت مشروع Laravel يجمع PayPal وPayMob وTap خلف واجهة واحدة.'], go: ['https://github.com/SalahDerbas/Payment-Gateways', 'View the code', 'شاهد الكود'] },
  { k: /stack|skill|tech|laravel|node|express|next|react|mongo|mysql|docker|php|تقني|مهار|لغات|أدوات/i,
    a: ['Laravel, Node.js and Express on the server. React, Next.js and TypeScript on the screen. MySQL and MongoDB for data, and Docker for release.', 'Laravel وNode.js وExpress على الخادم. React وNext.js وTypeScript على الشاشة. MySQL وMongoDB للبيانات، وDocker للإطلاق.'], go: ['#skills', 'Open the toolbox', 'افتح صندوق الأدوات'] },
  { k: /experience|years|work(ed)? (at|for)|cv|resume|خبر|سنة|سنوات|سيرة/i,
    a: ['More than 6 years, at CSP, Media World, Geel Tech, TandraTech and StorexWeb, with freelance work beside them since 2020.', 'أكثر من 6 سنوات، في CSP وMedia World وGeel Tech وTandraTech وStorexWeb، مع عمل حر منذ 2020.'], go: ['#resume', 'See my experience', 'شاهد خبرتي'] },
  { q: ['Can I hire you?', 'هل أنت متاح للعمل؟'], k: /hire|available|contact|price|cost|freelance|email|phone|whatsapp|توظيف|متاح|تواصل|سعر|كلفة|تكلفة|واتساب|رقم/i,
    a: ['Yes. I am open to freelance projects, full-time roles and long-term work. Send me a short message about what you need.', 'نعم. متاح للمشاريع الحرة والوظائف بدوام كامل والعمل الطويل الأمد. أرسل لي رسالة قصيرة عما تحتاجه.'], go: ['#contact', 'Contact me', 'تواصل معي'] },
  { k: /project|portfolio|work|banai|nqla|wasl|mosque|مشروع|مشاريع|أعمال|وصل|نقل|جامع/i,
    a: ['StepsSite, 3abeeGO, 3abee, Banai AI and Wasl are good places to start. In total I have delivered more than 40 projects.', 'ابدأ بـ StepsSite و3abeeGO و3abee وBanai AI ووصل. وفي المجموع سلّمت أكثر من 40 مشروعاً.'], go: ['#portfolio', 'See the projects', 'شاهد المشاريع'] }
];
const ASK_NONE = { a: ['I have no ready answer for that one. Send it to me on WhatsApp and I will reply myself.', 'لا أملك إجابة جاهزة عن هذا. أرسله لي على واتساب وسأجيبك بنفسي.'], go: ['', 'Send the question', 'أرسل السؤال'] };

const MENU = [
  { n: ['Fattoush', 'فتوش'], p: 2.5, c: '#5fae4b' },
  { n: ['Shawarma', 'شاورما'], p: 3.25, c: '#c9772b' },
  { n: ['Lemon mint', 'ليمون ونعنع'], p: 1.75, c: '#e6cf3a' },
  { n: ['Kunafa', 'كنافة'], p: 2, c: '#f08a24' }
];

const STRIP = ['StepsSite', 'نقله', 'Banai', 'جامع النور', 'Wasl', 'حفظة وفرسان', '3abeeGO', 'وصل', 'CSP', 'مُعين', 'Mazadak', 'BioFood'];
