'use client';
import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { Box, Typography, Dialog, IconButton, Stack } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import SafeImage from '@/components/common/SafeImage';
import { events, type EventItem } from '@/data/events';

const navBtn = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'white',
  bgcolor: 'rgba(0,0,0,0.5)',
  '&:hover': { bgcolor: 'primary.main' },
} as const;

export default function EventsGallery({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const list = limit ? events.slice(0, limit) : events;
  const count = selected ? selected.images.length : 0;

  const openEvent = (e: EventItem) => {
    setSelected(e);
    setIndex(0);
  };
  const move = (d: number) => setIndex((i) => (i + d + count) % count);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };
  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(diff) > 50) move(diff < 0 ? 1 : -1);
    touchX.current = null;
  };

  const placeholder = (
    <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <EventIcon sx={{ fontSize: 64, color: 'primary.main' }} />
    </Box>
  );

  return (
    <>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
        {list.map((e) => (
          <Box
            key={e.id}
            component="button"
            onClick={() => openEvent(e)}
            aria-label={`open ${e.title}`}
            sx={{
              p: 0, border: 0, cursor: 'pointer', textAlign: 'left', bgcolor: 'background.paper', borderRadius: 3, overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)', transition: 'transform .25s, box-shadow .25s',
              '@media (hover: hover)': { '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 30px rgba(215,38,61,0.18)' } },
              '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
            }}
          >
            <Box sx={{ position: 'relative', aspectRatio: '4 / 3', bgcolor: 'primary.light' }}>
              <SafeImage src={e.images[0]} alt={e.title} fallback={placeholder} />
              {e.images.length > 1 && (
                <Box sx={{ position: 'absolute', right: 12, bottom: 12, display: 'flex', alignItems: 'center', gap: 0.7, px: 1.2, py: 0.4, borderRadius: 5, bgcolor: 'rgba(0,0,0,0.65)', color: 'white', fontSize: 13, fontWeight: 600 }}>
                  <PhotoLibraryIcon sx={{ fontSize: 16 }} />
                  {e.images.length} photos
                </Box>
              )}
            </Box>
            <Typography sx={{ p: 2.5, fontWeight: 600 }}>{e.title}</Typography>
          </Box>
        ))}
      </Box>

      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        fullWidth
        maxWidth="lg"
        onKeyDown={onKey}
        sx={{ '& .MuiDialog-paper': { bgcolor: '#111', color: 'white', m: { xs: 1, md: 4 }, width: '100%' } }}
      >
        {selected && (
          <>
            <Box onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} sx={{ position: 'relative', height: { xs: '55vh', md: '66vh' }, bgcolor: '#000' }}>
              <SafeImage
                key={selected.images[index]}
                src={selected.images[index]}
                alt={`${selected.title} ${index + 1}`}
                fit="contain"
                fallback={
                  <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography sx={{ opacity: 0.6 }}>Image not found</Typography>
                  </Box>
                }
              />
              <IconButton onClick={() => setSelected(null)} aria-label="close" sx={{ ...navBtn, top: 16, right: 16, left: 'auto', transform: 'none' }}>
                <CloseIcon />
              </IconButton>
              <Box sx={{ position: 'absolute', top: 16, left: 16, px: 1.5, py: 0.5, borderRadius: 5, bgcolor: 'rgba(0,0,0,0.6)', fontSize: 14, fontWeight: 600 }}>
                {index + 1} / {count}
              </Box>
              {count > 1 && (
                <>
                  <IconButton onClick={() => move(-1)} aria-label="previous photo" sx={{ ...navBtn, left: 12 }}>
                    <ChevronLeftIcon fontSize="large" />
                  </IconButton>
                  <IconButton onClick={() => move(1)} aria-label="next photo" sx={{ ...navBtn, right: 12 }}>
                    <ChevronRightIcon fontSize="large" />
                  </IconButton>
                </>
              )}
            </Box>

            <Box sx={{ p: 2 }}>
              <Typography sx={{ fontWeight: 600 }}>{selected.title}</Typography>
              {count > 1 && (
                <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pt: 1.5, pb: 0.5 }}>
                  {selected.images.map((src, i) => (
                    <Box
                      key={src}
                      component="button"
                      onClick={() => setIndex(i)}
                      aria-label={`photo ${i + 1}`}
                      sx={{
                        flex: '0 0 auto', width: 88, height: 64, p: 0, borderRadius: 1.5, overflow: 'hidden', cursor: 'pointer', bgcolor: '#222',
                        border: '2px solid', borderColor: i === index ? 'primary.main' : 'transparent', opacity: i === index ? 1 : 0.6,
                      }}
                    >
                      <SafeImage src={src} alt="" fallback={null} />
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>
          </>
        )}
      </Dialog>
    </>
  );
}
