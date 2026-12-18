import { describe, it, expect } from 'vitest';
import { readReport } from '../../src/analyzer/report-reader';
import { analyze } from '../../src/analyzer';

describe('Analysis Engine', () => {
  it('should parse valid report and calculate correct scores', () => {
    const report = {
      files: {
        'test.ts': {
          mutants: [
            { id: '1', mutatorName: 'BinaryExpression', replacement: 'a+b', status: 'Killed', location: { start: { line: 1, column: 1 }, end: { line: 1, column: 5 } } },
            { id: '2', mutatorName: 'BinaryExpression', replacement: 'a-b', status: 'Survived', location: { start: { line: 2, column: 1 }, end: { line: 2, column: 5 } } }
          ]
        }
      }
    };
    const { summary, tasks } = analyze(report as any, 'test-baseline');
    expect(summary.mutationScore).toBe(50);
    expect(tasks.length).toBe(1);
  });
});
