import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import AboutContent from '@/components/about/AboutContent';
import Instructors from '@/components/home/Instructors';

export const metadata: Metadata = {
  title: 'About Us | Expert_b Computer Courses Academy',
  description: 'Computer training institute in Kasur led by CEO Abid Rafique, with online and in-person classes.',
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" crumb="About" />
      <AboutContent />
      <Instructors />
    </>
  );
}
