
import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://127.0.0.1:4174'

type TestCase = {
  name: string
  status: string
}

type TestSuite = {
  name: string
  status: string
  passed: number
  failed: number
  tests: TestCase[]
}

type Verification = {
  status: string
  originalScore: number
  updatedScore: number
  improvement: number
  mutationId: string
  sourceFile?: string
  targetBefore: string
  targetAfter: string
  targetMutationKilled: boolean
  regressionDetected: boolean
  rejectionReason?: string
  testsPassed?: number
}

type Run = {
  runId: string
  taskId: string
  mode: string
  status: string
  updated: string
  testsPassed: number
  testsTotal: number
  testSuites?: TestSuite[]
  verification?: Verification | null
}

type Overview = {
  totalRuns: number
  acceptedRuns: number
  mutationScore: number | null
  originalScore: number | null
  improvement: number | null
  testsPassed: number | null
  testsTotal: number | null
  mutationsKilled: number
  regressionDetected: boolean | null
  latestRun: Run | null
}

type EvidenceFile = {
  name: string
  size: number
  content: string
}

type EvidenceResponse = {
  runId: string
  totalFiles: number
  files: EvidenceFile[]
}

type Page =
  | 'Overview'
  | 'Mutation Analysis'
  | 'AI Agents'
  | 'Run History'
  | 'Test Reports'
  | 'Evidence Viewer'

const navigation: { name: Page; icon: string }[] = [
  { name: 'Overview', icon: '▦' },
  { name: 'Mutation Analysis', icon: '◈' },
  { name: 'AI Agents', icon: '◎' },
  { name: 'Run History', icon: '◷' },
  { name: 'Test Reports', icon: '▤' },
  { name: 'Evidence Viewer', icon: '⌕' },
]

