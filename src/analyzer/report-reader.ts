import { StrykerReport } from './types.js';
import * as fs from 'fs';

export function readReport(path: string): StrykerReport {
  if (!fs.existsSync(path)) {
    throw new Error(`Report file not found: ${path}`);
  }
  const content = fs.readFileSync(path, 'utf8');
  try {
    return JSON.parse(content) as StrykerReport;
  } catch (e) {
    throw new Error(`Malformed JSON in report: ${path}`);
  }
}
