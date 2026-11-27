import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
	palette: {
		mode: 'light',
		primary: {
			main: '#0d7377',
			dark: '#095456',
			light: '#14919b',
		},
		secondary: {
			main: '#e29578',
		},
		background: {
			default: '#f0f4f3',
			paper: '#ffffff',
		},
		text: {
			primary: '#1a2e2a',
			secondary: '#5a6f6a',
		},
	},
	typography: {
		fontFamily: '"DM Sans", "Segoe UI", sans-serif',
		h4: {
			fontWeight: 700,
			letterSpacing: '-0.02em',
		},
	},
	shape: {
		borderRadius: 12,
	},
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: 'none',
					fontWeight: 600,
				},
			},
		},
	},
})
