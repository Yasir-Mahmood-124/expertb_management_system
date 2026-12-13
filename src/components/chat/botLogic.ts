import { allCourses, type Course } from '@/data/courses';
import { site, enrollLink, whatsappLink, telHref } from '@/data/site';

export type BotAction = { label: string; say?: string; href?: string };
export type BotReply = { text: string; actions?: BotAction[] };

const norm = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
const has = (n: string, kw: string) => n.includes(norm(kw));
const anyOf = (n: string, kws: string[]) => kws.some((k) => has(n, k));

const WA: BotAction = { label: 'Chat on WhatsApp', href: enrollLink() };

export const quickActions: BotAction[] = [
  { label: 'Our courses', say: 'courses' },
  { label: 'How to enroll', say: 'how to enroll' },
  { label: 'Fees & offers', say: 'fees' },
  { label: 'Timings', say: 'timings' },
  { label: 'Location', say: 'address' },
];

export const greeting: BotReply = {
  text: `Assalam o Alaikum! 👋 I'm the ${site.short} assistant. Ask me about our courses, fees, timings or admission, or tap an option below.`,
  actions: quickActions,
};

const courseActions = (c: Course): BotAction[] => [
  { label: `Enroll in ${c.short} on WhatsApp`, href: enrollLink(c.title) },
  { label: 'See all courses', say: 'courses' },
];

function findCourses(n: string): Course[] {
  const scored = allCourses
    .map((c) => ({ c, score: c.keywords.filter((k) => has(n, k)).reduce((a, k) => a + k.length, 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  if (scored.length === 0) return [];
  return scored.filter((x) => x.score === scored[0].score).map((x) => x.c);
}

export function getReply(input: string): BotReply {
  const n = norm(input);
  const matched = findCourses(n);

  const wantsFees = anyOf(n, ['fee', 'fees', 'price', 'cost', 'charges', 'kitni', 'kitna', 'paisa', 'discount', 'offer', 'offers']);
  const wantsTiming = anyOf(n, ['timing', 'timings', 'time', 'batch', 'batches', 'schedule', 'shift', 'class time']);
  const wantsDuration = anyOf(n, ['duration', 'how long', 'months', 'kitne months', 'kitna time']);
  const wantsEnroll = anyOf(n, ['enroll', 'enrol', 'admission', 'admissions', 'join', 'register', 'apply', 'dakhla', 'book']);

  // A specific course was named
  if (matched.length > 1) {
    return {
      text: 'Which of these do you mean?',
      actions: matched.map((c) => ({ label: c.title, say: c.title })),
    };
  }
  if (matched.length === 1) {
    const c = matched[0];
    let extra = '';
    if (wantsFees) extra = `\n\nFees depend on the batch and current offers. ${site.short} has had up to 30% off course fees and 50% off registration for early enrollees. Message the team on WhatsApp for today's fee.`;
    else if (wantsTiming) extra = '\n\nWe run Morning, Afternoon and Evening batches. The team will confirm which seats are open.';
    else if (wantsDuration) extra = '\n\nThe duration depends on the batch. The team will tell you the exact length on WhatsApp.';
    else if (wantsEnroll) extra = '\n\nTap below and WhatsApp opens with the course name already written for you. Just press send.';
    return { text: `${c.title}: ${c.summary}${extra}`, actions: courseActions(c) };
  }

  if (anyOf(n, ['salam', 'assalam', 'aoa', 'hello', 'hi', 'hey', 'hy'])) return greeting;

  if (anyOf(n, ['courses', 'course', 'programs', 'program', 'list', 'kya kya', 'subjects', 'sikha', 'sikhate'])) {
    return {
      text: `We teach ${allCourses.length} courses. Tap one to learn more:`,
      actions: allCourses.map((c) => ({ label: c.short, say: c.title })),
    };
  }

  if (wantsEnroll) {
    return {
      text: 'Enrolling is easy: tap the button below and WhatsApp opens with the institute number. Send the message and our team will reply with the current batch details.',
      actions: [WA],
    };
  }

  if (wantsFees) {
    return {
      text: `Fees depend on the course and the current batch. ${site.short} has had up to 30% off course fees and 50% off registration for early enrollees. Please ask the team on WhatsApp for today's exact fee.`,
      actions: [{ label: 'Ask fee on WhatsApp', href: whatsappLink(`Assalam o Alaikum, please tell me the course fees at ${site.name}.`) }],
    };
  }

  if (wantsTiming) {
    return {
      text: 'We run Morning, Afternoon and Evening batches, online and in-person. The team will confirm the open seats for your preferred time.',
      actions: [WA],
    };
  }

  if (wantsDuration) {
    return { text: 'The duration depends on the course and batch. Message the team and they will tell you the exact length.', actions: [WA] };
  }

  if (anyOf(n, ['address', 'location', 'where', 'kahan', 'kidhar', 'place', 'kasur', 'map', 'direction', 'directions'])) {
    return {
      text: `📍 ${site.address}`,
      actions: [{ label: 'Open in Google Maps', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.name + ' ' + site.address)}` }],
    };
  }

  if (anyOf(n, ['phone', 'number', 'call', 'contact', 'email', 'mail', 'whatsapp', 'raabta'])) {
    return {
      text: `📞 ${site.phones.join(' or ')}\n✉️ ${site.email}`,
      actions: [WA, ...site.phones.map((p) => ({ label: `Call ${p}`, href: telHref(p) }))],
    };
  }

  if (anyOf(n, ['online', 'in person', 'physical', 'onsite', 'ghar', 'home'])) {
    return { text: 'You can attend online or in-person at our Kasur campus. Both are available for our courses.', actions: [WA] };
  }

  if (anyOf(n, ['certificate', 'certification', 'certified', 'sanad'])) {
    return { text: 'Yes, you receive a certificate when you complete a course.' };
  }

  if (anyOf(n, ['urdu', 'english', 'language', 'zubaan'])) {
    return { text: 'Classes are taught in Urdu and English. You can choose the language you are comfortable with.' };
  }

  if (anyOf(n, ['thanks', 'thank', 'thank you', 'shukriya', 'jazakallah', 'shukria'])) {
    return { text: "You're welcome! 😊 Message us anytime if you have more questions.", actions: [WA] };
  }

  if (anyOf(n, ['bye', 'allah hafiz', 'khuda hafiz', 'goodbye'])) {
    return { text: 'Allah Hafiz! Hope to see you at the institute soon. 🌟' };
  }

  return {
    text: "I'm not sure about that one. You can pick a topic below, or ask our team directly on WhatsApp and they will help you.",
    actions: [...quickActions, WA],
  };
}
