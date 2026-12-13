import PaletteIcon from '@mui/icons-material/Palette';
import CampaignIcon from '@mui/icons-material/Campaign';
import CodeIcon from '@mui/icons-material/Code';
import VideocamIcon from '@mui/icons-material/Videocam';
import TableChartIcon from '@mui/icons-material/TableChart';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import TerminalIcon from '@mui/icons-material/Terminal';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import PsychologyIcon from '@mui/icons-material/Psychology';
import MovieCreationIcon from '@mui/icons-material/MovieCreation';

export type Course = {
  slug: string;
  title: string;
  short: string;
  category: string;
  summary: string;
  icon: typeof PaletteIcon;
  /** Words the chatbot uses to recognise this course (lowercase). */
  keywords: string[];
};

export const allCourses: Course[] = [
  {
    slug: 'graphic-designing-ai',
    title: 'Graphic Designing + AI',
    short: 'Graphic Designing + AI',
    category: 'Design',
    summary: 'Learn professional design tools and use AI to create logos, social media posts and branding faster.',
    icon: PaletteIcon,
    keywords: ['graphic', 'graphics', 'graphic designing', 'photoshop', 'illustrator', 'canva', 'logo', 'branding'],
  },
  {
    slug: 'digital-media-marketing-ai',
    title: 'Digital Media Marketing + AI',
    short: 'Digital Media Marketing + AI',
    category: 'Marketing',
    summary: 'Run social media campaigns, grow pages and bring customers to a business online, with AI tools for content and ads.',
    icon: CampaignIcon,
    keywords: ['marketing', 'digital marketing', 'digital media', 'social media', 'smm', 'facebook ads', 'ads', 'seo'],
  },
  {
    slug: 'full-stack-web-development',
    title: 'Full Stack Web Development',
    short: 'Full Stack Web Development',
    category: 'Development',
    summary: 'Build complete websites with React.js, Node.js, Express.js and MongoDB.',
    icon: CodeIcon,
    keywords: ['full stack', 'fullstack', 'web', 'web development', 'website', 'react', 'node', 'mern', 'developer', 'html'],
  },
  {
    slug: 'video-editing',
    title: 'Video Editing',
    short: 'Video Editing',
    category: 'Creative',
    summary: 'Edit videos for YouTube, Instagram and clients: cutting, effects, colour, sound and exporting.',
    icon: VideocamIcon,
    keywords: ['video', 'video editing', 'editing', 'editor', 'premiere', 'capcut', 'after effects', 'reels'],
  },
  {
    slug: 'advanced-excel-ai',
    title: 'Advanced Excel + AI',
    short: 'Advanced Excel + AI',
    category: 'Office & Data',
    summary: 'Master formulas, pivot tables, dashboards and automation in Excel, and use AI to finish data work faster.',
    icon: TableChartIcon,
    keywords: ['excel', 'advanced excel', 'power bi', 'spreadsheet', 'pivot', 'dashboard'],
  },
  {
    slug: 'ui-ux-designing-ai',
    title: 'UI/UX Designing + AI',
    short: 'UI/UX Designing + AI',
    category: 'Design',
    summary: 'Design apps and websites people enjoy using with Figma, wireframes and prototypes, with AI to speed up your workflow.',
    icon: DesignServicesIcon,
    keywords: ['ui', 'ux', 'ui ux', 'uiux', 'figma', 'wireframe', 'prototype', 'app design'],
  },
  {
    slug: 'forex-trading',
    title: 'Forex Trading',
    short: 'Forex Trading',
    category: 'Trading',
    summary: 'Understand currency markets, charts and risk management from the basics.',
    icon: CurrencyExchangeIcon,
    keywords: ['forex', 'trading', 'trade', 'trader', 'currency', 'chart', 'charts'],
  },
  {
    slug: 'python-programming',
    title: 'Python Programming',
    short: 'Python Programming',
    category: 'Development',
    summary: 'Start programming from zero with Python: logic, functions, files and small real projects.',
    icon: TerminalIcon,
    keywords: ['python', 'programming', 'coding', 'code', 'programmer'],
  },
  {
    slug: 'freelancing',
    title: 'Freelancing',
    short: 'Freelancing',
    category: 'Career',
    summary: 'Learn how to create profiles, find clients, send proposals and earn online on Fiverr, Upwork and more.',
    icon: LaptopMacIcon,
    keywords: ['freelancing', 'freelance', 'freelancer', 'fiverr', 'upwork', 'earn online', 'online earning'],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    short: 'Artificial Intelligence',
    category: 'AI',
    summary: 'Understand AI and use tools like ChatGPT to write, research, automate work and build skills for the future.',
    icon: PsychologyIcon,
    keywords: ['artificial intelligence', 'ai course', 'chatgpt', 'gpt', 'machine learning', 'prompt', 'prompting'],
  },
  {
    slug: 'ai-video-creation',
    title: 'AI Video Creation',
    short: 'AI Video Creation',
    category: 'AI',
    summary: 'Create videos, voiceovers and ads using AI tools, without cameras or expensive equipment.',
    icon: MovieCreationIcon,
    keywords: ['video', 'ai video', 'ai video creation', 'video creation', 'ai videos', 'veo', 'sora', 'runway'],
  },
];
