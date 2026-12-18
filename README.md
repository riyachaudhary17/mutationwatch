# MutationWatch

MutationWatch is an autonomous AI-powered test quality engineering platform that uses Omega, Tirion, StrykerJS and SonarQube to identify weak tests, generate stronger test cases and verify improvements overnight.

## Milestone 2 Implementation

Implemented the Mutation Analysis Engine, prioritisation system, and baseline persistence.

### Functionality
- **Analysis Engine**: Reads StrykerJS reports and calculates mutation scores and actionable mutants.
- **Priority Engine**: Classifies and prioritises mutations (HIGH, MEDIUM, LOW) for targeted test generation.
- **Task Generation**: Converts actionable mutations into structured, PENDING tasks for future agent consumption.
- **Baseline Persistence**: Saves analysis outputs to `runs/baselines/`.

### Installation
1. `npm install`
2. `npm run build`

### Commands
- `npm run analyze`: Runs the analysis engine on the default report (`reports/mutation/mutation.json`).

### Implementation Status
- Basic analysis, classification, and task generation are implemented.
- Persistence is working.
- Automated tests cover key functionality.
- AI task generation is structured but lacks full code extraction.
- Omega integration is not yet complete.

### Tools Used
- Tirion
- ChatGPT
- Node.js Built-in Modules
- Vitest
- TypeScript
