import { resolve } from 'path';

export default {
    root: './',
    build: {
        rollupOptions: {
            input: resolve(__dirname, 'calculator.html'),
        },
        outDir: './public',
        emptyOutDir: true,
    },
};
