'use client';
import { createTheme } from '@mui/material/styles';
import { palette } from './palette';

const theme = createTheme({
  palette: {
    primary: { main: palette.primary, dark: palette.primaryDark, light: palette.primaryLight, contrastText: '#fff' },
    secondary: { main: palette.secondary },
    background: { default: palette.bgDefault, paper: '#FFFFFF' },
    text: { primary: palette.textPrimary, secondary: palette.textSecondary },
  },
  typography: {
    fontFamily: 'var(--font-poppins), Arial, sans-serif',
    h1: { fontWeight: 700, lineHeight: 1.15 },
    h2: { fontWeight: 700, lineHeight: 1.2 },
    h3: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 10, padding: '10px 24px' } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
          transition: 'transform .25s, box-shadow .25s',
          '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 30px rgba(215,38,61,0.15)' },
        },
      },
    },
  },
});

export default theme;
