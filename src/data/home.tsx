import { allCourses } from './courses';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
import BrushIcon from '@mui/icons-material/Brush';
import PaletteIcon from '@mui/icons-material/Palette';
import ComputerIcon from '@mui/icons-material/Computer';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import SettingsIcon from '@mui/icons-material/Settings';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import CampaignIcon from '@mui/icons-material/Campaign';
import DrawIcon from '@mui/icons-material/Draw';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import CodeIcon from '@mui/icons-material/Code';
import SchoolIcon from '@mui/icons-material/School';
import GroupsIcon from '@mui/icons-material/Groups';
import EventNoteIcon from '@mui/icons-material/EventNote';
import MenuBookIcon from '@mui/icons-material/MenuBook';

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '/courses' },
  { label: 'About', href: '/about' },
  { label: 'Instructors', href: '/instructors' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export const features = [
  { icon: LaptopMacIcon, title: 'Online courses', text: 'Over 200 video courses you can follow at your own pace, on your laptop or phone, with lifetime access.' },
  { icon: WorkspacePremiumIcon, title: 'Earn a certificate', text: 'Pass the final project and get a certificate you can add to your CV and professional profile.' },
  { icon: CastForEducationIcon, title: 'Learn from experts', text: 'Every course is taught by a practitioner who answers your questions in live sessions and the course forum.' },
];

export const stats = [
  { icon: SchoolIcon, value: '3,000+', label: 'Success stories' },
  { icon: GroupsIcon, value: '320+', label: 'Trusted tutors' },
  { icon: EventNoteIcon, value: '1,000+', label: 'Live schedules' },
  { icon: MenuBookIcon, value: '587+', label: 'Courses' },
];

export const courses = allCourses.slice(0, 3);

export const categories = allCourses.map((c) => ({ icon: c.icon, name: c.short }));

export const instructors = [
  { name: 'Abid Rafique', role: 'CEO and Founder', image: '/images/instructors/abid.png' },
  { name: 'Yasir Mehmood ', role: 'Senior Software Developer ', image: '/images/instructors/yasir.png' },
  { name: 'Mr. Sajid Rafique ', role: 'Advanced Excel & Power BI Instructor', image: '/images/instructors/sajid.jpg' },
  { name: 'Zaiba Akram', role: 'UI/UX & Advanced Excel Instructor', image: '/images/instructors/zaiba.png' },
  { name: 'Muhammad Azam  Saeed', role: ' Video Editing Instructor', image: '/images/instructors/azam.png' },
];

export const testimonials = [
  { name: 'Roger Scott', role: 'Marketing Manager', text: 'Clear lessons, real projects and teachers who reply quickly. I finished two courses while working full-time.' },
  { name: 'Sarah Johnson', role: 'Software Engineer', text: 'The courses here transformed my career. I went from a junior developer to a senior position in just one year.' },
  { name: 'Michael Chen', role: 'Data Analyst', text: 'Amazing learning platform with excellent instructors. The practical projects really helped me apply what I learned.' },
];



export const faqs = [
  { q: 'Do I get a certificate after finishing a course?', a: 'Yes. When you pass the final project you can download a verified certificate and share it on your CV or profile.' },
  { q: 'Can I learn on my phone?', a: 'Yes. All lessons work on phones, tablets and laptops, and your progress syncs across devices.' },
  { q: 'Is there a refund policy?', a: 'You can ask for a full refund within 14 days of buying a course if you have completed less than 20% of it.' },
  { q: 'How long do I have access to a course?', a: 'Access is for life. You can come back to any lesson whenever you want, including future updates.' },
];
