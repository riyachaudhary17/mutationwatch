import { agent } from '@future-agi/omega-core';

export const generationAgent = agent({
  id: 'generation-agent',
  name: 'Generation Agent',
  instructions: 'Generate tests.',
  model: 'echo',
});
