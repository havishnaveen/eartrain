const fs = require('fs');
const path = require('path');

function patch(file, renderHintCode) {
  const p = path.join('src', 'components', 'exercises', file);
  if (!fs.existsSync(p)) return;
  let code = fs.readFileSync(p, 'utf8');
  
  // 1. Remove unused VisualHint and MusicStaff imports
  // We will re-add them below if needed
  
  // 2. Clear out any existing isRetry block
  code = code.replace(/\{isRetry[\s\S]*?\{showHint/g, '{showHint');
  
  // 3. Inject the exact new renderHintCode before showHint
  code = code.replace(/\{showHint/, renderHintCode + '\n\n      {showHint');
  
  // 4. Ensure imports
  if (!code.includes('import { VisualHint }')) {
    code = code.replace(/import \{ HintDisplay \}/, 'import { HintDisplay }\nimport { VisualHint }');
  }
  
  // 5. Fix TS errors
  code = code.replace(/currentScale\.current\./g, 'currentScale.current!.');
  code = code.replace(/currentChord\.current\./g, 'currentChord.current!.');
  code = code.replace(/currentCadence\.current\./g, 'currentCadence.current!.');
  code = code.replace(/currentInversion\.current\./g, 'currentInversion.current!.');
  code = code.replace(/currentMode\.current\./g, 'currentMode.current!.');
  code = code.replace(/currentInterval\.current\./g, 'currentInterval.current!.');

  fs.writeFileSync(p, code);
  console.log('Fixed ' + file);
}

// Intervals
const intervalFiles = ['IntervalTrainingExercise.tsx', 'ExtendedIntervalsExercise.tsx', 'SecondsThirdsExercise.tsx', 'FourthsFifthsExercise.tsx'];
for (const file of intervalFiles) {
  patch(file, `{isRetry && currentInterval.current && (
        <VisualHint 
          type="static" 
          notes={[currentInterval.current!.n1, currentInterval.current!.n2]} 
          caption="Visually measure the distance between the two notes." 
        />
      )}`);
}

// Chords
const chordFiles = ['ChordQualityExercise.tsx', 'SeventhChordsExercise.tsx'];
for (const file of chordFiles) {
  patch(file, `{isRetry && currentChord.current && (
        <VisualHint 
          type="static" 
          notes={currentChord.current!.typeObj.pattern.map(s => getNoteAtInterval(currentChord.current!.root, s))} 
          caption="Look at how the thirds are stacked (e.g. major 3rd vs minor 3rd gap)." 
        />
      )}`);
}

// Chord Inversions
patch('ChordInversionsExercise.tsx', `{isRetry && currentInversion.current && (
        <VisualHint 
          type="static" 
          notes={currentInversion.current!.typePattern.map(s => getNoteAtInterval(currentInversion.current!.root, s))} 
          caption="Look at which note is at the bottom (the bass note)." 
        />
      )}`);

// Scales
const scaleFiles = ['ScaleTypeExercise.tsx', 'AdvancedScalesExercise.tsx'];
for (const file of scaleFiles) {
  patch(file, `{isRetry && currentScale.current && (
        <VisualHint 
          type="static" 
          notes={currentScale.current!.scaleObj.pattern.map(s => getNoteAtInterval(currentScale.current!.root, s))} 
          caption="Visually trace the whole and half step sequence." 
        />
      )}`);
}

// Modes
patch('ModeClassificationExercise.tsx', `{isRetry && currentMode.current && (
        <VisualHint 
          type="static" 
          notes={currentMode.current!.modeObj.pattern.map(s => getNoteAtInterval(currentMode.current!.root, s))} 
          caption="Look at the placement of the half steps." 
        />
      )}`);

// Cadences (Wait, Cadences TS error: Property 'chords' does not exist)
// Let's check CadencesExercise.tsx for what cadenceObj is.
