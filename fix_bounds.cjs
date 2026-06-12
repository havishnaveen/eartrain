const fs = require('fs');
const path = require('path');

const file = 'src/components/exercises/MelodicContourExercise.tsx';
let content = fs.readFileSync(file, 'utf8');

const boundsLogic = `    // Calc bounds ensuring it is at least 10 white keys wide (to fill mobile screen)
    let minNoteStr = seq[0].note;
    let minOct = seq[0].octave;
    let maxNoteStr = seq[0].note;
    let maxOct = seq[0].octave;

    const diatonicIndex = (n, o) => o * 7 + DIATONIC_NOTES.indexOf(n);
    let minIdx = diatonicIndex(minNoteStr, minOct);
    let maxIdx = diatonicIndex(maxNoteStr, maxOct);

    for (const n of seq) {
      const idx = diatonicIndex(n.note, n.octave);
      if (idx < minIdx) { minIdx = idx; minNoteStr = n.note; minOct = n.octave; }
      if (idx > maxIdx) { maxIdx = idx; maxNoteStr = n.note; maxOct = n.octave; }
    }

    const range = maxIdx - minIdx + 1;
    const TARGET_WIDTH = 12; // 12 white keys is about 480px, good size.

    if (range < TARGET_WIDTH) {
      const pad = TARGET_WIDTH - range;
      minIdx -= Math.floor(pad / 2);
      maxIdx += Math.ceil(pad / 2);
    }

    const getNoteFromIdx = (idx) => {
      let o = Math.floor(idx / 7);
      let n = idx % 7;
      if (n < 0) { n += 7; o -= 1; }
      return { note: DIATONIC_NOTES[n], octave: o };
    };

    const minBound = getNoteFromIdx(minIdx);
    const maxBound = getNoteFromIdx(maxIdx);

    setPianoBounds({ start: \`\${minBound.note}\${minBound.octave}\`, end: \`\${maxBound.note}\${maxBound.octave}\` });`;

content = content.replace(/\/\/ Calc bounds[\s\S]*?setPianoBounds[^;]+;/, boundsLogic);

fs.writeFileSync(file, content);
console.log("Fixed bounds in MelodicContourExercise.tsx");
