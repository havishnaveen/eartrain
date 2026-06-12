const fs = require('fs');

// NoteDirection
let nd = fs.readFileSync('src/components/exercises/NoteDirectionExercise.tsx', 'utf8');
nd = nd.replace(
  'setPianoBounds({ start: `C${Math.max(2, minOct - 1)}`, end: `B${Math.min(6, maxOct + 1)}` });',
  'setPianoBounds({ start: `C${minOct}`, end: `B${maxOct}` });'
);
fs.writeFileSync('src/components/exercises/NoteDirectionExercise.tsx', nd);

// SecondsThirds
let st = fs.readFileSync('src/components/exercises/SecondsThirdsExercise.tsx', 'utf8');
st = st.replace(
  'setPianoBounds({ start: `C${Math.max(2, minOct - 1)}`, end: `B${Math.min(6, maxOct + 1)}` });',
  'setPianoBounds({ start: `C${minOct}`, end: `B${maxOct}` });'
);
fs.writeFileSync('src/components/exercises/SecondsThirdsExercise.tsx', st);

// PianoKeyboard container centering
let pk = fs.readFileSync('src/components/lessons/PianoKeyboard.tsx', 'utf8');
pk = pk.replace(
  'className="flex relative shadow-xl rounded-b-lg border-t-8 border-orange-950 dark:border-stone-900 bg-black w-max"',
  'className="flex relative shadow-xl rounded-b-lg border-t-8 border-orange-950 dark:border-stone-900 bg-black w-max mx-auto"'
);
fs.writeFileSync('src/components/lessons/PianoKeyboard.tsx', pk);
