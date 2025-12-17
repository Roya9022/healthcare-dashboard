import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#072635',
    },
    secondary: {
      main: '#707070',
    },
    text: {
      primary: '#072635',
      secondary: '#707070',
    },
    background: {
      default: '#F6F7F8',
      paper: '#FFFFFF',
    },
    chart: {
      systolic: '#E66FD2',
      diastolic: '#8C6FE6',
      background: '#F4F0FE',
      divider: '#E0E0E0',
    },
    vitals: {
      respiratory: '#E0F3FA',
      temperature: '#FFE6E9',
      heartRate: '#FFE6F1',
    },
    button: {
      primary: '#01F0D0',
    },
  },
  typography: {
    fontFamily: 'Manrope, sans-serif',
  },
});

declare module '@mui/material/styles' {
  interface Palette {
    chart: {
      systolic: string;
      diastolic: string;
      background: string;
      divider: string;
    };
    vitals: {
      respiratory: string;
      temperature: string;
      heartRate: string;
    };
    button: {
      primary: string;
    };
  }
  interface PaletteOptions {
    chart?: {
      systolic?: string;
      diastolic?: string;
      background?: string;
      divider?: string;
    };
    vitals?: {
      respiratory?: string;
      temperature?: string;
      heartRate?: string;
    };
    button?: {
      primary?: string;
    };
  }
}

export default theme;
