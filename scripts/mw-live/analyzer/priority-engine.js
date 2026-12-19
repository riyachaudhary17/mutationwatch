export function prioritize(mutants) {
    return mutants.map(mutant => {
        let priority = 'LOW';
        let priorityExplanation = 'Standard mutation';
        // Simple priority logic based on mutator
        if (mutant.mutatorName.includes('Conditional') || mutant.mutatorName.includes('Logical')) {
            priority = 'HIGH';
            priorityExplanation = 'Critical logic mutation';
        }
        else if (mutant.mutatorName.includes('Arithmetic')) {
            priority = 'MEDIUM';
            priorityExplanation = 'Arithmetic operation impact';
        }
        return { ...mutant, priority, priorityExplanation };
    });
}
