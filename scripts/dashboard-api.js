
import http from 'node:http';
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from 'node:fs';
import { join, resolve, basename } from 'node:path';

const ROOT = process.cwd();
const RUNS_DIR = resolve(ROOT, 'runs/agents');
const PORT = 4174;

const ALLOWED_EVIDENCE_FILES = [
  'run.json',
  'checkpoint.json',
  'comparison.json',
  'execution.jsonl',
  'generation.json',
  'mutation-after.json',
  'mutation-before.json',
  'verification.json',
  'verification.log',
  'vitest.json',
  'candidate.test.ts',
];

function readJson(file) {
  try {
    if (!existsSync(file)) return null;
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function getRuns() {
  if (!existsSync(RUNS_DIR)) return [];

  return readdirSync(RUNS_DIR, { withFileTypes: true })
    .filter((entry) =>
      entry.isDirectory() &&
      /^[a-f0-9-]{36}$/i.test(entry.name)
    )
    .map((entry) => {
      const dir = join(RUNS_DIR, entry.name);
      const run = readJson(join(dir, 'run.json'));

      if (!run || run.runId !== entry.name) return null;

      const verification = readJson(
        join(dir, 'verification.json')
      );

      const vitest = readJson(join(dir, 'vitest.json'));

      const testSuites = (vitest?.testResults ?? []).map((suite) => ({
        name: basename(suite.name),
        status: suite.status,
        passed: (suite.assertionResults ?? []).filter(
          (test) => test.status === 'passed'
        ).length,
        failed: (suite.assertionResults ?? []).filter(
          (test) => test.status === 'failed'
        ).length,
        tests: (suite.assertionResults ?? []).map((test) => ({
          name: test.title,
          status: test.status,
        })),
      }));

      return {
        ...run,
        verification,
        testsPassed: vitest?.numPassedTests ??
          verification?.testsPassed ?? 0,
        testsTotal: vitest?.numTotalTests ?? 0,
        testSuites,
      };
    })
    .filter(Boolean)
    .sort((a, b) =>
      (b.updated || '').localeCompare(a.updated || '')
    );
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': 'http://localhost:5173',
  });
  res.end(JSON.stringify(data, null, 2));
}

function getEvidence(runId) {
  if (!/^[a-f0-9-]{36}$/i.test(runId)) {
    return null;
  }

  const runDir = resolve(RUNS_DIR, runId);

  if (!runDir.startsWith(RUNS_DIR + '\\') ||
      !existsSync(runDir) ||
      !statSync(runDir).isDirectory()) {
    return null;
  }

  const run = readJson(join(runDir, 'run.json'));

  if (!run || run.runId !== runId) {
    return null;
  }

  const files = ALLOWED_EVIDENCE_FILES
    .filter((name) => {
      const filePath = join(runDir, name);
      return existsSync(filePath) && statSync(filePath).isFile();
    })
    .map((name) => {
      const filePath = join(runDir, name);
      const content = readFileSync(filePath, 'utf8');

      return {
        name,
        size: Buffer.byteLength(content, 'utf8'),
        content,
      };
    });

  return {
    runId,
    files,
    totalFiles: files.length,
  };
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const runs = getRuns();
  const latest = runs[0] ?? null;
  const verification = latest?.verification ?? null;

  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  if (url.pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      service: 'MutationWatch Dashboard API',
    });
  }

  if (url.pathname === '/api/overview') {
    return sendJson(res, 200, {
      totalRuns: runs.length,
      acceptedRuns: runs.filter(
        (run) => run.status === 'ACCEPTED'
      ).length,
      latestRun: latest,
      mutationScore: verification?.updatedScore ?? null,
      originalScore: verification?.originalScore ?? null,
      improvement: verification?.improvement ?? null,
      testsPassed: latest?.testsPassed ?? null,
      testsTotal: latest?.testsTotal ?? null,
      mutationsKilled:
        verification?.targetMutationKilled ? 1 : 0,
      regressionDetected:
        verification?.regressionDetected ?? null,
    });
  }

  if (url.pathname === '/api/runs') {
    return sendJson(res, 200, { runs });
  }

  const evidenceMatch = url.pathname.match(
    /^\/api\/runs\/([a-f0-9-]{36})\/evidence$/i
  );

  if (evidenceMatch) {
    const evidence = getEvidence(evidenceMatch[1]);

    if (!evidence) {
      return sendJson(res, 404, { error: 'Run or evidence not found' });
    }

    return sendJson(res, 200, evidence);
  }

  const match = url.pathname.match(
    /^\/api\/runs\/([a-f0-9-]{36})$/i
  );

  if (match) {
    const run = runs.find((item) => item.runId === match[1]);

    if (!run) {
      return sendJson(res, 404, { error: 'Run not found' });
    }

    return sendJson(res, 200, { run });
  }

  return sendJson(res, 404, { error: 'Endpoint not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`MutationWatch API running at http://127.0.0.1:${PORT}`);
});
