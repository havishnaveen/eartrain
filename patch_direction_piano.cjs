const fs = require('fs');

let content = fs.readFileSync('src/components/exercises/NoteDirectionExercise.tsx', 'utf8');

// We need to add state for piano bounds
content = content.replace(
  'const isAscending = useRef<boolean>(true);',
  `const isAscending = useRef<boolean>(true);
  const [pianoBounds, setPianoBounds] = useState({ start: "C3", end: "B4" });`
);

// In generateQuestion, calculate min and max
const genEnd = /currentSequence\.current = seq;\n\s*setIsRetry\(false\);\n\s*\};/;
const newGenEnd = `currentSequence.current = seq;
    
    // Calculate bounds to ensure all notes fit
    let minOct = 9;
    let maxOct = 0;
    seq.forEach(n => {
      if (n.octave < minOct) minOct = n.octave;
      if (n.octave > maxOct) maxOct = n.octave;
    });
    setPianoBounds({ start: \`C\${Math.max(2, minOct - 1)}\`, end: \`B\${Math.min(6, maxOct + 1)}\` });
    
    setIsRetry(false);
  };`;
content = content.replace(genEnd, newGenEnd);

// Replace PianoKeyboard props
content = content.replace(
  /<PianoKeyboard startNote="C3" endNote="B4" activeNotes=\{currentSequence\.current\.map\(n => n\.note \+ n\.octave\)\} \/>/,
  `<PianoKeyboard startNote={pianoBounds.start} endNote={pianoBounds.end} activeNotes={currentSequence.current.map(n => n.note + n.octave)} />`
);

fs.writeFileSync('src/components/exercises/NoteDirectionExercise.tsx', content);

