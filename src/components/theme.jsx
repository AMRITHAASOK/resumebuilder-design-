import { createTheme } from '@mui/material/styles'

const darkBlueTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#0c1162', // Updated to the new dark blue color
    },
    secondary: {
      main: '#FFC107',
    },
    background: {
      default: '#1A2027',
      paper: '#212B36',
    },
    text: {
      primary: '#E0E0E0',
      secondary: '#B0B0B0',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
  },
})

export default darkBlueTheme