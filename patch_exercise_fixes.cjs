const fs = require('fs');

let code = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

code = code.replace(
  `import { initAudio, stopAllAudio } from "@/lib/audio";`,
  `import { initAudio, stopAllAudio, preloadAllNotes } from "@/lib/audio";`
);

code = code.replace(
  `const xpGain = mode === "performance" ? 15 : 0;`,
  `// const xpGain = mode === "performance" ? 15 : 0;`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', code);
console.log("Patched ExerciseContainer build errors");
