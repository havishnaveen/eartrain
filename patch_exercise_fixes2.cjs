const fs = require('fs');

let code = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

code = code.replace(
  `const xpGainFixed = mode === "performance" ? 4 : 0;`,
  `// const xpGainFixed = mode === "performance" ? 4 : 0;`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', code);
