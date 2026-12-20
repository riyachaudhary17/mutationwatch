# MutationWatch 🚀

### Autonomous AI-Powered Test Quality Engineering Platform

MutationWatch is an AI-powered test quality engineering platform designed to identify weak tests, analyse surviving mutations, generate stronger test cases, and verify improvements through an automated workflow.

It combines mutation testing, AI agents, automated verification, and code quality analysis to improve software testing reliability.

---

## 📌 Problem Statement

Traditional testing approaches may report high code coverage while still allowing weak test cases to pass. Mutation testing helps identify these weaknesses by introducing small changes into source code and checking whether existing tests detect them.

MutationWatch aims to automate this process using AI-powered analysis and test generation.

## 🎯 Project Objectives

- Identify weak test cases using mutation testing.
- Analyse and prioritise actionable mutations.
- Generate improved test cases using AI agents.
- Automatically verify generated tests.
- Recover interrupted agent workflows.
- Monitor code quality using SonarQube.
- Support automated and unattended test improvement workflows.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Main development language |
| Node.js | Runtime environment |
| Omega | AI agent workflow orchestration |
| Tirion | Hackathon-required agent tooling |
| StrykerJS | Mutation testing |
| Vitest | Automated test execution |
| SonarQube Cloud | Code quality analysis |
| Git & GitHub | Version control and collaboration |

---

## 🏗️ System Architecture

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
Task Generation
     |
     v
Omega Agent Workflow
     |
     +----> Input
     |
     +----> Analysis
     |
     +----> Test Generation
     |
     +----> Verification
     |          |
     |          +----> TypeScript
     |          +----> Vitest
     |          +----> StrykerJS
     |
     v
Final Decision
     |
     v
Evidence and Run Persistence
     |
     v
SonarQube Quality Analysis
```

---

# 📍 Project Milestones

## Milestone 1: Mutation Testing Foundation

**Status: COMPLETE**

Implemented the initial project foundation.

### Completed Work
- TypeScript project setup.
- Node.js environment configuration.
- Vitest testing framework integration.
- StrykerJS mutation testing configuration.
- Sample source modules and test cases.
- Initial mutation testing workflow.

## Milestone 2: Mutation Analysis Engine

**Status: COMPLETE**

Implemented the Mutation Analysis Engine, prioritisation system, and baseline persistence.

### Completed Work
- Reads StrykerJS mutation reports.
- Calculates mutation scores.
- Identifies actionable mutations.
- Classifies mutations into HIGH, MEDIUM, and LOW priority.
- Generates structured mutation tasks.
- Persists baseline analysis in `runs/baselines/`.

## Milestone 3: Autonomous AI Agents and Test Generation

**Status: CORE WORKFLOW DEMONSTRATED**

Implemented the core AI agent workflow using Omega.

### Agent Workflow

1. **Input:** Receives structured mutation tasks.
2. **Analysis:** Analyses the target function and mutation.
3. **Generation:** Generates candidate test cases.
4. **Verification:** Runs TypeScript, Vitest, and StrykerJS.
5. **Final Decision:** Evaluates verification results and records the outcome.

### Verified Results

- Successfully generated a candidate test for mutation 13.
- Mutation 13 changed from NoCoverage to Killed.
- 12 tests passed.
- Candidate verification returned ACCEPTED.
- Mutation score improved from 69.72% to 74.31%.

*These results were obtained in fixture mode.*

## Milestone 4: Crash Recovery and SonarQube Integration

**Status: COMPLETE**

Implemented and verified interrupted-run recovery and code quality integration.

### Crash Recovery

- Started an agent workflow.
- Interrupted execution during verification.
- Confirmed that the run state remained available.
- Verified the interrupted run using the status command.
- Resumed the same run using `agents:resume`.
- Confirmed that execution continued from the verification stage.
- Successfully completed the recovered run.

### SonarQube Quality Analysis

Latest verified project overview:

| Metric | Result |
|---|---|
| Quality Gate | PASSED |
| Security Rating | A |
| Reliability Rating | A |
| Maintainability Rating | A |
| Security Hotspots Reviewed | 100% |
| Duplications | 0.0% |
| Coverage | Not reported |

## Milestone 5: Frontend Dashboard and Visualization

**Status: PENDING**

Planned Work:
- Dashboard for mutation analysis results.
- Mutation score visualisation.
- Agent execution status.
- Test generation results.
- Run history and evidence.
- Code quality metrics.

## Milestone 6: End-to-End Automation and Validation

**Status: PENDING**

Planned Work:
- Complete workflow automation.
- Live agent integration validation.
- Extended unattended execution.
- Six-hour continuous run with logs.
- Error handling and recovery validation.
- End-to-end testing.

## Milestone 7: Documentation, Demo and Hackathon Submission

**Status: IN PROGRESS**

Planned Work:
- Complete technical documentation.
- Architecture and workflow explanation.
- Demo recording.
- Crash recovery demonstration.
- Pull-the-plug test demonstration.
- GitHub repository preparation.
- Hackathon submission.

---

# ⚙️ Installation

### Prerequisites

- Node.js
- npm
- Git
- TypeScript-compatible development environment

### Clone Repository

```bash
git clone https://github.com/riyachaudhary17/mutationwatch.git
cd mutationwatch
```

### Install Dependencies

```bash
npm install
```

### Type Checking

```bash
npm run typecheck
```

### Run Tests

```bash
npm test
```

### Build Project

```bash
npm run build
```

---

# 💻 Available Commands

| Command | Description |
|---|---|
| `npm run build` | Builds the TypeScript project |
| `npm run typecheck` | Checks TypeScript types |
| `npm test` | Runs Vitest tests |
| `npm run mutation` | Runs StrykerJS mutation testing |
| `npm run analyze` | Runs mutation analysis |
| `npm run agents:dry-run` | Previews agent tasks |
| `npm run agents:run` | Executes agent workflow |
| `npm run agents:status` | Displays current agent run status |
| `npm run agents:resume` | Resumes an interrupted run |

### Fixture Mode Example

```bash
npm run agents:run -- --fixture --limit 1
```

---

# 📊 Latest Verification Results

| Verification | Result |
|---|---|
| TypeScript Typecheck | PASS |
| Vitest Test Files | 4 Passed |
| Total Tests | 12 Passed |
| Crash Recovery | PASS |
| Recovered Run | ACCEPTED |
| Mutation 13 | KILLED |
| Initial Mutation Score | 69.72% |
| Improved Mutation Score | 74.31% |
| SonarQube Quality Gate | PASSED |

---

# 📁 Evidence and Run Persistence

Agent execution evidence is stored locally under:

```text
runs/
  baselines/
  agents/
```

Each agent run maintains its execution evidence and status for inspection and recovery.

---

# 🔮 Future Scope

- Live Tirion integration validation.
- Six-hour unattended agent execution.
- Interactive frontend dashboard.
- Advanced mutation analytics.
- More robust AI-generated test cases.
- Improved end-to-end automation.
- Extended reporting and visualisation.

---

# 👩‍💻 Repository

**GitHub:** https://github.com/riyachaudhary17/mutationwatch

MutationWatch is being developed as part of the WeMakeDevs Night Shift Hackathon.

---

*Building more intelligent, autonomous, and reliable software testing workflows.*