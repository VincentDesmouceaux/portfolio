import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build', assetsDir: 'static/media', assetsInlineLimit: 0 },
  test: { globals: true, environment: 'jsdom', setupFiles: ['./src/setupTests.jsx'],
    coverage: { provider: 'v8', include: ['src/**/*.{js,jsx}'], exclude: ['src/**/*.test.jsx','src/setupTests.jsx'], reporter: ['text','html','lcov'], thresholds: { branches: 85, functions: 100, lines: 95, statements: 95 } }
  }
});
