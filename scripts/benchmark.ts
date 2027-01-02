import { benchmark } from '../src/benchmark';
import { updateResults } from '../src/updateResults';

updateResults(await benchmark());
