const fs = require('fs');

let code = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

code = code.replace(
  `import { initAudio, stopAllAudio } from "@/lib/audio";`,
  `import { initAudio, stopAllAudio, preloadAllNotes } from "@/lib/audio";`
);

code = code.replace(
  `onClick={() => { initAudio(); setMode("practice"); }}`,
  `onClick={() => { initAudio(); preloadAllNotes(); setMode("practice"); }}`
);

code = code.replace(
  `onClick={() => { initAudio(); setMode("performance"); }}`,
  `onClick={() => { initAudio(); preloadAllNotes(); setMode("performance"); }}`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', code);
console.log("Patched ExerciseContainer with preload");
