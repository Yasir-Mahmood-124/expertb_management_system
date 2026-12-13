import { Box, Typography } from '@mui/material';

type Props = { label?: string; title: string; center?: boolean; light?: boolean };

export default function SectionTitle({ label, title, center = true, light = false }: Props) {
  return (
    <Box sx={{ textAlign: center ? 'center' : 'left', mb: { xs: 4, md: 6 } }}>
      {label && (
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: light ? 'primary.light' : 'primary.main', mb: 1 }}>
          {label}
        </Typography>
      )}
      <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' }, textWrap: 'balance', color: light ? 'white' : 'text.primary' }}>
        {title}
      </Typography>
    </Box>
  );
}
