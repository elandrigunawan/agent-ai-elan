import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { studioApiPlugin } from './scripts/apiServer.mjs';

export default defineConfig({ plugins: [react(), studioApiPlugin()] });
