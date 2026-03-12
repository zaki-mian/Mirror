/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Legacy Mirror Palette (keeping for compatibility)
                mirror: {
                    950: '#050505',
                    900: '#0a0a0a',
                    800: '#171717',
                    700: '#262626',
                    600: '#404040',
                    500: '#737373',
                    400: '#a3a3a3',
                    300: '#d4d4d4',
                    200: '#e5e5e5',
                    100: '#f5f5f5',
                    50: '#fafafa',
                    gold: '#fbbf24',
                },
                // New Cosmic Palette
                cosmic: {
                    100: '#e0e7ff',
                    300: '#a5b4fc',
                    500: '#6366f1',
                    700: '#4338ca',
                    900: '#312e81',
                },
                neon: {
                    blue: '#00f0ff',
                    purple: '#bd00ff',
                    pink: '#ff00aa',
                    gold: '#ffd700',
                },
                // Theme Colors from System
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'cosmic-mesh': 'radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%)',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 3s infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(100%)' },
                }
            },
            boxShadow: {
                glow: '0 0 20px rgba(59, 130, 246, 0.5)',
            },
        },
    },
    plugins: [],
}
