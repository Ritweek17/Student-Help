import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Database setup runs after server modules validate their environment.
    env: {
      NODE_ENV: 'test',
      PORT: '5000',
      CLIENT_URL: 'http://localhost:5173',
      MONGODB_URI: 'mongodb://127.0.0.1:27017/careeros_test',
      JWT_SECRET: 'vitest-only-placeholder-not-for-deployment',
      JWT_EXPIRES_IN: '15m',
    },
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.js'],
    testTimeout: 30000,
    hookTimeout: 30000,
    fileParallelism: false,
    reporters: ['default'],
  },
});
