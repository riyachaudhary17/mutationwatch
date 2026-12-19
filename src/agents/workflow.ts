import { defineWorkflow, agentStep } from '@future-agi/omega-core';
import { analysisAgent, generationAgent, verificationAgent } from './agents.js';

export const agentWorkflow = defineWorkflow({
  id: 'mutation-improvement-workflow',
  name: 'Mutation Improvement Workflow',
  steps: [
    agentStep('analyze', analysisAgent),
    agentStep('generate', generationAgent),
    agentStep('verify', verificationAgent)
  ]
});
