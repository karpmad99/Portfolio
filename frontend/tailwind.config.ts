import type { Config } from 'tailwindcss';

export default {
	darkMode: 'class',
	content: [
		'./index.html',
		'./src/**/*.{ts,tsx}',
		'../shared/src/**/*.{ts,tsx}',
		'../shared/locales/**/*.json'
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'],
				cinzel: ['Cinzel', 'serif'],
				oldstandard: ['"Old Standard TT"', 'serif'],
				medieval: ['MedievalSharp', 'cursive']
			},
			boxShadow: {
				soft: '0 10px 30px -10px rgba(0,0,0,0.15)'
			},
			scale: {
				'120': '1.2'
			},
			keyframes: {
				'slide-in-right': {
					'0%': { opacity: '0', transform: 'translateX(-12px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'slide-in-up': {
					'0%': { opacity: '0', transform: 'translateY(12px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				'fade-out': {
					'0%': { opacity: '1' },
					'100%': { opacity: '0' }
				}
			},
			animation: {
				'slide-in-right': 'slide-in-right 600ms ease-out both',
				'slide-in-up': 'slide-in-up 600ms ease-out both',
				'fade-in': 'fade-in 500ms ease-out both',
				'fade-out': 'fade-out 400ms ease-in both'
			},
			colors: {
				bg: 'rgb(var(--bg) / <alpha-value>)',
				panel: 'rgb(var(--panel) / <alpha-value>)',
				line: 'rgb(var(--line) / <alpha-value>)',
				ink: 'rgb(var(--ink) / <alpha-value>)',
				muted: 'rgb(var(--muted) / <alpha-value>)',
				gold: 'rgb(var(--gold) / <alpha-value>)',
				brand: {
					50: '#eef2ff',
					100: '#e0e7ff',
					200: '#c7d2fe',
					300: '#a5b4fc',
					400: '#818cf8',
					500: '#6366f1',
					600: '#4f46e5',
					700: '#4338ca',
					800: '#3730a3',
					900: '#312e81'
				}
			}
		}
	},
	plugins: []
} satisfies Config;


