import { Mutation } from './types.js';
import { MutationCategory } from './mutation-classifier.js';
import { Priority } from './priority-engine.js';
import * as fs from 'fs';
import * as crypto from 'crypto';

export interface Task {
  taskId: string;
  mutationId: string;
  sourceFile: string;
  location: { start: { line: number; column: number }; end: { line: number; column: number } };
  category: MutationCategory;
  priority: Priority;
  priorityReason: string;
  originalCode: string;
  replacementCode: string;
  suggestedTestStrategy: string;
  acceptanceCriteria: string;
  status: 'PENDING';
  attemptCount: number;
  baselineId: string;
}

export function generateTask(
  mutation: Mutation,
  filePath: string,
  category: MutationCategory,
  priority: Priority,
  priorityReason: string,
  baselineId: string
): Task {
  let originalCode = 'N/A';
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    const start = mutation.location.start;
    const end = mutation.location.end;
    
    if (start.line === end.line) {
      originalCode = fileContent[start.line - 1].substring(start.column - 1, end.column - 1);
    } else {
      originalCode = fileContent.slice(start.line - 1, end.line).join('\n');
    }
  } catch (e) {
    originalCode = 'Extraction failed';
  }

  const fingerprint = crypto.createHash('sha256')
    .update(`${mutation.id}-${filePath}-${mutation.location.start.line}-${mutation.location.start.column}`)
    .digest('hex')
    .substring(0, 16);

  return {
    taskId: `task-${fingerprint}`,
    mutationId: mutation.id,
    sourceFile: filePath,
    location: mutation.location,
    category,
    priority,
    priorityReason,
    originalCode,
    replacementCode: mutation.replacement,
    suggestedTestStrategy: `Create a test case that specifically triggers this code path and verify the output before and after the mutation.`,
    acceptanceCriteria: `Test should fail with the mutation and pass without it.`,
    status: 'PENDING',
    attemptCount: 0,
    baselineId
  };
}
