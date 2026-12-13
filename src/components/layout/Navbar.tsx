'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar, Toolbar, Typography, Button, Box, Container, IconButton,
  Drawer, List, ListItemButton, ListItemText, Stack,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PhoneIcon from '@mui/icons-material/Phone';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { navLinks } from '@/data/home';
import { palette } from '@/theme/palette';
import { enrollLink } from '@/data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <Box sx={{ bgcolor: palette.bgDark, color: 'white', display: { xs: 'none', md: 'block' } }}>
        <Container maxWidth="lg">
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
            <Stack direction="row" spacing={3}>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <AccessTimeIcon fontSize="small" sx={{ color: 'primary.main' }} />
                <Typography variant="body2">Service Road, Kasur</Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <PhoneIcon fontSize="small" sx={{ color: 'primary.main' }} />
                <Typography variant="body2">+92 303 0017672</Typography>
              </Stack>
            </Stack>
            <Stack direction="row" spacing={0.5}>
              {[FacebookIcon, InstagramIcon, YouTubeIcon].map((Icon, i) => (
                <IconButton key={i} size="small" sx={{ color: 'white', '&:hover': { color: 'primary.main' } }} aria-label="social link">
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Stack>
        </Container>
      </Box>

      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: 72 }}>
           <Box component={Link} href="/" aria-label="Expert_b home" sx={{ display: 'inline-block', bgcolor: 'white', p: 1, borderRadius: 2 }}>
  <Box component="img" src="/images/logo.jpg" alt="Expert_b Computer Courses Academy" sx={{ height: 48, width: 'auto', display: 'block' }} />
</Box>

            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', display: { xs: 'none', md: 'flex' } }}>
              {navLinks.map((l) => (
                <Button
                  key={l.href}
                  component={Link}
                  href={l.href}
                  color="inherit"
                  sx={{
                    fontWeight: 500,
                    px: 1.5,
                    color: pathname === l.href ? 'primary.main' : 'text.primary',
                    '&:hover': { color: 'primary.main', bgcolor: 'primary.light' },
                  }}
                >
                  {l.label}
                </Button>
              ))}
              <Button variant="contained" href={enrollLink()} target="_blank" rel="noopener noreferrer" sx={{ ml: 2 }}>
                Enroll Now
              </Button>
            </Stack>

            <IconButton sx={{ display: { md: 'none' } }} onClick={() => setOpen(true)} aria-label="open menu">
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>

        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <Box sx={{ width: 260 }}>
            <Stack direction="row" sx={{ justifyContent: 'flex-end', p: 1 }}>
              <IconButton onClick={() => setOpen(false)} aria-label="close menu"><CloseIcon /></IconButton>
            </Stack>
            <List>
              {navLinks.map((l) => (
                <ListItemButton key={l.href} component={Link} href={l.href} onClick={() => setOpen(false)}>
                  <ListItemText primary={l.label} />
                </ListItemButton>
              ))}
            </List>
            <Box sx={{ p: 2 }}>
              <Button fullWidth variant="contained" href={enrollLink()} target="_blank" rel="noopener noreferrer">Enroll Now</Button>
            </Box>
          </Box>
        </Drawer>
      </AppBar>
    </>
  );
}
