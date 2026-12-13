'use client';
import Link from 'next/link';
import Form from 'next/form';
import { Box, Button, InputBase, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

/** `query` must match a course title, category or summary (see CoursesList). */
const popular = [
  { label: 'Graphic Design', query: 'Graphic' },
  { label: 'Web Development', query: 'Web Development' },
  { label: 'Excel', query: 'Excel' },
  { label: 'Video Editing', query: 'Video Editing' },
];

// The button's corners follow the bar's corners: inner radius = outer radius - padding.
const BAR_RADIUS = 16;
const BAR_PADDING = 6;
const BAR_SHADOW = '0 18px 40px -12px rgba(0,0,0,0.5)';

type Props = { sx?: SxProps<Theme> };

export default function HeroSearch({ sx }: Props) {
  return (
    <Box sx={[{ maxWidth: 540 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box
        component={Form}
        action="/courses"
        role="search"
        aria-label="Search courses"
        sx={{
          display: 'flex',
          alignItems: 'center',
          height: { xs: 56, md: 62 },
          p: `${BAR_PADDING}px`,
          bgcolor: 'background.paper',
          borderRadius: `${BAR_RADIUS}px`,
          boxShadow: BAR_SHADOW,
          transition: 'box-shadow .2s ease',
          '&:focus-within': { boxShadow: `0 0 0 4px rgba(215,38,61,0.45), ${BAR_SHADOW}` },
          '&:focus-within .hero-search-icon': { color: 'primary.main' },
        }}
      >
        <SearchIcon
          aria-hidden
          className="hero-search-icon"
          sx={{ display: { xs: 'none', sm: 'block' }, ml: 1.25, fontSize: 22, color: 'text.secondary', transition: 'color .2s ease' }}
        />
        <InputBase
          name="q"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="What do you want to learn?"
          inputProps={{ 'aria-label': 'Course name or skill' }}
          sx={{
            flex: 1,
            minWidth: 0,
            height: '100%',
            mx: 1.5,
            color: 'text.primary',
            // 16px stops iOS Safari from zooming into the field on focus.
            fontSize: 16,
            '& input::placeholder': { color: 'text.secondary', opacity: 1 },
            '& input::-webkit-search-cancel-button, & input::-webkit-search-decoration': { WebkitAppearance: 'none' },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          endIcon={<ArrowForwardIcon sx={{ display: { xs: 'none', sm: 'block' } }} />}
          sx={{
            flexShrink: 0,
            height: '100%',
            py: 0,
            px: { xs: 2.25, sm: 3 },
            borderRadius: `${BAR_RADIUS - BAR_PADDING}px`,
            fontSize: 15,
            '& .MuiButton-endIcon': { display: { xs: 'none', sm: 'inherit' }, transition: 'transform .2s ease' },
            '&:hover .MuiButton-endIcon': { transform: 'translateX(3px)' },
          }}
        >
          Search
        </Button>
      </Box>

      <Stack
        direction="row"
        component="nav"
        aria-label="Popular courses"
        sx={{ flexWrap: 'wrap', alignItems: 'center', gap: 1, mt: 2 }}
      >
        <Typography component="span" sx={{ fontSize: 14, fontWeight: 500, opacity: 0.8, mr: 0.5 }}>
          Popular:
        </Typography>
        {popular.map((p) => (
          <Box
            key={p.label}
            component={Link}
            href={`/courses?q=${encodeURIComponent(p.query)}`}
            sx={{
              px: 1.5,
              py: 0.5,
              fontSize: 13,
              fontWeight: 500,
              lineHeight: 1.6,
              color: 'white',
              textDecoration: 'none',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.3)',
              bgcolor: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(6px)',
              transition: 'background-color .2s ease, border-color .2s ease',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.6)' },
              '&:focus-visible': { outline: '2px solid white', outlineOffset: 2 },
            }}
          >
            {p.label}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
