import { createTheme, responsiveFontSizes } from '@mui/material/styles'

export type ColorMode = 'light' | 'dark'

export function createAppTheme(mode: ColorMode) {
  const base = createTheme({
    palette: {
      mode,
      primary: { main: '#2563eb' },
      secondary: { main: '#7c3aed' },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'Arial', 'sans-serif'].join(
        ',',
      ),
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backdropFilter: 'saturate(180%) blur(10px)',
          },
        },
      },
    },
  })

  return responsiveFontSizes(base)
}

