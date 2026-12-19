import * as fs from 'fs';
import * as path from 'path';

export const CHECKPOINT_DIR = path.join(process.cwd(), 'runs', 'agents', 'checkpoints');

export function saveCheckpoint(runId: string, state: any) {
  if (!fs.existsSync(CHECKPOINT_DIR)) {
    fs.mkdirSync(CHECKPOINT_DIR, { recursive: true });
  }
  const filePath = path.join(CHECKPOINT_DIR, `${runId}.json`);
  fs.writeFileSync(filePath, JSON.stringify(state, null, 2));
}

export function loadCheckpoint(runId: string) {
  const filePath = path.join(CHECKPOINT_DIR, `${runId}.json`);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
  return null;
}
