import { createHash } from 'crypto';
export function generateTasks(mutants) {
    return mutants.map(m => {
        const fingerprint = createHash('sha256')
            .update(m.filePath + m.id + m.originalCode + m.replacement)
            .digest('hex')
            .substring(0, 16);
        return {
            taskId: `TASK-${fingerprint}`,
            mutationId: m.id,
            sourceFile: m.filePath,
            location: m.location,
            originalCode: m.originalCode,
            replacementCode: m.replacement,
            priority: m.priority,
            priorityReason: m.priorityExplanation,
            status: 'PENDING'
        };
    });
}
