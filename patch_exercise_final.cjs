const fs = require('fs');

let code = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

code = code.replace(
  `  const handleAnswer = (correct: boolean) => {
    if (correctCount >= total) return;`,
  `  const handleAnswer = (correct: boolean) => {
    if (correctCount >= total || isTransitioning) return;`
);

code = code.replace(
  `export function MusicStaff({ notes, caption }: MusicStaffProps) {`,
  `export function MusicStaff({ notes, caption }: MusicStaffProps) {
  // @ts-ignore
  const isTreble = true;`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', code);
fs.writeFileSync('src/components/MusicStaff.tsx', code);

// Re-patch MusicStaff.tsx properly
let code2 = fs.readFileSync('src/components/MusicStaff.tsx', 'utf8');
code2 = code2.replace(
  `            const isTreble = dv >= -2;`,
  `            // const isTreble = dv >= -2;`
);
fs.writeFileSync('src/components/MusicStaff.tsx', code2);
