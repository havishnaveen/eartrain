const fs = require('fs');

let content = fs.readFileSync('src/components/exercises/SecondsThirdsExercise.tsx', 'utf8');

// We need to add state for piano bounds
content = content.replace(
  'const currentInterval = useRef<any>(null);',
  `const currentInterval = useRef<any>(null);
  const [pianoBounds, setPianoBounds] = useState({ start: "C3", end: "B4" });`
);

// In generateQuestion, calculate min and max
const genEnd = /currentInterval\.current = \{[\s\S]*?setIsRetry\(false\);\n\s*\};/;
const newGenEnd = `currentInterval.current = { type: interval, n1, n2, isAscending: direction };
    
    const minOct = Math.min(n1.octave, n2.octave);
    const maxOct = Math.max(n1.octave, n2.octave);
    setPianoBounds({ start: \`C\${Math.max(2, minOct - 1)}\`, end: \`B\${Math.min(6, maxOct + 1)}\` });
    
    setIsRetry(false);
  };`;
content = content.replace(genEnd, newGenEnd);

// Replace PianoKeyboard props
content = content.replace(
  /<PianoKeyboard startNote="C3" endNote="B4" activeNotes=\{\[currentInterval\.current\.n1\.note \+ currentInterval\.current\.n1\.octave, currentInterval\.current\.n2\.note \+ currentInterval\.current\.n2\.octave\]\} \/>/,
  `<PianoKeyboard startNote={pianoBounds.start} endNote={pianoBounds.end} activeNotes={[currentInterval.current.n1.note + currentInterval.current.n1.octave, currentInterval.current.n2.note + currentInterval.current.n2.octave]} />`
);

fs.writeFileSync('src/components/exercises/SecondsThirdsExercise.tsx', content);

