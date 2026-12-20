export interface SubTopic {
  id: string;
  title: string;
  desc: string;
}

export interface RoadmapResource {
  title: string;
  url: string;
  kind: 'bullet' | 'course';
}

export interface RoadmapNode {
  id: string;
  label: string;
  labelAr: string;
  row: number;
  color: 'accent' | 'blue' | 'orange' | 'pink' | 'violet' | 'cyan' | 'yellow' | 'red';
  desc: string;
  subTopics: SubTopic[];
  resources: RoadmapResource[];
}

export interface GraphEdge {
  from: string;
  to: string;
}

export const frontendBeginnerNodes: RoadmapNode[] = [
  {
    id: 'html',
    label: 'HTML',
    labelAr: 'لغة ترميز النصوص التشعبية',
    row: 0,
    color: 'orange',
    desc: 'The skeleton of every web page: elements, tags, headings and forms. Everything else is built on top of it — الهيكل العظمي لأي موقع.',
    subTopics: [
      { id: 'h1', title: 'Basic tags & elements', desc: 'الوسوم الأساسية — Learn <h1>, <p>, <a>, <img> and how a page is built from them' },
      { id: 'h2', title: 'Semantic HTML', desc: 'العناصر الدلالية — Use <header>, <main>, <footer> so browsers and people understand your page' },
      { id: 'h3', title: 'Forms & inputs', desc: 'النماذج والحقول — Build login and search pages with forms and inputs' },
      { id: 'h4', title: 'Accessibility', desc: 'إمكانية الوصول — alt and aria attributes to make your site work for everyone' },
    ],
    resources: [
      {
        title: 'HTML Fast Track (Bullet)',
        url: 'https://www.youtube.com/watch?v=Pwatx1n1Ws0&t=1s',
        kind: 'bullet',
      },
      {
        title: 'HTML Full Course',
        url: 'https://www.youtube.com/watch?v=qfPUMV9J5yw&t=10s',
        kind: 'course',
      },
    ],
  },
  {
    id: 'css',
    label: 'CSS',
    labelAr: 'صفحات الأنماط المتتالية',
    row: 1,
    color: 'blue',
    desc: 'The beauty layer: colors, fonts and flexible layouts. CSS turns your HTML skeleton into a polished page — الجمال والتنسيق.',
    subTopics: [
      { id: 'c1', title: 'Selectors & properties', desc: 'المحددات والخصائص — Target any element and style it' },
      { id: 'c2', title: 'The Box Model', desc: 'الصندوق والتباعد — Margins, padding and borders: the most important concept in CSS' },
      { id: 'c3', title: 'Flexbox & Grid', desc: 'أنظمة التخطيط — Modern layout systems for pages that fit every screen' },
      { id: 'c4', title: 'Responsive Design', desc: 'التصميم المتجاوب — Media queries so your site works on mobile and desktop' },
    ],
    resources: [
      {
        title: 'CSS Fast Track (Bullet)',
        url: 'https://www.youtube.com/watch?v=Pwatx1n1Ws0&t=1s',
        kind: 'bullet',
      },
      {
        title: 'CSS Full Course',
        url: 'https://www.youtube.com/watch?v=qyVkLebgfzY&t=56s',
        kind: 'course',
      },
    ],
  },
  {
    id: 'js',
    label: 'JavaScript',
    labelAr: 'لغة جافا سكريبت',
    row: 2,
    color: 'yellow',
    desc: 'The language of interactivity: variables, functions and events. JavaScript makes your page respond to the user — التفاعل والحيوية.',
    subTopics: [
      { id: 'j1', title: 'Variables & data types', desc: 'المتغيرات والأنواع — let, const, strings, numbers, arrays and objects' },
      { id: 'j2', title: 'Functions, conditions & loops', desc: 'الدوال والشروط والحلقات — if/switch and for/while: the logic of your program' },
      { id: 'j3', title: 'DOM Manipulation', desc: 'التعامل مع العناصر — Edit the page directly from your code' },
      { id: 'j4', title: 'Async / Await', desc: 'العمليات غير المتزامنة — Promises and fetching data from a server' },
    ],
    resources: [
      {
        title: 'JavaScript Fast Track (Bullet)',
        url: 'https://www.youtube.com/watch?v=NKY0Fx68OlE&t=4196s',
        kind: 'bullet',
      },
      {
        title: 'JavaScript Full Course',
        url: 'https://www.youtube.com/watch?v=GM6dQBmc-Xg&list=PLDoPjvoNmBAx3kiplQR_oeDqLDBUDYwVv',
        kind: 'course',
      },
    ],
  },
  {
    id: 'git',
    label: 'Git & GitHub',
    labelAr: 'نظام التحكم بالإصدارات',
    row: 3,
    color: 'accent',
    desc: 'Save your project history and collaborate with a team. Git tracks every change, GitHub hosts your code in the cloud — احفظ تاريخ مشروعك وتعاون مع فريقك.',
    subTopics: [
      { id: 'g1', title: 'Git basics', desc: 'أساسيات Git — init, add, commit: save restore points in your project any time' },
      { id: 'g2', title: 'Branches & merging', desc: 'الفروع والدمج — Work on new features without breaking the main code' },
      { id: 'g3', title: 'GitHub & repositories', desc: 'المستودعات — push and pull: publish your code and collaborate with others' },
      { id: 'g4', title: 'Pull Requests', desc: 'طلبات الدمج — Review code with your team before merging it' },
    ],
    resources: [
      {
        title: 'Git & GitHub Fast Track (Bullet)',
        url: 'https://www.youtube.com/watch?v=N7qWNQxFq90&t=138s',
        kind: 'bullet',
      },
      {
        title: 'Git & GitHub Full Course',
        url: 'https://www.youtube.com/watch?v=ACOiGZoqC8w&list=PLDoPjvoNmBAw4eOj58MZPakHjaO3frVMF',
        kind: 'course',
      },
    ],
  },
  {
    id: 'npm',
    label: 'npm',
    labelAr: 'مدير حزم Node',
    row: 4,
    color: 'red',
    desc: 'The package manager of the JavaScript world: install ready-made libraries with one command and manage your project dependencies — مدير الحزم.',
    subTopics: [
      { id: 'n1', title: 'package.json', desc: 'هوية مشروعك — Your project\'s identity: name, scripts and dependencies in one file' },
      { id: 'n2', title: 'Installing packages', desc: 'تثبيت الحزم — npm install, dependencies vs devDependencies' },
      { id: 'n3', title: 'Scripts & commands', desc: 'السكربتات والأوامر — Run builds, tests and your local dev server' },
    ],
    resources: [
      {
        title: 'npm Course',
        url: 'https://www.youtube.com/watch?v=cqEDJkWU-FI',
        kind: 'bullet',
      },
    ],
  },
  {
    id: 'react',
    label: 'React',
    labelAr: 'مكتبة ريأكت',
    row: 5,
    color: 'cyan',
    desc: 'Build interfaces from components: the most popular library for making fast, scalable modern apps — بناء الواجهات بالمكونات.',
    subTopics: [
      { id: 'r1', title: 'Components & props', desc: 'المكونات والخصائص — Split your UI into small reusable pieces' },
      { id: 'r2', title: 'State & events', desc: 'الحالة والأحداث — Make a component remember things and react to the user' },
      { id: 'r3', title: 'Hooks', desc: 'الخطافات — useState and useEffect: the heart of modern React' },
      { id: 'r4', title: 'Lists & conditional rendering', desc: 'القوائم والعرض الشرطي — Render data and show/hide elements conditionally' },
    ],
    resources: [
      {
        title: 'React Fast Track (Bullet)',
        url: 'https://www.youtube.com/watch?v=fJSFus0pxZI&t=6s',
        kind: 'bullet',
      },
      {
        title: 'React Full Course',
        url: 'https://www.youtube.com/watch?v=PmZdQ4MiqwQ&list=PLOORLoXkJA58',
        kind: 'course',
      },
    ],
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    labelAr: 'إطار عمل تايلويند',
    row: 6,
    color: 'blue',
    desc: 'Design at lightning speed: ready-made utility classes you use right in your HTML instead of long CSS files — صمّم بسرعة البرق.',
    subTopics: [
      { id: 't1', title: 'Utility-First philosophy', desc: 'فلسفة الأدوات المساعدة — Why small classes beat big CSS files' },
      { id: 't2', title: 'Spacing & colors', desc: 'التنسيق والتباعد — Padding, margin, colors and fonts in one touch' },
      { id: 't3', title: 'Responsive & hover states', desc: 'التجاوب والتفاعل — sm: md: lg: and hover: prefixes made easy' },
    ],
    resources: [
      {
        title: 'Tailwind CSS Course',
        url: 'https://www.youtube.com/watch?v=Pk3hhCJG2Dk&t=525s',
        kind: 'bullet',
      },
    ],
  },
  {
    id: 'vitest',
    label: 'Vitest',
    labelAr: 'أداة اختبار الكود',
    row: 7,
    color: 'violet',
    desc: 'Test your code automatically before users ever see it: write fast tests and be confident in every line — اختبر كودك تلقائياً.',
    subTopics: [
      { id: 'v1', title: 'Why write tests?', desc: 'لماذا نكتب اختبارات — Catch bugs early and change your code with confidence' },
      { id: 'v2', title: 'Your first test', desc: 'أول اختبار لك — describe, it and expect: the skeleton of every test' },
      { id: 'v3', title: 'Code Coverage', desc: 'تغطية الكود — Know how much of your code is covered by tests' },
    ],
    resources: [
      {
        title: 'Vitest Course',
        url: 'https://www.youtube.com/watch?v=6dOpQIwyV6g&t=180s',
        kind: 'bullet',
      },
    ],
  },
];

export const frontendBeginnerEdges: GraphEdge[] = [
  { from: 'html', to: 'css' },
  { from: 'css', to: 'js' },
  { from: 'js', to: 'git' },
  { from: 'git', to: 'npm' },
  { from: 'npm', to: 'react' },
  { from: 'react', to: 'tailwind' },
  { from: 'tailwind', to: 'vitest' },
];
