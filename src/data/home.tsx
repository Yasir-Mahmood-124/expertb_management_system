import { allCourses } from './courses';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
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

export const courses = allCourses.slice(0, 3);


export const instructors = [
  { name: 'Abid Rafique', role: 'CEO and Founder', image: '/images/instructors/abid.png' },
  { name: 'Yasir Mehmood ', role: 'Senior Software Developer ', image: '/images/instructors/yasir.png' },
  { name: 'Mr. Sajid Rafique ', role: 'Advanced Excel & Power BI Instructor', image: '/images/instructors/sajid.jpg' },
  { name: 'Zaiba Akram', role: 'UI/UX & Advanced Excel Instructor', image: '/images/instructors/zaiba.png' },
  { name: 'Muhammad Azam  Saeed', role: ' Video Editing Instructor', image: '/images/instructors/azam.png' },
];

export type Stat = { icon: typeof SchoolIcon; value: number; suffix?: string; label: string };

// Instructor and course counts come from the lists on the site, so they stay accurate.
export const stats: Stat[] = [
  { icon: SchoolIcon, value: 3000, suffix: '+', label: 'Students' },
  { icon: GroupsIcon, value: instructors.length, label: 'Expert instructors' },
  { icon: EventNoteIcon, value: 1000, suffix: '+', label: 'Live schedules' },
  { icon: MenuBookIcon, value: allCourses.length, label: 'Courses' },
];

export const testimonials = [
  { name: 'Ali Raza', role: 'Graphic Design student', text: 'Clear lessons, practical projects and teachers who reply quickly. Everything was explained in Urdu, so it was easy to follow.' },
  { name: 'Ayesha Khan', role: 'Web Development student', text: 'I built my first complete website during the course. The instructors reviewed my work and helped me improve it step by step.' },
  { name: 'Hamza Iqbal', role: 'Digital Marketing student', text: 'The practical projects helped me apply what I learned. I now manage social media pages for local businesses in Kasur.' },
];



export const faqs = [
  { q: 'Do I get a certificate after finishing a course?', a: 'Yes. When you pass the final project you can download a verified certificate and share it on your CV or profile.' },
  { q: 'Can I learn on my phone?', a: 'Yes. All lessons work on phones, tablets and laptops, and your progress syncs across devices.' },
  { q: 'Is there a refund policy?', a: 'You can ask for a full refund within 14 days of buying a course if you have completed less than 20% of it.' },
  { q: 'How long do I have access to a course?', a: 'Access is for life. You can come back to any lesson whenever you want, including future updates.' },
];
