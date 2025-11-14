import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import '@testing-library/jest-dom';
import { server, serverWithError } from './src/mocks/server'

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

beforeAll(() => serverWithError.listen());
afterEach(() => serverWithError.resetHandlers());
afterAll(() => serverWithError.close());