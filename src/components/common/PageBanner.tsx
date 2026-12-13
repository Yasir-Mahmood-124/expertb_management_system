'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Box, Container, Typography, Stack } from '@mui/material';
import { palette } from '@/theme/palette';

export type BannerImage = {
  /** Path under /public. */
  src: string;
  /** CSS object-position, to keep the important part of the photo in frame. */
  focus?: string;
};

type Props = { title: string; crumb: string; image?: BannerImage };

export default function PageBanner({ title, crumb, image }: Props) {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: 'white',
        textAlign: 'center',
        py: { xs: 8, md: 13 },
        bgcolor: palette.bgDark,
      }}
    >
      {image ? (
        <>
          {/* Decorative: the page title says what the page is about. */}
          <Image
            src={image.src}
            alt=""
            fill
            preload
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: image.focus ?? 'center' }}
          />
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(115deg, rgba(22,27,34,0.9) 0%, rgba(22,27,34,0.72) 50%, rgba(168,27,46,0.78) 100%)',
            }}
          />
        </>
      ) : (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(115deg, ${palette.bgDark} 0%, ${palette.primaryDark} 60%, ${palette.primary} 100%)`,
          }}
        />
      )}

      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Stack
          component="nav"
          aria-label="Breadcrumb"
          direction="row"
          spacing={1}
          sx={{ justifyContent: 'center', mb: 2, fontSize: 14, fontWeight: 600 }}
        >
          <Box component={Link} href="/" sx={{ color: 'white', textDecoration: 'none', opacity: 0.85, '&:hover': { opacity: 1 } }}>Home</Box>
          <Box component="span" aria-hidden sx={{ opacity: 0.6 }}>/</Box>
          <Box component="span" aria-current="page">{crumb}</Box>
        </Stack>
        <Typography variant="h1" sx={{ fontSize: { xs: '2rem', sm: '2.8rem', md: '3.6rem' }, textShadow: '0 2px 12px rgba(0,0,0,0.35)' }}>
          {title}
        </Typography>
      </Container>
    </Box>
  );
}
