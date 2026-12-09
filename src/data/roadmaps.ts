export interface RoadmapCard {
  slug: string;
  title: string;
  desc: string;
  icon: string;
  nodes: number;
  hours: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  featured?: boolean;
}

export const roadmaps: RoadmapCard[] = [
  {
    slug: 'frontend-beginner',
    title: 'Frontend Beginner',
    desc: 'ابدأ من الصفر — Start from zero: HTML, CSS, JavaScript, then Git & GitHub, npm, React, Tailwind and Vitest, in the right order.',
    icon: 'Layout',
    nodes: 8,
    hours: 120,
    level: 'Beginner',
    featured: true,
  },
  {
    slug: 'frontend',
    title: 'Frontend',
    desc: 'كل ما تحتاجه لتصبح مطوّر واجهات محترف — Everything to become a professional frontend developer: modern frameworks, state management, performance.',
    icon: 'MonitorSmartphone',
    nodes: 32,
    hours: 260,
    level: 'Intermediate',
  },
  {
    slug: 'backend',
    title: 'Backend',
    desc: 'تعلّم بناء الخدمات الخلفية — Learn to build APIs, databases, authentication and deployment on servers.',
    icon: 'Server',
    nodes: 28,
    hours: 240,
    level: 'Intermediate',
  },
  {
    slug: 'devops',
    title: 'DevOps',
    desc: 'أتمتة عمليات التطوير والنشر — Automate development and deployment: containers, CI/CD pipelines, monitoring and cloud infrastructure.',
    icon: 'Infinity',
    nodes: 25,
    hours: 200,
    level: 'Advanced',
  },
  {
    slug: 'fullstack',
    title: 'Full Stack',
    desc: 'مسار شامل للواجهة والخلفية — A complete path covering both frontend and backend, from idea to deployed app.',
    icon: 'Layers',
    nodes: 40,
    hours: 320,
    level: 'Intermediate',
  },
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    desc: 'أساسيات تعلّم الآلة والنماذج اللغوية — Machine learning basics and building smart apps on top of LLMs.',
    icon: 'Brain',
    nodes: 22,
    hours: 180,
    level: 'Advanced',
  },
  {
    slug: 'react',
    title: 'React',
    desc: 'تعمّق في React — Go deep on React: Hooks, state management, performance and advanced patterns.',
    icon: 'Atom',
    nodes: 18,
    hours: 90,
    level: 'Intermediate',
  },
  {
    slug: 'ux-design',
    title: 'UX Design',
    desc: 'تصميم تجارب رقمية — From user research to prototypes: design digital experiences that are beautiful and easy to use.',
    icon: 'PenTool',
    nodes: 16,
    hours: 80,
    level: 'Beginner',
  },
  {
    slug: 'typescript',
    title: 'TypeScript',
    desc: 'أضف الأنواع إلى JavaScript — Add types to JavaScript and write safer, easier-to-maintain code.',
    icon: 'FileCode',
    nodes: 12,
    hours: 40,
    level: 'Intermediate',
  },
  {
    slug: 'python',
    title: 'Python',
    desc: 'لغة البرمجة الأشهر — The most popular language: basics, data analysis, automation and AI.',
    icon: 'Terminal',
    nodes: 20,
    hours: 110,
    level: 'Beginner',
  },
  {
    slug: 'sql',
    title: 'SQL',
    desc: 'لغة قواعد البيانات — The language of databases: queries, design, optimization and indexing.',
    icon: 'Database',
    nodes: 10,
    hours: 35,
    level: 'Beginner',
  },
  {
    slug: 'system-design',
    title: 'System Design',
    desc: 'تصميم الأنظمة الكبيرة — Design large scalable systems: distribution, caching and architecture.',
    icon: 'Network',
    nodes: 15,
    hours: 70,
    level: 'Advanced',
  },
];
