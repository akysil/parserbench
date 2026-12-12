import { configs as stubs } from './stubs.browser';

export const configs = stubs.filter(({ name }) => name === 'hangs');
