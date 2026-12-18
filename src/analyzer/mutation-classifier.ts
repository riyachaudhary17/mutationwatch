import { Mutation } from './types.js';

export type MutationCategory =
  | 'Boundary condition'
  | 'Arithmetic operation'
  | 'Conditional logic'
  | 'Boolean logic'
  | 'Equality comparison'
  | 'Error handling'
  | 'String or message mutation'
  | 'Uncovered logic'
  | 'Other';

export function classifyMutation(mutation: Mutation): MutationCategory {
  const { mutatorName } = mutation;
  
  if (mutatorName.includes('BinaryExpression') || mutatorName.includes('Arithmetic')) {
    return 'Arithmetic operation';
  }
  if (mutatorName.includes('LogicalExpression') || mutatorName.includes('Conditional')) {
    return 'Conditional logic';
  }
  if (mutatorName.includes('Equality')) {
    return 'Equality comparison';
  }
  if (mutatorName.includes('String')) {
    return 'String or message mutation';
  }
  if (mutation.status === 'NoCoverage') {
    return 'Uncovered logic';
  }
  
  return 'Other';
}
