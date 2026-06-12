const fs = require('fs');

function patch(file, targetRegex, replacement) {
  let code = fs.readFileSync(file, 'utf8');
  if (!code.includes('HintDisplay')) {
    code = `import { HintDisplay } from "../ui/HintDisplay";\n` + code;
  }
  code = code.replace(targetRegex, replacement);
  fs.writeFileSync(file, code);
}

patch(
  'src/components/exercises/ExtendedIntervalsExercise.tsx',
  /\{showHint && !isRetry && \([\s\S]*?<\/div>\s*\)\}/,
  `{showHint && !isRetry && (
        <HintDisplay>
          Try condensing the interval into a single octave first to identify the base relationship, then add the octave leap.
        </HintDisplay>
      )}`
);

patch(
  'src/components/exercises/IntervalTrainingExercise.tsx',
  /\{showHint && !isRetry && \([\s\S]*?<\/div>\s*\)\}/,
  `{showHint && !isRetry && (
        <HintDisplay>
          Try singing the two notes and filling in the scale between them. How many steps did you take?
        </HintDisplay>
      )}`
);

patch(
  'src/components/exercises/MajorMinorExercise.tsx',
  /\{showHint && !isRetry && \([\s\S]*?<\/p>\s*\)\}/,
  `{showHint && !isRetry && (
        <HintDisplay>
          Listen for the third scale degree. If it sounds bright and uplifting, it is major. If it sounds darker or somber, it is minor.
        </HintDisplay>
      )}`
);

console.log("Patched missed hints.");
