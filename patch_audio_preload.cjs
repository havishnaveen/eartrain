const fs = require('fs');

let code = fs.readFileSync('src/lib/audio.ts', 'utf8');

code = code.replace(
  `export const playNote = async (noteStr: string, durationStr = "8n", delayMs = 0) => {`,
  `export const preloadAllNotes = async () => {
  const octaves = [3, 4, 5];
  const promises = [];
  for (const octave of octaves) {
    for (const note of NOTE_NAMES) {
      promises.push(loadAudioBuffer(\`\${note}\${octave}\`));
    }
  }
  await Promise.all(promises);
};

export const playNote = async (noteStr: string, durationStr = "8n", delayMs = 0) => {`
);

fs.writeFileSync('src/lib/audio.ts', code);
console.log("Patched audio.ts for preloadAllNotes");
