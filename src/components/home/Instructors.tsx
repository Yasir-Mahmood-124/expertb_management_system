'use client';
import { Box, Container, Typography, Card, Avatar } from '@mui/material';
import SectionTitle from '@/components/common/SectionTitle';
import SafeImage from '@/components/common/SafeImage';
import { instructors } from '@/data/home';
import { palette } from '@/theme/palette';
import { sectionPy } from '@/theme/layout';

export default function Instructors() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: palette.bgSoft }}>
      <Container maxWidth="lg">
        <SectionTitle label="Our team" title="Learn from Expert Instructors" />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 3 }}>
          {instructors.map((i) => (
            <Card key={i.name} sx={{ overflow: 'hidden', textAlign: 'center', width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(33.333% - 16px)' }, maxWidth: 400 }}>
              <Box sx={{ aspectRatio: '1093 / 1348', bgcolor: 'primary.light' }}>
                <SafeImage
                  src={i.image}
                  alt={i.name.trim()}
                  position="center top"
                  fallback={
                    <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Avatar sx={{ width: 110, height: 110, bgcolor: 'primary.main', fontSize: 40, fontWeight: 700 }}>
                        {i.name.trim().split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </Avatar>
                    </Box>
                  }
                />
              </Box>
              <Box sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{i.name.trim()}</Typography>
                <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>{i.role.trim()}</Typography>
              </Box>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
