import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import ContactContent from '@/components/contact/ContactContent';

export const metadata: Metadata = {
  title: 'Contact | Expert_b Computer Courses Academy',
  description: 'Call, email or visit Expert_b Computer Courses Academy in Kasur.',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact" />
      <ContactContent />
    </>
  );
}
