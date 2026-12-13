import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import ContactContent from '@/components/contact/ContactContent';

export const metadata: Metadata = {
  title: 'Contact | Expert_b Computer Courses Institute',
  description: 'Call, email or visit Expert_b Computer Courses Institute in Kasur.',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact" image={{ src: '/images/hero/students-class.jpg', focus: 'center 40%' }} />
      <ContactContent />
    </>
  );
}
