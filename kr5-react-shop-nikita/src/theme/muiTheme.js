import { createTheme } from '@mui/material/styles'

export default createTheme({
  palette: {
    primary: { main: '#2857ec' },
    text: { primary: '#141a2b', secondary: '#596476' },
    divider: '#e4e8f0',
  },
  typography: {
    fontFamily: '"Manrope Variable", Arial, sans-serif',
    button: { textTransform: 'none', fontSize: '0.95rem', fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 44, paddingInline: 19 } },
    },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiAlert: { styleOverrides: { message: { fontSize: '0.95rem' } } },
  },
})
