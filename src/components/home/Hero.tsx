'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Box, Container, Typography, Button, Stack, Paper, InputBase, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import SchoolIcon from '@mui/icons-material/School';
import CodeIcon from '@mui/icons-material/Code';
import BrushIcon from '@mui/icons-material/Brush';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import GroupsIcon from '@mui/icons-material/Groups';
import StarIcon from '@mui/icons-material/Star';
import { palette } from '@/theme/palette';

const slides = [
  {
    label: 'Welcome to Expert_b',
    title: 'Learn New Skills Online with Expert Teachers',
    text: 'Practical courses in software, design, business and music, taught by people who do the work every day. Finish a course and earn a certificate.',
    bg: `linear-gradient(115deg, ${palette.bgDark} 0%, ${palette.primaryDark} 60%, ${palette.primary} 100%)`,
    icon: SchoolIcon,
    cards: [
      { icon: PlayCircleIcon, title: '200+ video courses', sub: 'Learn at your own pace' },
      { icon: WorkspacePremiumIcon, title: 'Verified certificates', sub: 'Add them to your CV' },
    ],
  },
  {
    label: 'Web development',
    title: 'Build Real Websites and Get Hired Faster',
    text: 'Go from HTML and CSS to React and Next.js with projects you can show to employers, and mentors who review your code.',
    bg: `linear-gradient(115deg, #2A0A10 0%, ${palette.bgDark} 45%, ${palette.primaryDark} 100%)`,
    icon: CodeIcon,
    cards: [
      { icon: GroupsIcon, title: '320+ trusted tutors', sub: 'Live Q&A every week' },
      { icon: StarIcon, title: '4.9 average rating', sub: 'From 3,000+ students' },
    ],
  },
  {
    label: 'Design and creativity',
    title: 'Turn Your Creative Ideas into a Career',
    text: 'UI/UX, graphic design and photo editing courses with step-by-step lessons, feedback on your work and a portfolio at the end.',
    bg: `linear-gradient(115deg, ${palette.primaryDark} 0%, ${palette.primary} 55%, #FF6B6B 100%)`,
    icon: BrushIcon,
    cards: [
      { icon: PlayCircleIcon, title: '1,000+ live sessions', sub: 'Learn with other students' },
      { icon: WorkspacePremiumIcon, title: 'Portfolio ready', sub: 'Finish with real work' },
    ],
  },
];

const floatSx = (delay: number) => ({
  '@keyframes floatY': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
  animation: `floatY 4.5s ease-in-out ${delay}s infinite`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
});

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (n: number) => setIndex((n + slides.length) % slides.length);
  const s = slides[index];

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{ position: 'relative', color: 'white', overflow: 'hidden', minHeight: { xs: 640, md: 620 }, display: 'flex', alignItems: 'center' }}
    >
      {slides.map((sl, i) => (
        <Box key={i} sx={{ position: 'absolute', inset: 0, background: sl.bg, opacity: i === index ? 1 : 0, transition: 'opacity 0.9s ease' }} />
      ))}

      <Box sx={{ position: 'absolute', top: -120, right: -120, width: 420, height: 420, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)' }} />
      <Box sx={{ position: 'absolute', bottom: -160, left: '35%', width: 360, height: 360, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.12)' }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 8, md: 10 } }}>
        <Box key={index} sx={{
          display: 'grid', gap: 6, alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
          '@keyframes slideIn': { from: { opacity: 0, transform: 'translateX(40px)' }, to: { opacity: 1, transform: 'none' } },
          animation: 'slideIn 0.7s ease',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}>
          <Box>
            <Box sx={{ display: 'inline-block', px: 2, py: 0.6, mb: 3, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.15)', fontSize: 14, fontWeight: 600 }}>
              {s.label}
            </Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3.4rem' }, mb: 3 }}>{s.title}</Typography>
            <Typography sx={{ maxWidth: 520, opacity: 0.88, mb: 4, lineHeight: 1.8 }}>{s.text}</Typography>

            <Paper sx={{ display: 'flex', alignItems: 'center', p: 0.75, pl: 2, maxWidth: 500, mb: 3, borderRadius: 3 }}>
              <SearchIcon color="action" />
              <InputBase placeholder="What do you want to learn?" sx={{ flex: 1, ml: 1.5 }} inputProps={{ 'aria-label': 'search courses' }} />
              <Button variant="contained" component={Link} href="/courses">Search</Button>
            </Paper>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="contained" size="large" component={Link} href="/courses"
                sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: '#f3f3f3' } }}>
                Explore Courses
              </Button>
              <Button variant="outlined" size="large" component={Link} href="/contact"
                sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.7)', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                Contact Us
              </Button>
            </Stack>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, position: 'relative', height: 420, alignItems: 'center', justifyContent: 'center' }}>
            <Box sx={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.1)', border: '2px dashed rgba(255,255,255,0.3)' }} />
            <Box sx={{ width: 260, height: 260, borderRadius: '50%', bgcolor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}>
              <s.icon sx={{ fontSize: 130, color: 'primary.main' }} />
            </Box>
            {s.cards.map((c, i) => (
              <Paper key={c.title} sx={{
                position: 'absolute', p: 2, pr: 3, display: 'flex', gap: 1.5, alignItems: 'center', color: 'text.primary',
                top: i === 0 ? 20 : 'auto', bottom: i === 1 ? 20 : 'auto',
                left: i === 0 ? -10 : 'auto', right: i === 1 ? -10 : 'auto',
                boxShadow: '0 12px 30px rgba(0,0,0,0.25)', ...floatSx(i * 1.2),
              }}>
                <c.icon sx={{ fontSize: 36, color: 'primary.main' }} />
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{c.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{c.sub}</Typography>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      </Container>

      <IconButton onClick={() => go(index - 1)} aria-label="previous slide"
        sx={{ position: 'absolute', left: { xs: 4, md: 24 }, top: '50%', zIndex: 2, color: 'white', bgcolor: 'rgba(255,255,255,0.15)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}>
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>
      <IconButton onClick={() => go(index + 1)} aria-label="next slide"
        sx={{ position: 'absolute', right: { xs: 4, md: 24 }, top: '50%', zIndex: 2, color: 'white', bgcolor: 'rgba(255,255,255,0.15)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}>
        <ArrowForwardIosIcon fontSize="small" />
      </IconButton>

      <Stack direction="row" spacing={1} sx={{ position: 'absolute', bottom: 24, left: 0, right: 0, justifyContent: 'center', zIndex: 2 }}>
        {slides.map((_, i) => (
          <Box key={i} component="button" onClick={() => setIndex(i)} aria-label={`go to slide ${i + 1}`}
            sx={{
              border: 0, p: 0, cursor: 'pointer', height: 8, borderRadius: 4,
              width: i === index ? 36 : 8, bgcolor: i === index ? 'white' : 'rgba(255,255,255,0.45)',
              transition: 'width .3s, background-color .3s',
            }} />
        ))}
      </Stack>
    </Box>
  );
}
