const fs = require('fs');

// NoteDirectionExercise
let nd = fs.readFileSync('src/components/exercises/NoteDirectionExercise.tsx', 'utf8');
nd = nd.replace('const [pianoBounds, setPianoBounds] = useState({ start: "C3", end: "B4" });', 
  'const [pianoBounds, setPianoBounds] = useState({ start: "C3", end: "B4" });\n  const [activeNotes, setActiveNotes] = useState<string[]>([]);');

nd = nd.replace(
  /for \(let i = 0; i < currentSequence\.current\.length; i\+\+\) \{\n\s*const n = currentSequence\.current\[i\];\n\s*playNote\(n\.note, n\.octave, 0\.5, 1\);\n\s*const _ok = await waitAudio\(600\); if \(!_ok\) return;\n\s*\}/,
  `for (let i = 0; i < currentSequence.current.length; i++) {
      const n = currentSequence.current[i];
      setActiveNotes([n.note + n.octave]);
      playNote(n.note, n.octave, 0.5, 1);
      const _ok = await waitAudio(600); 
      if (!_ok) {
         setActiveNotes([]);
         return;
      }
    }
    setActiveNotes(currentSequence.current.map(n => n.note + n.octave));`
);

// Initially when generated, we also want to reset active notes
nd = nd.replace('setIsRetry(false);', 'setIsRetry(false);\n    setActiveNotes(seq.map(n => n.note + n.octave));');

nd = nd.replace('activeNotes={currentSequence.current.map(n => n.note + n.octave)}', 'activeNotes={activeNotes}');
fs.writeFileSync('src/components/exercises/NoteDirectionExercise.tsx', nd);

// SecondsThirdsExercise
let st = fs.readFileSync('src/components/exercises/SecondsThirdsExercise.tsx', 'utf8');
st = st.replace('const [pianoBounds, setPianoBounds] = useState({ start: "C3", end: "B4" });', 
  'const [pianoBounds, setPianoBounds] = useState({ start: "C3", end: "B4" });\n  const [activeNotes, setActiveNotes] = useState<string[]>([]);');

st = st.replace(
  /await playInterval\(n1, n2, false\); \/\/ melodic \(broken\)\n\s*const ok = await waitAudio\(750\); \/\/ WAIT for second note to finish\n\s*if \(!ok\) return;/,
  `setActiveNotes([n1.note + n1.octave]);
    playNote(n1.note, n1.octave, 0.5, 1);
    const ok1 = await waitAudio(500);
    if (!ok1) { setActiveNotes([]); return; }
    
    setActiveNotes([n2.note + n2.octave]);
    playNote(n2.note, n2.octave, 0.5, 1);
    const ok2 = await waitAudio(500);
    if (!ok2) { setActiveNotes([]); return; }
    
    setActiveNotes([n1.note + n1.octave, n2.note + n2.octave]);`
);

st = st.replace('setIsRetry(false);', 'setIsRetry(false);\n    setActiveNotes([n1.note + n1.octave, n2.note + n2.octave]);');
st = st.replace('activeNotes={[currentInterval.current.n1.note + currentInterval.current.n1.octave, currentInterval.current.n2.note + currentInterval.current.n2.octave]}', 'activeNotes={activeNotes}');
fs.writeFileSync('src/components/exercises/SecondsThirdsExercise.tsx', st);

