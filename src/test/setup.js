import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

beforeEach(() => {
  localStorage.clear();
  // jsdom has no matchMedia. Asking for reduced motion also makes time travel instant.
  window.matchMedia = (query) => ({ matches: query.includes('reduce'), media: query });
});

afterEach(cleanup);
