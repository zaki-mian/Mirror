/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{ts,tsx}', './index.html'],
    theme: {
        extend: {
            colors: {
                mirror: {
                    900: '#0a0a0a', // Deep background
                    800: '#171717', // Card background
                    700: '#262626', // Borders
                    600: '#404040', // Muted text
                    500: '#737373', // Secondary text
                    100: '#f5f5f5', // Primary text
                    gold: '#fbbf24', // Accent
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
