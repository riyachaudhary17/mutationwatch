import fs from 'fs';
const report = JSON.parse(fs.readFileSync('reports/mutation/mutation.json', 'utf8'));

let total = 0;
let killed = 0;
let timeout = 0;
let survived = 0;
let noCoverage = 0;

for (const filePath in report.files) {
    for (const mutant of report.files[filePath].mutants) {
        total++;
        if (mutant.status === 'Killed') killed++;
        else if (mutant.status === 'Timeout') timeout++;
        else if (mutant.status === 'Survived') survived++;
        else if (mutant.status === 'NoCoverage') noCoverage++;
    }
}

const detected = killed + timeout;
const undetected = survived + noCoverage;
const valid = detected + undetected;
const score = valid > 0 ? (detected / valid) * 100 : 0;

console.log(JSON.stringify({
    total,
    detected,
    undetected,
    valid,
    score
}));
