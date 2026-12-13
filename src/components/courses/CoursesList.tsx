'use client';
import { useMemo, useState } from 'react';
import { Box, Container, Typography, Button, Stack, Paper, InputBase, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CourseCard from '@/components/common/CourseCard';
import { allCourses } from '@/data/courses';

const categories = ['All', ...Array.from(new Set(allCourses.map((c) => c.category)))];

export default function CoursesList() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const visible = useMemo(
    () =>
      allCourses.filter(
        (c) =>
          (category === 'All' || c.category === category) &&
          c.title.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query, category]
  );

  return (
    <Box sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ justifyContent: 'space-between', alignItems: { md: 'center' }, mb: 5 }}>
          <Paper variant="outlined" sx={{ display: 'flex', alignItems: 'center', px: 2, py: 0.5, width: { xs: '100%', md: 360 } }}>
            <SearchIcon color="action" />
            <InputBase fullWidth placeholder="Search courses" value={query} onChange={(e) => setQuery(e.target.value)} sx={{ ml: 1.5 }} inputProps={{ 'aria-label': 'search courses' }} />
          </Paper>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {categories.map((c) => (
              <Chip key={c} label={c} clickable color={category === c ? 'primary' : 'default'} variant={category === c ? 'filled' : 'outlined'} onClick={() => setCategory(c)} />
            ))}
          </Stack>
        </Stack>

        {visible.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>No courses match your search</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3 }}>Try a different word or choose another category.</Typography>
            <Button variant="outlined" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</Button>
          </Box>
        ) : (
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
            {visible.map((c) => <CourseCard key={c.slug} course={c} />)}
          </Box>
        )}
      </Container>
    </Box>
  );
}
