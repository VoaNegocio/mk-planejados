export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-gold': '#C69C6D',
                'brand-dark': '#1F2937',
                'brand-light': '#F9FAFB',
                'brand-green': '#10B981',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Poppins', 'sans-serif'],
            },
            backgroundImage: {
                'hero-pattern': "linear-gradient(to right bottom, rgba(31, 41, 55, 0.9), rgba(31, 41, 55, 0.7))",
            }
        },
    },
    plugins: [],
}