function App() {
  const [page, setPage] = useState<Page>('Overview')
  const [overview, setOverview] = useState<Overview | null>(null)
  const [runs, setRuns] = useState<Run[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [lastRefreshed, setLastRefreshed] = useState('')
  const [error, setError] = useState('')

  const [selectedRun, setSelectedRun] = useState<Run | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')

  const [evidenceRunId, setEvidenceRunId] = useState('')
  const [evidence, setEvidence] = useState<EvidenceResponse | null>(null)
  const [evidenceLoading, setEvidenceLoading] = useState(false)
  const [evidenceError, setEvidenceError] = useState('')
  const [selectedFile, setSelectedFile] = useState('')

  async function loadDashboard() {
    if (refreshing) return

    try {
      setRefreshing(true)
      setError('')

      const [overviewResponse, runsResponse] = await Promise.all([
        fetch(`${API}/api/overview`),
        fetch(`${API}/api/runs`),
      ])

      if (!overviewResponse.ok || !runsResponse.ok) {
        throw new Error('API request failed')
      }

      const overviewData = await overviewResponse.json()
      const runsData = await runsResponse.json()

      setOverview(overviewData)
      setRuns(runsData.runs ?? [])
      setLastRefreshed(new Date().toLocaleTimeString())

      if (!evidenceRunId && runsData.runs?.length) {
        setEvidenceRunId(runsData.runs[0].runId)
      }
    } catch {
      setError('Unable to refresh dashboard. Please check backend connection.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  async function openRun(runId: string) {
    try {
      setDetailLoading(true)
      setDetailError('')
      setSelectedRun(null)

      const response = await fetch(`${API}/api/runs/${runId}`)

      if (!response.ok) {
        throw new Error('Could not load run details')
      }

      const data = await response.json()

      if (!data.run) {
        throw new Error('Run details not found')
      }

      setSelectedRun(data.run)
    } catch {
      setDetailError('Unable to load this run. Please try again.')
    } finally {
      setDetailLoading(false)
    }
  }

  async function loadEvidence(runId: string) {
    if (!runId) {
      setEvidenceError('Please select a run first.')
      return
    }

    try {
      setEvidenceLoading(true)
      setEvidenceError('')
      setEvidence(null)
      setSelectedFile('')

      const response = await fetch(
        `${API}/api/runs/${encodeURIComponent(runId)}/evidence`
      )

      if (!response.ok) {
        throw new Error('Could not load evidence files.')
      }

      const data: EvidenceResponse = await response.json()
      setEvidence(data)

      if (data.files.length > 0) {
        setSelectedFile(data.files[0].name)
      }
    } catch {
      setEvidenceError('Unable to load evidence. Please check backend.')
    } finally {
      setEvidenceLoading(false)
    }
  }

  function backToHistory() {
    setSelectedRun(null)
    setDetailError('')
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const latest = overview?.latestRun
  const verification = latest?.verification

  const formatDate = (date: string) =>
    date ? new Date(date).toLocaleString() : '—'

  const score = (value?: number | null) =>
    value == null ? '—' : `${value.toFixed(2)}%`

  function Status({ value }: { value: string }) {
    return (
      <span
        className={`run-status ${
          value === 'ACCEPTED' || value === 'passed' ? 'accepted' : ''
        }`}
      >
        {value}
      </span>
    )
  }

  function OverviewPage() {
    const stats = [
      ['Mutation Score', score(overview?.mutationScore),
        `Previously ${score(overview?.originalScore)}`, '◈'],
      ['Tests Passed',
        overview ? `${overview.testsPassed}/${overview.testsTotal}` : '—',
        'Latest run', '✓'],
      ['Agent Runs', String(overview?.totalRuns ?? '—'),
        `${overview?.acceptedRuns ?? 0} accepted`, '◎'],
      ['Target Mutations Killed',
        String(overview?.mutationsKilled ?? '—'), 'Latest run', '⌁'],
    ]

    return (
      <>
        <div className="stats-grid">
          {stats.map(([label, value, note, icon]) => (
            <div className="stat-card" key={label}>
              <div className="stat-top">
                <span>{label}</span>
                <span className="stat-icon">{icon}</span>
              </div>
              <h2>{loading ? '...' : value}</h2>
              <p>{note}</p>
            </div>
          ))}
        </div>

        <div className="panels-grid">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Mutation analysis</h3>
                <p>Latest verified mutation score</p>
              </div>
              <Status value={verification?.status ?? 'NO DATA'} />
            </div>

            {verification ? (
              <div className="analysis-result">
                <div className="score-comparison">
                  <div>
                    <small>Before</small>
                    <strong>{score(verification.originalScore)}</strong>
                  </div>
                  <span>→</span>
                  <div>
                    <small>After</small>
                    <strong className="success-text">
                      {score(verification.updatedScore)}
                    </strong>
                  </div>
                </div>

                <div className="improvement">
                  +{verification.improvement.toFixed(2)} percentage points
                </div>

                <div className="mutation-detail">
                  <span>Mutation #{verification.mutationId}</span>
                  <strong>
                    {verification.targetBefore} → {verification.targetAfter}
                  </strong>
                </div>

                <div className="mutation-detail">
                  <span>Regression</span>
                  <strong>
                    {verification.regressionDetected
                      ? 'Detected' : 'None detected'}
                  </strong>
                </div>
              </div>
            ) : <p>No mutation data available.</p>}
          </section>

          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Latest AI agent run</h3>
                <p>Most recent workflow execution</p>
              </div>
              <Status value={latest?.status ?? 'NO DATA'} />
            </div>

            <div className="agent-list">
              <div className="agent-row">
                <div className="agent-symbol">◎</div>
                <div className="agent-info">
                  <strong>Workflow result</strong>
                  <small>{latest?.mode ?? 'No run data'} mode</small>
                </div>
                <Status value={latest?.status ?? 'Pending'} />
              </div>

              <div className="agent-row">
                <div className="agent-symbol">✓</div>
                <div className="agent-info">
                  <strong>Test verification</strong>
                  <small>
                    {latest
                      ? `${latest.testsPassed}/${latest.testsTotal} tests passed`
                      : 'Waiting for run data'}
                  </small>
                </div>
              </div>

              <div className="agent-row">
                <div className="agent-symbol">◈</div>
                <div className="agent-info">
                  <strong>Task ID</strong>
                  <small>{latest?.taskId ?? '—'}</small>
                </div>
              </div>

              <div className="agent-row">
                <div className="agent-symbol">◷</div>
                <div className="agent-info">
                  <strong>Last updated</strong>
                  <small>{latest ? formatDate(latest.updated) : '—'}</small>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="chart-grid">
          <section className="panel chart-panel">
            <h3>Mutation Score Comparison</h3>
            <p>Original vs updated mutation score</p>
            {[
              { label: 'Before', value: overview?.originalScore ?? 0 },
              { label: 'After', value: overview?.mutationScore ?? 0 },
            ].map((item) => (
              <div className="chart-row" key={item.label}>
                <div className="chart-label">
                  <span>{item.label}</span>
                  <strong>{item.value.toFixed(2)}%</strong>
                </div>
                <div className="chart-track">
                  <div
                    className={`chart-fill ${
                      item.label === 'After' ? 'chart-green' : ''
                    }`}
                    style={{
                      width: `${Math.max(0, Math.min(100, item.value))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </section>

          <section className="panel chart-panel">
            <h3>AI Agent Run Results</h3>
            <p>Accepted and rejected workflow runs</p>
            {[
              { label: 'Accepted',
                value: runs.filter((run) => run.status === 'ACCEPTED').length },
              { label: 'Rejected',
                value: runs.filter((run) => run.status === 'REJECTED').length },
            ].map((item) => (
              <div className="chart-row" key={item.label}>
                <div className="chart-label">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
                <div className="chart-track">
                  <div
                    className={`chart-fill ${
                      item.label === 'Accepted'
                        ? 'chart-green' : 'chart-orange'
                    }`}
                    style={{
                      width: `${runs.length
                        ? (item.value / runs.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </section>

          <section className="panel chart-panel">
            <h3>Test Execution Results</h3>
            <p>Latest run test outcomes</p>
            {[
              { label: 'Passed', value: latest?.testsPassed ?? 0 },
              { label: 'Failed',
                value: Math.max(0,
                  (latest?.testsTotal ?? 0) - (latest?.testsPassed ?? 0)) },
            ].map((item) => (
              <div className="chart-row" key={item.label}>
                <div className="chart-label">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
                <div className="chart-track">
                  <div
                    className={`chart-fill ${
                      item.label === 'Passed' ? 'chart-green' : 'chart-orange'
                    }`}
                    style={{
                      width: `${latest?.testsTotal
                        ? (item.value / latest.testsTotal) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </section>
        </div>
      </>
    )
  }

  function MutationPage() {
    return (
      <section className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Mutation Analysis</h3>
            <p>Latest mutation testing comparison and verification</p>
          </div>
          <Status value={verification?.status ?? 'NO DATA'} />
        </div>

        {verification ? (
          <>
            <div className="score-comparison large-score">
              <div>
                <small>Original mutation score</small>
                <strong>{score(verification.originalScore)}</strong>
              </div>
              <span>→</span>
              <div>
                <small>Updated mutation score</small>
                <strong className="success-text">
                  {score(verification.updatedScore)}
                </strong>
              </div>
            </div>

            <div className="improvement">
              Improvement: +{verification.improvement.toFixed(2)} percentage points
            </div>

            <div className="detail-grid">
              <div className="detail-card">
                <small>Mutation ID</small>
                <strong>#{verification.mutationId}</strong>
              </div>
              <div className="detail-card">
                <small>Target before</small>
                <strong>{verification.targetBefore}</strong>
              </div>
              <div className="detail-card">
                <small>Target after</small>
                <strong>{verification.targetAfter}</strong>
              </div>
              <div className="detail-card">
                <small>Mutation killed</small>
                <strong>{verification.targetMutationKilled ? 'Yes' : 'No'}</strong>
              </div>
              <div className="detail-card">
                <small>Regression</small>
                <strong>
                  {verification.regressionDetected ? 'Detected' : 'None detected'}
                </strong>
              </div>
              <div className="detail-card">
                <small>Source file</small>
                <strong>{verification.sourceFile ?? 'Not available'}</strong>
              </div>
            </div>
          </>
        ) : <p>No verification data available.</p>}
      </section>
    )
  }

  function AgentsPage() {
    return (
      <section className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>AI Agent Activity</h3>
            <p>Recorded autonomous workflow executions</p>
          </div>
          <span className="tag">{runs.length} RUNS</span>
        </div>

        {runs.map((run) => (
          <div className="agent-row" key={run.runId}>
            <div className="agent-symbol">◎</div>
            <div className="agent-info">
              <strong>{run.runId.slice(0, 8)} · {run.mode} mode</strong>
              <small>Task: {run.taskId} · {formatDate(run.updated)}</small>
            </div>
            <Status value={run.status} />
          </div>
        ))}

        {runs.length === 0 && <p>No agent runs recorded yet.</p>}

        <p className="page-note">
          This page displays recorded run outcomes. Agent-stage activity is
          not inferred when it is absent from saved run data.
        </p>
      </section>
    )
  }

  function RunDetailsPage() {
    const run = selectedRun
    const result = run?.verification
    const suites = run?.testSuites ?? []

    if (detailLoading) {
      return <section className="panel page-panel"><p>Loading run details...</p></section>
    }

    if (detailError || !run) {
      return (
        <section className="panel page-panel">
          <button className="refresh-button" onClick={backToHistory}>
            ← Back to Run History
          </button>
          <p className="error-banner">
            {detailError || 'Run details are not available.'}
          </p>
        </section>
      )
    }

    return (
      <section className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Run Details</h3>
            <p>Complete verification summary for this workflow run</p>
          </div>
          <Status value={run.status} />
        </div>

        <button className="refresh-button" onClick={backToHistory}>
          ← Back to Run History
        </button>

        <div className="detail-grid">
          <div className="detail-card">
            <small>Run ID</small><strong>{run.runId}</strong>
          </div>
          <div className="detail-card">
            <small>Task ID</small><strong>{run.taskId}</strong>
          </div>
          <div className="detail-card">
            <small>Execution mode</small><strong>{run.mode}</strong>
          </div>
          <div className="detail-card">
            <small>Updated</small><strong>{formatDate(run.updated)}</strong>
          </div>
          <div className="detail-card">
            <small>Tests passed</small>
            <strong className="success-text">{run.testsPassed}/{run.testsTotal}</strong>
          </div>
          <div className="detail-card">
            <small>Run status</small><strong>{run.status}</strong>
          </div>
        </div>

        <div className="panel-heading">
          <div>
            <h3>Mutation Verification</h3>
            <p>Before and after mutation analysis</p>
          </div>
          {result && <Status value={result.status} />}
        </div>

        {result ? (
          <>
            <div className="score-comparison large-score">
              <div>
                <small>Original score</small>
                <strong>{score(result.originalScore)}</strong>
              </div>
              <span>→</span>
              <div>
                <small>Updated score</small>
                <strong className="success-text">{score(result.updatedScore)}</strong>
              </div>
            </div>
            <div className="improvement">
              Improvement: +{result.improvement.toFixed(2)} percentage points
            </div>
            <div className="detail-grid">
              <div className="detail-card">
                <small>Mutation ID</small><strong>#{result.mutationId}</strong>
              </div>
              <div className="detail-card">
                <small>Target before</small><strong>{result.targetBefore}</strong>
              </div>
              <div className="detail-card">
                <small>Target after</small><strong>{result.targetAfter}</strong>
              </div>
              <div className="detail-card">
                <small>Mutation killed</small>
                <strong>{result.targetMutationKilled ? 'Yes' : 'No'}</strong>
              </div>
              <div className="detail-card">
                <small>Regression detected</small>
                <strong>{result.regressionDetected ? 'Yes' : 'No'}</strong>
              </div>
              <div className="detail-card">
                <small>Source file</small>
                <strong>{result.sourceFile ?? 'Not available'}</strong>
              </div>
            </div>
            {result.rejectionReason && (
              <p className="page-note">Rejection reason: {result.rejectionReason}</p>
            )}
          </>
        ) : <p className="page-note">Verification details are not available for this run.</p>}

        <div className="panel-heading">
          <div>
            <h3>Test Execution Details</h3>
            <p>Test suites and individual test outcomes</p>
          </div>
          <span className="tag">{run.testsTotal} TESTS</span>
        </div>

        {suites.length > 0 ? suites.map((suite) => (
          <div className="report-suite" key={suite.name}>
            <div className="report-suite-heading">
              <strong>{suite.name}</strong>
              <span>{suite.passed} passed · {suite.failed} failed</span>
            </div>
            {suite.tests.map((test, index) => (
              <div className="test-case" key={`${suite.name}-${index}`}>
                <span>{test.name}</span>
                <Status value={test.status} />
              </div>
            ))}
          </div>
        )) : (
          <p className="page-note">
            Individual test suite details are not available for this run.
          </p>
        )}
      </section>
    )
  }

  function HistoryPage() {
    if (selectedRun || detailLoading || detailError) {
      return <RunDetailsPage />
    }

    return (
      <section className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Run History</h3>
            <p>All saved MutationWatch agent runs</p>
          </div>
          <span className="tag">{runs.length} RUNS</span>
        </div>

        <p className="page-note">
          Select any run to view its complete verification and test report.
        </p>

        <div className="history-table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Run ID</th><th>Mode</th><th>Status</th>
                <th>Tests</th><th>Updated</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((run) => (
                <tr
                  key={run.runId}
                  onClick={() => openRun(run.runId)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openRun(run.runId)
                    }
                  }}
                  tabIndex={0}
                  title="Click to view run details"
                  style={{ cursor: 'pointer' }}
                >
                  <td title={run.runId}>{run.runId.slice(0, 8)}...</td>
                  <td>{run.mode}</td>
                  <td><Status value={run.status} /></td>
                  <td>{run.testsPassed}/{run.testsTotal}</td>
                  <td>{formatDate(run.updated)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {runs.length === 0 && <p>No runs available.</p>}
      </section>
    )
  }

  function ReportsPage() {
    const suites = latest?.testSuites ?? []

    return (
      <section className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Test Reports</h3>
            <p>Test execution details from the latest run</p>
          </div>
          <span className="tag">{latest?.testsTotal ?? 0} TESTS</span>
        </div>

        <div className="detail-grid">
          <div className="detail-card">
            <small>Tests passed</small>
            <strong className="success-text">{latest?.testsPassed ?? 0}</strong>
          </div>
          <div className="detail-card">
            <small>Total tests</small><strong>{latest?.testsTotal ?? 0}</strong>
          </div>
          <div className="detail-card">
            <small>Run status</small><strong>{latest?.status ?? '—'}</strong>
          </div>
        </div>

        {suites.length > 0 ? suites.map((suite) => (
          <div className="report-suite" key={suite.name}>
            <div className="report-suite-heading">
              <strong>{suite.name}</strong>
              <span>{suite.passed} passed · {suite.failed} failed</span>
            </div>
            {suite.tests.map((test, index) => (
              <div className="test-case" key={`${suite.name}-${index}`}>
                <span>{test.name}</span>
                <Status value={test.status} />
              </div>
            ))}
          </div>
        )) : (
          <p className="page-note">
            Detailed test suite information is not available for this run.
            Summary counts are shown above.
          </p>
        )}
      </section>
    )
  }

  function EvidencePage() {
    const currentFile = evidence?.files.find(
      (file) => file.name === selectedFile
    )

    return (
      <section className="panel page-panel">
        <div className="panel-heading">
          <div>
            <h3>Evidence Viewer</h3>
            <p>Inspect actual files generated during agent runs</p>
          </div>
          <span className="tag">
            {evidence ? `${evidence.totalFiles} FILES` : 'RUN EVIDENCE'}
          </span>
        </div>

        <div className="evidence-controls">
          <label htmlFor="evidence-run-select">Select agent run</label>
          <select
            id="evidence-run-select"
            value={evidenceRunId}
            onChange={(event) => {
              setEvidenceRunId(event.target.value)
              setEvidence(null)
              setSelectedFile('')
              setEvidenceError('')
            }}
          >
            <option value="">Choose a run</option>
            {runs.map((run) => (
              <option key={run.runId} value={run.runId}>
                {run.runId.slice(0, 8)}... · {run.status} · {run.mode}
              </option>
            ))}
          </select>

          <button
            className="refresh-button"
            onClick={() => loadEvidence(evidenceRunId)}
            disabled={!evidenceRunId || evidenceLoading}
          >
            {evidenceLoading ? 'Loading...' : 'Load Evidence'}
          </button>
        </div>

        {evidenceError && (
          <div className="error-banner">{evidenceError}</div>
        )}

        {evidenceLoading && (
          <p className="page-note">Loading evidence files...</p>
        )}

        {evidence && (
          <>
            <div className="evidence-summary">
              <div className="detail-card">
                <small>Run ID</small>
                <strong>{evidence.runId}</strong>
              </div>
              <div className="detail-card">
                <small>Evidence files</small>
                <strong>{evidence.totalFiles}</strong>
              </div>
            </div>

            {evidence.files.length > 0 ? (
              <div className="evidence-layout">
                <div className="evidence-file-list">
                  <h4>Evidence files</h4>
                  {evidence.files.map((file) => (
                    <button
                      key={file.name}
                      className={`evidence-file-button ${
                        selectedFile === file.name ? 'active' : ''
                      }`}
                      onClick={() => setSelectedFile(file.name)}
                    >
                      <span>▤</span>
                      <span className="evidence-file-name">{file.name}</span>
                      <small>{(file.size / 1024).toFixed(1)} KB</small>
                    </button>
                  ))}
                </div>

                <div className="evidence-content">
                  {currentFile ? (
                    <>
                      <div className="evidence-content-heading">
                        <div>
                          <h4>{currentFile.name}</h4>
                          <small>{(currentFile.size / 1024).toFixed(2)} KB</small>
                        </div>
                        <button
                          className="refresh-button"
                          onClick={() => {
                            navigator.clipboard?.writeText(currentFile.content)
                          }}
                        >
                          Copy content
                        </button>
                      </div>
                      <pre className="evidence-code">
                        {currentFile.content}
                      </pre>
                    </>
                  ) : <p>Select a file to inspect its contents.</p>}
                </div>
              </div>
            ) : <p className="page-note">No evidence files found for this run.</p>}
          </>
        )}

        {!evidence && !evidenceLoading && !evidenceError && (
          <p className="page-note">
            Select a run and click Load Evidence to inspect its saved files.
          </p>
        )}
      </section>
    )
  }

  const pageContent = {
    Overview: <OverviewPage />,
    'Mutation Analysis': <MutationPage />,
    'AI Agents': <AgentsPage />,
    'Run History': <HistoryPage />,
    'Test Reports': <ReportsPage />,
    'Evidence Viewer': <EvidencePage />,
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <div>
            <h2>MutationWatch</h2>
            <span>AI TEST ENGINEERING</span>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav>
          {navigation.map((item) => (
            <button
              className={`nav-item ${page === item.name ? 'active' : ''}`}
              key={item.name}
              onClick={() => {
                setPage(item.name)
                setSelectedRun(null)
                setDetailError('')
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className={`status-dot ${error ? 'offline' : ''}`} />
          <div>
            <strong>API status</strong>
            <small>
              {error ? 'Connection error' : loading ? 'Connecting...' : 'Connected'}
            </small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace /</span>
            <strong>
              {' '}
              {page === 'Run History' && selectedRun ? 'Run Details' : page}
            </strong>
          </div>

          <div className="profile">
            <span className="online-dot" />
            Local environment
            <div className="avatar">M</div>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">PROJECT CONTROL CENTER</p>
              <h1>
                {page === 'Overview'
                  ? 'Mutation Dashboard'
                  : page === 'Run History' && selectedRun
                    ? 'Run Details'
                    : page}
              </h1>
              <p className="subtitle">
                Monitor mutation quality, AI agents and test execution.
              </p>
              {lastRefreshed && (
                <small className="last-refreshed">
                  Last refreshed: {lastRefreshed}
                </small>
              )}
            </div>

            <button
              className="refresh-button"
              onClick={loadDashboard}
              disabled={refreshing}
            >
              {refreshing ? '↻ Refreshing...' : '↻ Refresh data'}
            </button>
          </div>

          {error && <div className="error-banner">{error}</div>}

          {loading ? (
            <div className="panel page-panel">Loading dashboard data...</div>
          ) : (
            pageContent[page]
          )}

          <footer>
            <span>MutationWatch <b>v0.1.0</b></span>
            <span>Autonomous AI-powered test quality engineering</span>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
