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
    title: 'Frontend',
    desc: 'ابدأ من الصفر — Start from zero: HTML, CSS, JavaScript, then Git & GitHub, npm, React, Tailwind and Vitest, in the right order.',
    icon: 'Layout',
    nodes: 8,
    hours: 120,
    level: 'Beginner',
    featured: true,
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
    slug: 'flutter',
    title: 'Flutter / Mobile',
    desc: 'تطوير تطبيقات الهواتف الذكية — Build cross-platform mobile apps with Flutter and Dart.',
    icon: 'MonitorSmartphone',
    nodes: 20,
    hours: 160,
    level: 'Beginner',
  },
  {
    slug: 'data-science',
    title: 'Data Science',
    desc: 'تحليلات البيانات وتعلم الآلة — Data analysis, visualization, statistics and machine learning with Python.',
    icon: 'Database',
    nodes: 22,
    hours: 190,
    level: 'Intermediate',
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    desc: 'أمن المعلومات وحماية الشبكات — Information security, ethical hacking, network defense and cryptography.',
    icon: 'Terminal',
    nodes: 24,
    hours: 210,
    level: 'Advanced',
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
];
