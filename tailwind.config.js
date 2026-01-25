export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        borderRadius: {
            DEFAULT: '0',
            none: '0',
            sm: '0',
            md: '0',
            lg: '0',
            xl: '0',
            '2xl': '0',
            '3xl': '0',
            full: '0',
        },
        extend: {
            colors: {
                midnight: '#020617', // Deepest Atlantic Navy
                surface: '#1E293B',  // Midnight Slate
                silver: '#F1F5F9',   // Fog White
                'blue-grey': '#94A3B8',
                'electric-violet': '#2DD4BF', // Seafoam Teal (reusing variable name for ease)
                'sand': '#F5F5F4',
            },
            fontFamily: {
                gothic: ['"Playfair Display"', 'serif'],
                body: ['"Space Grotesk"', 'Inter', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 15px rgba(45, 212, 191, 0.5)', // Teal glow
            }
        },
    },
    plugins: [],
}
