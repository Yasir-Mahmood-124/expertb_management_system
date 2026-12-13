'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Box } from '@mui/material';

type Props = {
  src: string;
  alt: string;
  fallback: ReactNode;
  position?: string;
  fit?: 'cover' | 'contain';
};

export default function SafeImage({ src, alt, fallback, position = 'center', fit = 'cover' }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0 && img.currentSrc !== '') setFailed(true);
  }, []);

  if (failed) return <>{fallback}</>;
  return (
    <Box
      component="img"
      ref={ref}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      sx={{ display: 'block', width: '100%', height: '100%', objectFit: fit, objectPosition: position }}
    />
  );
}