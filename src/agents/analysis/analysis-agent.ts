// Minimal implementation of an agent using Omega concepts directly
export const analysisAgent = {
  id: 'analysis-agent',
  async process(input: { tasks: any[] }) {
    const pending = input.tasks.filter((t: any) => t.status === 'PENDING');
    pending.sort((a: any, b: any) => a.priority - b.priority);
    return { selectedTasks: pending.slice(0, 5) };
  }
};
