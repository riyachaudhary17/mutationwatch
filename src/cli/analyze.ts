import { readReport } from '../analyzer/report-reader.js';
import { analyze } from '../analyzer/index.js';
import { saveBaseline } from '../analyzer/baseline-store.js';

const reportPath = process.argv[2] || 'reports/mutation/mutation.json';
const report = readReport(reportPath);
const baselineId = new Date().toISOString().replace(/[:.]/g, '-');
const { summary, tasks } = analyze(report, baselineId);
saveBaseline(baselineId, summary, tasks);

console.log('Analysis complete. Summary and tasks saved.');
console.log(`Mutation Score: ${summary.mutationScore.toFixed(2)}%`);
console.log(`Actionable Mutations: ${tasks.length}`);
