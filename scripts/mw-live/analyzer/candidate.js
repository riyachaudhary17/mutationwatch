
export const modules = {
    'src/sample/shipping.ts': 'calculateShipping',
    'src/sample/discount.ts': 'calculateDiscount',
    'src/sample/order.ts': 'processOrder',
};

export function sample(task) {
    const file = task.sourceFile?.replaceAll('\\', '/').replace(/^\.\//, '');

    if (!file ||
        !Object.hasOwn(modules, file) ||
        !task.taskId ||
        !task.mutationId?.toString() ||
        typeof task.originalCode !== 'string' ||
        typeof task.replacementCode !== 'string') {
        throw new Error('Invalid mutation task. Expected taskId, mutationId, sourceFile and original/replacement code.');
    }

    let fn = modules[file];

    if (file === 'src/sample/discount.ts') {
        const line = task.location?.start?.line;
        if (typeof line === 'number' && line >= 1 && line <= 6) {
            fn = 'isDiscountEligible';
        }
    }

    return { file, fn };
}

function record(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
}

function exact(value, keys) {
    return Object.keys(value).length === keys.length &&
        keys.every((k) => Object.hasOwn(value, k));
}

function number(value) {
    return typeof value === 'number' && Number.isFinite(value);
}

function numericLiteral(value) {
    if (number(value)) return String(value);
    if (value === 'NaN' || value === 'Infinity' || value === '-Infinity') return value;
    throw new Error('Expected a number or a supported non-finite token');
}

function parseCandidateJSON(answer) {
    let jsonText = answer.trim();

    if (jsonText.startsWith('```')) {
        const firstLineEnd = jsonText.indexOf('\n');

        if (firstLineEnd === -1 || !jsonText.endsWith('```')) {
            throw new Error('Invalid fenced JSON response');
        }

        const language = jsonText.slice(3, firstLineEnd).trim().toLowerCase();

        if (language && language !== 'json') {
            throw new Error('Expected JSON code fence');
        }

        jsonText = jsonText.slice(firstLineEnd + 1, -3).trim();
    }

    return JSON.parse(jsonText);
}

export function renderCandidate(task, answer) {
    const { fn, file } = sample(task);

    if (typeof answer !== 'string' || answer.length > 16000) {
        throw new Error('Invalid candidate response size');
    }

    const data = parseCandidateJSON(answer);

    if (!record(data) ||
        !exact(data, ['cases']) ||
        !Array.isArray(data.cases) ||
        data.cases.length < 1 ||
        data.cases.length > 4) {
        throw new Error('Expected JSON with one to four cases');
    }

    const lines = [
        "import { test, expect } from 'vitest';",
        `import { ${fn} } from '../../${file.slice(0, -3)}';`,
    ];

    data.cases.forEach((c, index) => {
        const oneArgument = fn === 'calculateDiscount' || fn === 'isDiscountEligible';

        if (!record(c) ||
            !(exact(c, ['args', 'expected']) || exact(c, ['args', 'throws'])) ||
            !Array.isArray(c.args) ||
            c.args.length !== (oneArgument ? 1 : 2)) {
            throw new Error('Invalid case: provide args and exactly one of expected or throws');
        }

        const [first, type] = c.args;
        let args;

        if (fn === 'processOrder') {
            if (!record(first) || !exact(first, ['quantity', 'unitPrice'])) {
                throw new Error('Invalid order');
            }
            args = `{ quantity: ${numericLiteral(first.quantity)}, unitPrice: ${numericLiteral(first.unitPrice)} }`;
        } else {
            args = numericLiteral(first);
        }

        if (!oneArgument) {
            if (typeof type !== 'string' || !/^[a-zA-Z0-9 _-]{0,40}$/.test(type)) {
                throw new Error('Invalid function argument');
            }
            args += `, ${JSON.stringify(type)} as Parameters<typeof ${fn}>[1]`;
        }

        const call = `${fn}(${args})`;
        let assertion;

        if ('throws' in c) {
            if (typeof c.throws !== 'string' || !/^[a-zA-Z0-9 ._-]{1,100}$/.test(c.throws)) {
                throw new Error('Invalid expected error');
            }
            assertion = `expect(() => ${call}).toThrow(${JSON.stringify(c.throws)})`;
        } else if (fn === 'processOrder') {
            if (!record(c.expected) ||
                !exact(c.expected, ['subtotal', 'discount', 'shipping', 'total']) ||
                !Object.values(c.expected).every(number)) {
                throw new Error('Expected all four numeric order fields');
            }
            assertion = `expect(${call}).toEqual(${JSON.stringify(c.expected)})`;
        } else if (fn === 'isDiscountEligible') {
            if (typeof c.expected !== 'boolean') {
                throw new Error('Expected a boolean result for isDiscountEligible');
            }
            assertion = `expect(${call}).toBe(${c.expected})`;
        } else {
            if (!number(c.expected) && (fn === 'calculateShipping' || fn === 'calculateDiscount')) {
                const error = !number(first) || first < 0
                    ? 'Invalid amount'
                    : fn === 'calculateShipping' && type !== 'standard' && type !== 'express'
                        ? 'Unsupported shipping type'
                        : undefined;

                if (error) {
                    lines.push(`test('MutationWatch case ${index + 1}', () => { expect(() => ${call}).toThrow(${JSON.stringify(error)}); });`);
                    return;
                }
            }

            if (typeof c.expected === 'string' &&
                /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(c.expected)) {
                c.expected = Number(c.expected);
            }

            if (!number(c.expected)) {
                throw new Error('Invalid numeric expectation in case ' + (index + 1));
            }

            assertion = `expect(${call}).toBe(${c.expected})`;
        }

        lines.push(`test('MutationWatch case ${index + 1}', () => { ${assertion}; });`);
    });

    return lines.join('\n') + '\n';
}
