'use client';
import { Box, Container, Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SectionTitle from '@/components/common/SectionTitle';
import { faqs } from '@/data/home';
import { palette } from '@/theme/palette';
import { sectionPy } from '@/theme/layout';

export default function Faq() {
  return (
    <Box sx={{ py: sectionPy, bgcolor: palette.bgSoft }}>
      <Container maxWidth="md">
        <SectionTitle label="FAQ" title="Questions Students Ask Most" />
        {faqs.map((f) => (
          <Accordion key={f.q} disableGutters elevation={0} sx={{ mb: 1.5, border: '1px solid', borderColor: 'divider', borderRadius: '12px !important', '&:before': { display: 'none' } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main' }} />}>
              <Typography sx={{ fontWeight: 600 }}>{f.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>{f.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}
