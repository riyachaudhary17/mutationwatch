
# MutationWatch
### Autonomous AI-Powered Test Quality Engineering Platform

MutationWatch is an AI-powered test quality engineering platform that identifies weak tests through mutation testing, analyses surviving mutations, generates stronger regression tests using AI agents, and verifies candidate improvements through an automated workflow.

The platform combines StrykerJS, Omega agent orchestration, automated verification, persistent execution evidence, crash recovery, and SonarCloud quality analysis.

## Problem Statement

Traditional software testing can achieve high code coverage while still failing to detect defects. Mutation testing addresses this limitation by introducing controlled changes (mutants) into source code and checking whether existing tests detect them.

MutationWatch aims to automate the identification and improvement of weak tests using AI-powered analysis and verification.

## Key Features

- Mutation analysis and prioritisation.
- AI-powered mutation analysis and test generation.
- Automated candidate verification.
- TypeScript, Vitest and StrykerJS validation.
- Persistent agent execution evidence.
- Checkpoint-based workflow recovery.
- Interactive dashboard for run and evidence inspection.
- SonarCloud code quality integration.

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Application development |
| Node.js | Runtime |
| Omega | AI workflow orchestration |
| Tirion | Hackathon-required agent tooling |
| StrykerJS | Mutation testing |
| Vitest | Test execution |
| SonarCloud | Code quality analysis |
| React + TypeScript | Dashboard |
| Vite | Dashboard development and build |
| Git & GitHub | Version control |

## System Architecture

```text
Source Code
    |
    v
StrykerJS Mutation Testing
    |
    v
Mutation Analysis Engine
    |
    v
Mutation Prioritisation
    |
    v
Structured Mutation Tasks
    |
    v
Omega Agent Workflow
    |
    +----> Input
    |
    +----> Analysis Agent
    |
    +----> Test Generation Agent
    |
    +----> Verification Agent
                |
                +----> TypeScript
                +----> Vitest
                +----> StrykerJS
    |
    v
Final Verification Decision
    |
    v
Run Status, Checkpoints and Evidence
    |
    v
Dashboard and SonarCloud Analysis
```

## Agent Workflow

1. **Input:** Receives a structured mutation task.
2. **Analysis:** Analyses the target function and identifies inputs that distinguish the original implementation from the mutant.
3. **Generation:** Generates structured regression test candidates.
4. **Verification:** Validates candidates using automated checks.
5. **Final Decision:** Records whether the candidate is accepted or rejected and persists the verification evidence.

## Project Milestones

### Milestone 1: Mutation Testing Foundation
**Status: COMPLETE**

- TypeScript and Node.js project setup.
- Vitest integration.
- StrykerJS configuration.
- Sample modules and test cases.

### Milestone 2: Mutation Analysis Engine
**Status: COMPLETE**

- Reads mutation reports.
- Calculates mutation scores.
- Identifies actionable mutations.
- Prioritises mutations.
- Generates structured tasks.
- Persists baseline reports.

### Milestone 3: Autonomous AI Agents and Test Generation
**Status: COMPLETE — CORE WORKFLOW DEMONSTRATED**

- Omega-based workflow orchestration.
- Analysis and test-generation agents.
- Structured candidate verification.
- Tirion integration through the agent execution workflow.

A live-mode agent execution has also been performed. Live execution results must be distinguished from fixture-mode verification results.

### Milestone 4: Crash Recovery and SonarCloud Integration
**Status: COMPLETE — INTEGRATION IMPLEMENTED**

- Persistent run state.
- Checkpoint-based workflow continuation.
- Resume support for interrupted or failed runs.
- SonarCloud quality analysis.

### Milestone 5: Frontend Dashboard and Visualization
**Status: COMPLETE**

Dashboard includes:

- Overview.
- Mutation Analysis.
- AI Agents.
- Run History.
- Test Reports.
- Evidence Viewer.

The Evidence Viewer retrieves allowlisted evidence files through the dashboard API.

### Milestone 6: End-to-End Automation and Validation
**Status: IN PROGRESS**

Remaining validation:

- Final end-to-end workflow verification.
- Crash recovery evidence review.
- Execution log and checkpoint review.
- Six-hour unattended execution.
- Final evidence review.

### Milestone 7: Documentation, Demo and Hackathon Submission
**Status: IN PROGRESS**

- Technical documentation.
- Architecture and workflow explanation.
- Three-minute demonstration.
- Public repository and secrets audit.
- Final hackathon submission.

## Verified Results

### Fixture-Mode Candidate Verification

The following result was obtained from an accepted fixture-mode run:

| Metric | Result |
|---|---:|
| Initial Mutation Score | 69.72% |
| Improved Mutation Score | 74.31% |
| Improvement | +4.59 percentage points |
| Target Mutation | 13 |
| Before | NoCoverage |
| After | Killed |
| Tests Passed | 12 |
| Regression Detected | No |
| Verification Status | ACCEPTED |

These figures represent fixture-mode verification and should not be interpreted as a live-mode accepted result.

### Automated Tests

Latest test execution:

- Test files: 4 passed.
- Total tests: 12 passed.
- Vitest execution successful.

TypeScript typecheck and dashboard production build have also passed in previous validation runs.

### SonarCloud Quality Analysis

Latest verified Quality Gate screenshot:

| Metric | Result |
|---|---|
| Quality Gate | PASSED |
| New Issues | 0 |
| Reliability Rating | A |
| Security Rating | A |
| Security Hotspots Reviewed | 100% |
| Duplications | 0.9% |
| Coverage | Not reported |

## Installation

### Prerequisites

- Node.js
- npm
- Git
- Access to the configured AI agent tooling for live execution

### Clone Repository

```bash
git clone https://github.com/riyachaudhary17/mutationwatch.git
cd mutationwatch
```

### Install Root Dependencies

```bash
npm install
```

### Run Tests

```bash
npm test
```

### Type Checking

```bash
npm run typecheck
```

### Build Root Project

```bash
npm run build
```

## Agent Commands

| Command | Description |
|---|---|
| `npm run agents:dry-run` | Preview agent tasks |
| `npm run agents:run` | Execute agent workflow |
| `npm run agents:status` | Inspect latest run |
| `npm run agents:resume` | Resume an interrupted run |

Fixture-mode example:

```bash
npm run agents:run -- --fixture --limit 1
```

Live execution uses the configured agent tooling. Follow the required provider and credential setup before running it.

## Dashboard

The dashboard is located in the `dashboard/` directory.

Install dashboard dependencies:

```bash
cd dashboard
npm install
```

Start the development server:

```bash
npm run dev
```

The dashboard development server uses Vite. The dashboard API is provided by:

```bash
node scripts/dashboard-api.js
```

Run the API from the project root in a separate terminal.

## Evidence and Run Persistence

Execution evidence is stored locally:

```text
runs/
  baselines/
  agents/
```

Agent run directories contain execution state, checkpoints, verification reports and other workflow evidence.

The dashboard API exposes allowlisted evidence files for inspection.

## Future Work

- Complete final end-to-end validation.
- Complete the six-hour unattended execution.
- Review final run logs and checkpoint evidence.
- Finalise the demonstration and submission materials.

## Repository

GitHub: https://github.com/riyachaudhary17/mutationwatch

Developed as part of the WeMakeDevs Night Shift Hackathon.

---

**MutationWatch — Building more intelligent, autonomous, and reliable software testing workflows.**
