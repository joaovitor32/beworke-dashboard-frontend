import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/data/**',
        '**/index.ts',
        '**/*.types.ts',
        '**/*.type.ts',
        'src/store/services/**/types.ts',
        'src/store/services/**/dto.ts',
        'src/store/services/**/errors.ts',
        'src/store/services/types/pagination.ts',
        'src/app/**',
        'src/providers/**',
        'src/config/**',
        'src/libs/dayjs.ts',
        'src/store/services/**/*.api.ts',
        'src/store/root-reducer.ts',
        'src/store/services/api/base-api.ts',
        'src/store/services/api/base-query.ts',
        'src/store/services/realtime/**',
        'src/components/templates/app/**',
        'src/hooks/redux/**',
      ],
    },
  },
  resolve: {
    alias: [
      { find: '@/components', replacement: path.resolve(dirname, './src/components') },
      { find: '@/widgets', replacement: path.resolve(dirname, './src/components/widgets') },
      { find: '@/templates', replacement: path.resolve(dirname, './src/components/templates') },
      { find: '@/pages', replacement: path.resolve(dirname, './src/components/pages') },
      { find: '@/hooks', replacement: path.resolve(dirname, './src/hooks') },
      { find: '@/services', replacement: path.resolve(dirname, './src/services') },
      { find: '@/server', replacement: path.resolve(dirname, './src/server') },
      { find: '@/lib', replacement: path.resolve(dirname, './src/libs') },
      { find: '@/utils', replacement: path.resolve(dirname, './src/utils') },
      { find: '@/types', replacement: path.resolve(dirname, './src/types') },
      { find: '@/config', replacement: path.resolve(dirname, './src/config') },
      { find: '@/store', replacement: path.resolve(dirname, './src/store') },
      { find: '@', replacement: path.resolve(dirname, './src') },
    ],
  },
});
