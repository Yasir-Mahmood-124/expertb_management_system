'use client';
import { Box, Card, CardContent, Typography, Chip, Button, Stack } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import type { Course } from '@/data/courses';
import { enrollLink } from '@/data/site';

export default function CourseCard({ course }: { course: Course }) {
  const Icon = course.icon;
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ width: 56, height: 56, borderRadius: 2, bgcolor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon />
          </Box>
          <Chip size="small" label={course.category} sx={{ bgcolor: 'primary.light', color: 'primary.dark', fontWeight: 600 }} />
        </Stack>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>{course.title}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>{course.summary}</Typography>
        <Typography variant="body2" sx={{ mt: 'auto', mb: 2, p: 1.2, textAlign: 'center', fontWeight: 600, color: 'primary.dark', bgcolor: 'primary.light', borderRadius: 2 }}>
          Online and in-person classes
        </Typography>
        <Button fullWidth variant="outlined" startIcon={<WhatsAppIcon />} href={enrollLink(course.title)} target="_blank" rel="noopener noreferrer">Enroll now</Button>
      </CardContent>
    </Card>
  );
}
