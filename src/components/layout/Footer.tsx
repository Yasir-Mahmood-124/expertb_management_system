'use client';
import Link from 'next/link';
import { Box, Container, Typography, Stack, IconButton } from '@mui/material';
import PlaceIcon from '@mui/icons-material/Place';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { palette } from '@/theme/palette';
import { navLinks } from '@/data/home';
import { allCourses } from '@/data/courses';
import { site, telHref } from '@/data/site';

const socialLinks = [
  { label: 'Facebook', href: site.social.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
  { label: 'LinkedIn', href: site.social.linkedin, Icon: LinkedInIcon },
];

const linkSx = { display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', mb: 1.2, fontSize: 14, '&:hover': { color: 'primary.main' } };

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: palette.bgDark, color: 'white', pt: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1.4fr 1fr 1.4fr 1.4fr' } }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Expert<Box component="span" sx={{ color: 'primary.main' }}>_b</Box>
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.7, mt: 2, mb: 2 }}>
              {site.name} is a computer training institute in Kasur, with online and in-person classes in English and Urdu.
            </Typography>
            <Stack direction="row" spacing={0.5}>
              {socialLinks.map(({ label, href, Icon }) => (
                <IconButton
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.short} on ${label} (opens in a new tab)`}
                  sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.08)', '&:hover': { bgcolor: 'primary.main' } }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2 }}>Quick Links</Typography>
            {navLinks.map((l) => <Box key={l.href} component={Link} href={l.href} sx={linkSx}>{l.label}</Box>)}
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2 }}>Our Courses</Typography>
            {allCourses.map((c) => <Box key={c.slug} component={Link} href="/courses" sx={linkSx}>{c.short}</Box>)}
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2 }}>Contact Us</Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5}>
                <PlaceIcon sx={{ color: 'primary.main' }} />
                <Typography variant="body2" sx={{ opacity: 0.7 }}>{site.address}</Typography>
              </Stack>
              <Stack direction="row" spacing={1.5}>
                <PhoneIcon sx={{ color: 'primary.main' }} />
                <Box>
                  {site.phones.map((p) => (
                    <Box key={p} component="a" href={telHref(p)} sx={{ display: 'block', py: 0.25, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14, '&:hover': { color: 'primary.main' } }}>{p}</Box>
                  ))}
                </Box>
              </Stack>
              <Stack direction="row" spacing={1.5}>
                <EmailIcon sx={{ color: 'primary.main' }} />
                <Box component="a" href={`mailto:${site.email}`} sx={{ overflowWrap: 'anywhere', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14, '&:hover': { color: 'primary.main' } }}>{site.email}</Box>
              </Stack>
            </Stack>
          </Box>
        </Box>

        {/* Extra bottom space on phones so the floating chat button does not cover the text. */}
        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.12)', mt: 6, pt: 3, pb: { xs: 11, sm: 3 }, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.6 }}>© 2026 {site.name}. All rights reserved.</Typography>
        </Box>
      </Container>
    </Box>
  );
}
