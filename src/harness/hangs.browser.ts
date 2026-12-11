import { configs as stubs } from './stubConfigs.browser';

export const configs = stubs.filter(({ name }) => name === 'hangs');
