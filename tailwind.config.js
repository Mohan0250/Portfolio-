export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            boxShadow: {
                glow: '0 0 40px rgba(106, 99, 255, 0.16)',
                soft: '0 20px 60px rgba(0, 0, 0, 0.35)',
            },
            colors: {
                midnight: '#050816',
                cobalt: '#5b7cff',
                ultramarine: '#8149ff',
                cyber: '#3b4bff',
            },
            backgroundImage: {
                'futuristic-grid': "radial-gradient(circle at top left, rgba(91,124,255,0.18), transparent 32%), radial-gradient(circle at bottom right, rgba(129,73,255,0.16), transparent 28%)",
            },
        },
    },
    plugins: [],
};
