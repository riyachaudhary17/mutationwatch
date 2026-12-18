export interface Mutation {
  id: string;
  mutatorName: string;
  replacement: string;
  status: 'Killed' | 'Survived' | 'NoCoverage' | 'Timeout' | 'CompileError' | 'RuntimeError' | 'Ignored' | 'Pending';
  location: {
    start: { line: number; column: number };
    end: { line: number; column: number };
  };
  coveredBy?: string[];
}

export interface StrykerReport {
  files: {
    [filePath: string]: {
      mutants: Mutation[];
    };
  };
}

export interface AnalysisSummary {
  totalMutants: number;
  killedMutants: number;
  survivingMutants: number;
  noCoverageMutants: number;
  timeoutMutants: number;
  compileErrorMutants: number;
  runtimeErrorMutants: number;
  ignoredMutants: number;
  pendingMutants: number;
  mutationScore: number;
  fileLevelScores: { [file: string]: number };
  totalActionableMutations: number;
}
