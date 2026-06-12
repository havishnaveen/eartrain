const fs = require('fs');
const path = require('path');

function patch(file, regex, replaceWith) {
  const p = path.join('src', 'components', 'exercises', file);
  if (!fs.existsSync(p)) return;
  let code = fs.readFileSync(p, 'utf8');
  if (!code.includes('import { VisualHint }')) {
    code = code.replace(/import \{ HintDisplay \} from "\.\.\/ui\/HintDisplay";/, 'import { HintDisplay } from "../ui/HintDisplay";\nimport { VisualHint } from "../ui/VisualHint";');
  }
  if (!code.includes('import { getNoteAtInterval }')) {
    // some might not need it, or we import it
  }
  
  const before = code;
  code = code.replace(regex, replaceWith);
  
  // also remove any duplicate MusicStaff
  if (code.includes('<MusicStaff notes={[')) {
    // If it's interval training, it might have MusicStaff already rendered on retry.
    // Let's remove the old one.
    code = code.replace(/\{isRetry && currentInterval\.current && \([\s\S]*?<MusicStaff[\s\S]*?\/>\n\s*\)\}/g, '');
  }

  if (code !== before) {
    fs.writeFileSync(p, code);
    console.log('Patched ' + file);
  }
}

// 1. Intervals
const intervalFiles = ['IntervalTrainingExercise.tsx', 'ExtendedIntervalsExercise.tsx', 'SecondsThirdsExercise.tsx', 'FourthsFifthsExercise.tsx'];
for (const file of intervalFiles) {
  patch(file,
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentInterval.current && (
        <VisualHint 
          type="static" 
          notes={[currentInterval.current.n1, currentInterval.current.n2]} 
          caption="Visually measure the distance between the two notes." 
        />
      )}`
  );
}

// 2. Chords
const chordFiles = ['ChordQualityExercise.tsx', 'SeventhChordsExercise.tsx'];
for (const file of chordFiles) {
  patch(file,
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentChord.current && (
        <VisualHint 
          type="static" 
          notes={currentChord.current.typeObj.pattern.map(s => getNoteAtInterval(currentChord.current.root, s))} 
          caption="Look at how the thirds are stacked (e.g. major 3rd vs minor 3rd gap)." 
        />
      )}`
  );
}

// Chord Inversions
patch('ChordInversionsExercise.tsx',
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentInversion.current && (
        <VisualHint 
          type="static" 
          notes={currentInversion.current.typePattern.map(s => getNoteAtInterval(currentInversion.current.root, s))} 
          caption="Look at which note is at the bottom (the bass note)." 
        />
      )}`
);

// 3. Scales & Modes
const scaleFiles = ['ScaleTypeExercise.tsx', 'AdvancedScalesExercise.tsx'];
for (const file of scaleFiles) {
  patch(file,
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentScale.current && (
        <VisualHint 
          type="static" 
          notes={currentScale.current.scaleObj.pattern.map(s => getNoteAtInterval(currentScale.current.root, s))} 
          caption="Visually trace the whole and half step sequence." 
        />
      )}`
  );
}

patch('ModeClassificationExercise.tsx',
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentMode.current && (
        <VisualHint 
          type="static" 
          notes={currentMode.current.modeObj.pattern.map(s => getNoteAtInterval(currentMode.current.root, s))} 
          caption="Look at the placement of the half steps." 
        />
      )}`
);

// 4. Cadences
patch('CadencesExercise.tsx',
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentCadence.current && (
        <VisualHint 
          type="static" 
          notes={currentCadence.current.cadenceObj.chords.flatMap(ch => ch.pattern.map(s => getNoteAtInterval(getNoteAtInterval(currentCadence.current.root, ch.rootOffset), s)))} 
          caption="Look at how the chords resolve." 
        />
      )}`
);

// Note Direction
patch('NoteDirectionExercise.tsx',
    /\{isRetry && currentSequence\.current\.length > 0 && \([\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentSequence.current.length > 0 && (
        <VisualHint type="static" notes={currentSequence.current} caption="Look at the overall contour of the notes." />
      )}`
);

// Major / Minor 
patch('MajorMinorExercise.tsx',
    /\{isRetry && currentMelody\.current\.length > 0 && \([\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentMelody.current.length > 0 && (
        <VisualHint type="static" notes={currentMelody.current} caption="Observe the specific thirds or sixths." />
      )}`
);

