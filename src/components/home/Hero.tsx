'use client';
import { useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type TouchEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Form from 'next/form';
import { Box, Container, Typography, Button, Stack, Paper, InputBase, useMediaQuery } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { heroSlides } from '@/data/hero';
import { site } from '@/data/site';
import { useLoopCarousel, usePageVisible } from '@/hooks/useLoopCarousel';

const INTERVAL_MS = 5000;
const TRANSITION_MS = 700;
const SWIPE_THRESHOLD_PX = 50;
/** Height of the sticky navbar on desktop (see Navbar). */
const NAVBAR_HEIGHT_MD = 72;

/**
 * On desktop the hero exactly fills the screen below the navbar, so spacing and
 * heading size scale with the screen height (vh) to keep everything visible on
 * short laptop screens and zoomed-in browsers.
 */
const fit = (min: number, vh: number, max: number) => `clamp(${min}px, ${vh}vh, ${max}px)`;

const count = heroSlides.length;
// [last copy, ...slides, first copy]: see useLoopCarousel.
const track = [heroSlides[count - 1], ...heroSlides, heroSlides[0]];

const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  m: -1,
  p: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const;

export default function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const pageVisible = usePageVisible();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);

  const playing = !hovered && !focused && pageVisible;
  const transitionMs = reducedMotion ? 0 : TRANSITION_MS;
  const { pos, active, animate, next, prev, goTo } = useLoopCarousel({
    count,
    interval: INTERVAL_MS,
    transitionMs,
    playing,
  });

  // Hover pauses only for a real mouse: touch devices fire pointerenter on tap
  // and never fire pointerleave, which would leave the carousel stuck.
  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setHovered(true);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setHovered(false);
  };
  const onFocus = () => setFocused(true);
  const onBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(diff) < SWIPE_THRESHOLD_PX) return;
    if (diff < 0) next();
    else prev();
  };

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-label={`${site.short} highlights`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: 'white',
        bgcolor: 'secondary.main',
        display: 'flex',
        alignItems: 'center',
        minHeight: { xs: 'min(640px, calc(100svh - 64px))', sm: 600, md: 480 },
        height: { md: `calc(100svh - ${NAVBAR_HEIGHT_MD}px)` },
        maxHeight: { md: 900 },
      }}
    >
      <Typography component="h1" sx={visuallyHidden}>
        {site.name}, Kasur
      </Typography>

      {/* Photos */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          transform: `translate3d(${-pos * 100}%, 0, 0)`,
          transition: animate && transitionMs > 0 ? `transform ${transitionMs}ms cubic-bezier(0.22, 0.61, 0.36, 1)` : 'none',
          willChange: 'transform',
        }}
      >
        {track.map((slide, k) => {
          const isCopy = k === 0 || k === track.length - 1;
          const isActive = k === pos;
          return (
            <Box
              key={k}
              role={isCopy ? undefined : 'group'}
              aria-roledescription={isCopy ? undefined : 'slide'}
              aria-label={isCopy ? undefined : `${k} of ${count}`}
              aria-hidden={!isActive}
              sx={{ position: 'relative', flex: '0 0 100%', height: '100%' }}
            >
              <Image
                src={slide.image}
                alt={isCopy ? '' : slide.alt}
                fill
                sizes="100vw"
                preload={k === 1}
                loading={k === 1 ? undefined : 'eager'}
                fetchPriority={k === 1 ? 'high' : 'low'}
                style={{ objectFit: 'cover', objectPosition: slide.focus ?? 'center' }}
              />
            </Box>
          );
        })}
      </Box>

      {/* Keeps the text readable on any photo */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background: {
            xs: 'linear-gradient(180deg, rgba(22,27,34,0.55) 0%, rgba(22,27,34,0.8) 55%, rgba(22,27,34,0.92) 100%)',
            md: 'linear-gradient(90deg, rgba(22,27,34,0.92) 0%, rgba(22,27,34,0.75) 45%, rgba(168,27,46,0.2) 100%)',
          },
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: { xs: 6, md: fit(16, 4, 64) }, pb: { xs: 12, md: fit(56, 10, 104) } }}>
        <Box sx={{ maxWidth: 620 }}>
          {/* Every slide's text sits in the same grid cell, so the block is as tall
              as the longest text and the content below never jumps. */}
          <Box sx={{ display: 'grid' }} aria-live={playing ? 'off' : 'polite'}>
            {heroSlides.map((s, i) => {
              const isActive = i === active;
              return (
                <Box
                  key={s.image}
                  aria-hidden={!isActive}
                  sx={{
                    gridArea: '1 / 1',
                    opacity: isActive ? 1 : 0,
                    visibility: isActive ? 'visible' : 'hidden',
                    transform: isActive ? 'none' : 'translateY(12px)',
                    transition: reducedMotion
                      ? 'none'
                      : 'opacity 0.6s ease, transform 0.6s ease, visibility 0.6s',
                  }}
                >
                  <Box
                    sx={{
                      display: 'inline-block',
                      px: 2,
                      py: 0.6,
                      mb: { xs: 2, md: fit(8, 2.5, 24) },
                      borderRadius: 5,
                      bgcolor: 'primary.main',
                      fontSize: { xs: 13, md: 14 },
                      fontWeight: 600,
                    }}
                  >
                    {s.label}
                  </Box>
                  <Typography
                    component="h2"
                    variant="h1"
                    sx={{ fontSize: { xs: '1.9rem', sm: '2.6rem', md: fit(30, 6.2, 52) }, mb: { xs: 2, md: fit(8, 2.5, 24) }, textWrap: 'balance' }}
                  >
                    {s.title}
                  </Typography>
                  <Typography sx={{ maxWidth: 540, opacity: 0.9, lineHeight: { xs: 1.8, md: 1.7 }, fontSize: { xs: 15, md: 16 } }}>
                    {s.text}
                  </Typography>
                </Box>
              );
            })}
          </Box>

          <Paper
            component={Form}
            action="/courses"
            role="search"
            sx={{ display: 'flex', alignItems: 'center', p: 0.75, pl: 2, maxWidth: 500, mt: { xs: 4, md: fit(16, 4, 36) }, mb: { xs: 3, md: fit(12, 3, 24) }, borderRadius: 3 }}
          >
            <SearchIcon color="action" />
            <InputBase
              name="q"
              type="search"
              placeholder="What do you want to learn?"
              sx={{ flex: 1, minWidth: 0, mx: 1.5 }}
              inputProps={{ 'aria-label': 'Search courses' }}
            />
            <Button type="submit" variant="contained" sx={{ flexShrink: 0, px: { xs: 2, sm: 3 } }}>
              Search
            </Button>
          </Paper>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/courses"
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: '#f3f3f3' } }}
            >
              Explore Courses
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="/contact"
              sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.7)', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
            >
              Contact Us
            </Button>
          </Stack>
        </Box>
      </Container>

      {/* Controls */}
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          position: 'absolute',
          zIndex: 2,
          bottom: { xs: 20, md: fit(16, 3.5, 36) },
          left: 0,
          right: 0,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          {heroSlides.map((s, i) => (
            <Box
              key={s.image}
              component="button"
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
              sx={{
                border: 0,
                p: 0,
                cursor: 'pointer',
                height: 8,
                borderRadius: 4,
                width: i === active ? 32 : 8,
                bgcolor: i === active ? 'white' : 'rgba(255,255,255,0.5)',
                transition: reducedMotion ? 'none' : 'width .3s, background-color .3s',
                // A larger invisible hit area for touch.
                position: 'relative',
                '&::after': { content: '""', position: 'absolute', inset: -10 },
                '&:focus-visible': { outline: '2px solid white', outlineOffset: 3 },
              }}
            />
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
