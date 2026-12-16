import { benchmark } from '../src/benchmark';
import { record } from '../src/record';

record(await benchmark());
