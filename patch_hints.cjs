const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

const hintReplacements = {
  'AdvancedScalesExercise.tsx': 'Listen to the interval structure. Whole-tone scales sound dreamy and lack a clear tonic, while chromatic scales move purely in half-steps.',
  'CadencesExercise.tsx': 'Listen to the final chord. Does it feel fully resolved (Authentic), spiritually resolved (Plagal), left hanging (Half), or surprisingly dark (Deceptive)?',
  'ChordInversionsExercise.tsx': 'Focus on the lowest bass note. If it sounds stable, it is likely root position. If it sounds slightly top-heavy or airy, it might be an inversion.',
  'ChordQualityExercise.tsx': 'Focus on the overall emotion. Major is bright, Minor is dark, Augmented feels unresolved and magical, Diminished is tense and clustered.',
  'ExactNoteExercise.tsx': 'Try recalling a reference song you know well (like Let It Be for C) and compare the pitch you hear.',
  'ExtendedIntervalsExercise.tsx': 'Try to condense the interval into a single octave first to identify the base relationship, then add the octave leap.',
  'FourthsFifthsExercise.tsx': '4ths often sound like an open, resolute leap, while 5ths have a distinct hollow, heroic resonance.',
  'IntervalTrainingExercise.tsx': 'Try singing the two notes and filling in the scale between them. How many steps did you take?',
  'MajorMinorExercise.tsx': 'Listen for the third scale degree. If it sounds bright and uplifting, it is major. If it sounds darker or somber, it is minor.',
  'ModeClassificationExercise.tsx': 'Determine if the foundation is Major or Minor first. Then listen for the unique flavor—is there a raised 4th? A flattened 2nd?',
  'NoteDirectionExercise.tsx': 'Follow the movement of the pitch. Does the second note feel "higher" or "tighter" than the first?',
  'NoteDurationExercise.tsx': 'Count the metronome clicks mentally. Does the tone sustain through multiple clicks or stop quickly?',
  'ScaleTypeExercise.tsx': 'Listen to the upper half of the scale. The harmonic minor has an exotic leap before the top note.',
  'SecondsThirdsExercise.tsx': 'Seconds are right next to each other and clash slightly. Thirds skip a note and sound more consonant and pleasant.',
  'SeventhChordsExercise.tsx': 'Break it down: is the underlying triad major or minor? Then, listen to the highest note to identify the 7th flavor.',
  'TimeSignatureExercise.tsx': 'Feel the strong accent. Are you counting in groups of 3 (waltz), 4 (march), or 6 with a swing feel?'
};

files.forEach(file => {
  const filePath = path.join(dir, file);
  let code = fs.readFileSync(filePath, 'utf8');
  
  if (!code.includes('HintDisplay')) {
    code = `import { HintDisplay } from "../ui/HintDisplay";\n` + code;
  }
  
  // Replace the old hint block
  const oldHintRegex = /\{showHint && !isRetry && \(\s*<p className="text-cyan-400[^>]*>\s*Hint:([^<]*)\s*<\/p>\s*\)\}/g;
  
  code = code.replace(oldHintRegex, (match, oldHintText) => {
    const newHint = hintReplacements[file] || 'Listen carefully to the underlying patterns and structure rather than trying to guess immediately.';
    return `{showHint && !isRetry && (\n        <HintDisplay>\n          ${newHint}\n        </HintDisplay>\n      )}`;
  });
  
  fs.writeFileSync(filePath, code);
});

console.log("Patched all hints.");
