import { agentWorkflow } from './workflow.js';
import { readFileSync } from 'fs';
import { runAgent } from '@future-agi/omega-core';
import { analysisAgent, generationAgent, verificationAgent } from './agents.js';

const args = process.argv.slice(2);

async function run() {
  console.log('Starting real autonomous execution...');
  
  const baseline = 'runs/baselines/2026-12-18T17-41-07-746Z/tasks.json';
  const tasks = JSON.parse(readFileSync(baseline, 'utf8'));
  const task = tasks.find((t: any) => t.priority === 1) || tasks[0];
  
  console.log(`Selected Task ID: ${task.taskId}`);
  
  // Running agents
  const analysisResult = await runAgent(analysisAgent, JSON.stringify({ tasks: [task] }));
  console.log('Analysis Result:', analysisResult);
  
  const genResult = await runAgent(generationAgent, JSON.stringify({ task }));
  console.log('Generation Result:', genResult);
  
  const testCode = (genResult as any).content || '';
  const verResult = await runAgent(verificationAgent, JSON.stringify({ testCode, task }));
  
  console.log('Execution completed.', verResult);
}

if (args.includes('--run')) {
  run().catch(console.error);
} else if (args.includes('--dry-run')) {
  console.log('Dry run: Workflow ready.');
}
