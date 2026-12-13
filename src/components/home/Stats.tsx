'use client';
import { useEffect, useRef } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { stats } from '@/data/home';
import { visuallyHidden } from '@/theme/visuallyHidden';

const COUNT_DURATION_MS = 1800;
const STAGGER_MS = 120;

const formatStat = (value: number, suffix = '') => `${value.toLocaleString('en-US')}${suffix}`;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * The numbers are rendered at their final values, so the page reads correctly
 * without JavaScript and for search engines. After hydration they are reset to
 * zero and count up the first time the section scrolls into view. The
 * count runs on the DOM directly, so React does not re-render on every frame.
 */
export default function Stats() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const counters = Array.from(root.querySelectorAll<HTMLElement>('[data-count]')).map((el) => ({
      el,
      value: Number(el.dataset.count),
      suffix: el.dataset.suffix ?? '',
    }));

    counters.forEach((c) => (c.el.textContent = formatStat(0, c.suffix)));
    root.dataset.state = 'hidden';

    let frame = 0;
    const run = () => {
      root.dataset.state = 'shown';
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / COUNT_DURATION_MS, 1);
        const eased = easeOutCubic(t);
        counters.forEach((c) => (c.el.textContent = formatStat(Math.round(c.value * eased), c.suffix)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.35 },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      counters.forEach((c) => (c.el.textContent = formatStat(c.value, c.suffix)));
      delete root.dataset.state;
    };
  }, []);

  return (
    <Box component="section" aria-label="Institute in numbers" sx={{ bgcolor: 'secondary.main', color: 'white', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Box
          ref={rootRef}
          sx={{
            display: 'grid',
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
            '& [data-stat]': { transition: 'opacity 0.6s ease, transform 0.6s ease' },
            '&[data-state="hidden"] [data-stat]': { opacity: 0, transform: 'translateY(20px)' },
          }}
        >
          {stats.map((s, i) => (
            <Box
              key={s.label}
              data-stat
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 1, sm: 2 },
                textAlign: { xs: 'center', sm: 'left' },
                transitionDelay: `${i * STAGGER_MS}ms`,
              }}
            >
              <s.icon sx={{ fontSize: { xs: 36, sm: 48 }, color: 'primary.main' }} />
              <Box>
                <Typography
                  variant="h4"
                  component="p"
                  sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.125rem' }, fontVariantNumeric: 'tabular-nums' }}
                >
                  {/* Screen readers get the final number, not every step of the count. */}
                  <Box component="span" aria-hidden data-count={s.value} data-suffix={s.suffix ?? ''}>
                    {formatStat(s.value, s.suffix)}
                  </Box>
                  <Box component="span" sx={visuallyHidden}>
                    {formatStat(s.value, s.suffix)}
                  </Box>
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.75 }}>{s.label}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
