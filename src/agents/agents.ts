import { agent } from '@future-agi/omega-core';

export const analysisAgent = agent({
  id: 'analysis-agent',
  name: 'Analysis Agent',
  instructions: 'Analyze mutations.',
  model: 'echo',
});

export const generationAgent = agent({
  id: 'generation-agent',
  name: 'Generation Agent',
  instructions: 'Generate tests.',
  model: 'echo',
});

export const verificationAgent = agent({
  id: 'verification-agent',
  name: 'Verification Agent',
  instructions: 'Verify tests.',
  model: 'echo',
});
