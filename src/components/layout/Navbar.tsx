'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar, Toolbar, Button, Box, Container, IconButton,
  Drawer, List, ListItemButton, ListItemText, Stack,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { navLinks } from '@/data/home';
import { enrollLink, site } from '@/data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: 64, md: 72 } }}>
            <Box component={Link} href="/" aria-label={`${site.short} home`} sx={{ display: 'inline-block', bgcolor: 'white', p: 1, borderRadius: 2 }}>
              <Box component="img" src="/images/logo.jpg" alt={site.name} width={160} height={160} sx={{ height: { xs: 44, md: 48 }, width: 'auto', display: 'block' }} />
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
                    px: { md: 1, lg: 1.5 },
                    whiteSpace: 'nowrap',
                    color: pathname === l.href ? 'primary.main' : 'text.primary',
                    '&:hover': { color: 'primary.main', bgcolor: 'primary.light' },
                  }}
                  aria-current={pathname === l.href ? 'page' : undefined}
                >
                  {l.label}
                </Button>
              ))}
              <Button variant="contained" href={enrollLink()} target="_blank" rel="noopener noreferrer" sx={{ ml: { md: 1, lg: 2 }, whiteSpace: 'nowrap' }}>
                Enroll Now
              </Button>
            </Stack>

            <IconButton sx={{ display: { md: 'none' } }} onClick={() => setOpen(true)} aria-label="open menu">
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>

        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <Box sx={{ width: { xs: '80vw', sm: 300 }, maxWidth: 320 }}>
            <Stack direction="row" sx={{ justifyContent: 'flex-end', p: 1 }}>
              <IconButton onClick={() => setOpen(false)} aria-label="close menu"><CloseIcon /></IconButton>
            </Stack>
            <List>
              {navLinks.map((l) => (
                <ListItemButton
                  key={l.href}
                  component={Link}
                  href={l.href}
                  selected={pathname === l.href}
                  aria-current={pathname === l.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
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
