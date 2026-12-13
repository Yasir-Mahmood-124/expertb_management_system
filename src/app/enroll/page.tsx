import { redirect } from 'next/navigation';
import { enrollLink } from '@/data/site';

// Enroll form removed: /enroll goes straight to the institute's WhatsApp.
export default function EnrollPage() {
  redirect(enrollLink());
}