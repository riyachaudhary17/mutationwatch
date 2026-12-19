import { appendFileSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
export function saveJson(dir, name, data) {
    mkdirSync(dir, { recursive: true });
    const tmp = join(dir, name + '.' + randomUUID() + '.tmp');
    writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8');
    renameSync(tmp, join(dir, name));
}
export function logExecution(dir, entry) {
    mkdirSync(dir, { recursive: true });
    appendFileSync(join(dir, 'execution.jsonl'), JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n');
}
