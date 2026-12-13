const ev = (folder: string, files: string[]) => files.map((f) => `/images/events/${folder}/${f}`);

export type EventItem = { id: number; title: string; images: string[] };

export const events: EventItem[] = [
  { id: 1, title: 'Interactive Class Session', images: ev('event-1', ['img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg']) },
  { id: 2, title: 'Forex Trading Seminar', images: ev('event-2', ['img5.jpg', 'img6.jpg', 'img7.jpg', 'img8.jpg']) },
  { id: 3, title: 'Farewell Party and Certificate Distribution', images: ev('event-3', ['img9.jpg', 'img10.jpg', 'img11.jpg', 'img12.jpg']) },
  { id: 4, title: 'Expert_b Cricket Match', images: ev('event-4', ['img14.jpg', 'img15.jpg']) },
];