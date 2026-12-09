import WhaleDiveActivity from './WhaleDiveActivity';
import CraneFoldActivity from './CraneFoldActivity';
import ElephantMemoryActivity from './ElephantMemoryActivity';
import ButterflyMetamorphosisActivity from './ButterflyMetamorphosisActivity';
import DogGuardActivity from './DogGuardActivity';
import FrogLeapActivity from './FrogLeapActivity';

export const activityMap = {
  llm: WhaleDiveActivity,
  instructions: CraneFoldActivity,
  knowledge: ElephantMemoryActivity,
  memory: ButterflyMetamorphosisActivity,
  safety: DogGuardActivity,
  evaluation: FrogLeapActivity,
};
