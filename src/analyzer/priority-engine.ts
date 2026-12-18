import { Mutation } from './types.js';
import { MutationCategory } from './mutation-classifier.js';

export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface PriorityInfo {
  priority: Priority;
  explanation: string;
}

export function getPriority(mutation: Mutation, category: MutationCategory): PriorityInfo {
  if (mutation.status === 'NoCoverage') {
    return { priority: 'HIGH', explanation: 'Uncovered executable business logic.' };
  }
  if (category === 'Conditional logic' || category === 'Boundary condition') {
    return { priority: 'HIGH', explanation: 'Critical logic path mutation.' };
  }
  if (category === 'Arithmetic operation') {
    return { priority: 'MEDIUM', explanation: 'Arithmetic operation may affect calculations.' };
  }
  return { priority: 'LOW', explanation: 'Lower-impact mutation.' };
}
