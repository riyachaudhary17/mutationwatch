import { AnalysisSummary } from './types.js';
import { Task } from './task-generator.js';
import * as fs from 'fs';
import * as path from 'path';

export function saveBaseline(
  baselineId: string,
  summary: AnalysisSummary,
  tasks: Task[]
) {
  const dir = path.join('runs', 'baselines', baselineId);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(path.join(dir, 'analysis-summary.json'), JSON.stringify(summary, null, 2));
  fs.writeFileSync(path.join(dir, 'tasks.json'), JSON.stringify(tasks, null, 2));
}
