import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
    base: '/portfolio/',
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                // Code-split Three.js / R3F dans un chunk séparé (lazy-loadable)
                manualChunks: {
                    'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
                    'react-vendor': ['react', 'react-dom'],
                    'i18n-vendor':  ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
                },
            },
        },
        chunkSizeWarningLimit: 600,
    },
});
