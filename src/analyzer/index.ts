import { StrykerReport, AnalysisSummary, Mutation } from './types';
import { classifyMutation } from './mutation-classifier.js';
import { getPriority } from './priority-engine.js';
import { generateTask, Task } from './task-generator.js';

export function analyze(report: StrykerReport, baselineId: string): { summary: AnalysisSummary; tasks: Task[] } {
  const summary: AnalysisSummary = {
    totalMutants: 0,
    killedMutants: 0,
    survivingMutants: 0,
    noCoverageMutants: 0,
    timeoutMutants: 0,
    compileErrorMutants: 0,
    runtimeErrorMutants: 0,
    ignoredMutants: 0,
    pendingMutants: 0,
    mutationScore: 0,
    fileLevelScores: {},
    totalActionableMutations: 0
  };

  const tasks: Task[] = [];

  for (const [filePath, fileData] of Object.entries(report.files)) {
    let detected = 0;
    let valid = 0;

    for (const mutation of fileData.mutants) {
      summary.totalMutants++;
      
      switch (mutation.status) {
        case 'Killed': summary.killedMutants++; detected++; valid++; break;
        case 'Timeout': summary.timeoutMutants++; detected++; valid++; break;
        case 'Survived': summary.survivingMutants++; valid++; break;
        case 'NoCoverage': summary.noCoverageMutants++; valid++; break;
        case 'CompileError': summary.compileErrorMutants++; break;
        case 'RuntimeError': summary.runtimeErrorMutants++; break;
        case 'Ignored': summary.ignoredMutants++; break;
        case 'Pending': summary.pendingMutants++; break;
      }

      if (mutation.status === 'Survived' || mutation.status === 'NoCoverage') {
        const category = classifyMutation(mutation);
        const { priority, explanation } = getPriority(mutation, category);
        tasks.push(generateTask(mutation, filePath, category, priority, explanation, baselineId));
        summary.totalActionableMutations++;
      }
    }

    summary.fileLevelScores[filePath] = valid > 0 ? (detected / valid) * 100 : 0;
  }

  const totalDetected = summary.killedMutants + summary.timeoutMutants;
  const totalValid = totalDetected + summary.survivingMutants + summary.noCoverageMutants;
  summary.mutationScore = totalValid > 0 ? (totalDetected / totalValid) * 100 : 0;

  return { summary, tasks };
}
