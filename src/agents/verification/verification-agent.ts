import { agent } from '@future-agi/omega-core';

export const verificationAgent = agent({
  id: 'verification-agent',
  name: 'Verification Agent',
  instructions: 'Verify tests.',
  model: 'echo',
});
