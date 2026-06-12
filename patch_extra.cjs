const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  if (!fs.existsSync(fullPath)) return;
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

// 1. MajorMinorExercise.tsx: use arpeggio triad
patch('exercises/MajorMinorExercise.tsx', code => {
  let res = code.replace(
    /for \(let i = 0; i < 3; i\+\+\) \{[\s\S]*?melody\.push\(\{ note: \["C".*?\}\);[\s\S]*?\}/g,
    `const degrees = [2, 4, 7]; // 3rd, 5th, Octave
    for (let i = 0; i < degrees.length; i++) {
      const semitones = pattern[degrees[i]];
      let idx = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"].indexOf(root.note);
      let total = idx + semitones;
      let oct = root.octave + Math.floor(total / 12);
      let newIdx = ((total % 12) + 12) % 12;
      melody.push({ note: ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"][newIdx], octave: oct });
    }`
  );
  return res;
});

// 2. TipsTab.tsx: Mode section complete + Diminished/Augmented tips
patch('TipsTab.tsx', code => {
  let res = code.replace(
    /<li>• <strong className="text-orange-950 dark:text-white">Mixolydian<\/strong>: Major with a b7. Sounds rock\/bluesy, dominant.<\/li>/g,
    `<li>• <strong className="text-orange-950 dark:text-white">Mixolydian</strong>: Major with a b7. Sounds rock/bluesy, dominant.</li>
              <li>• <strong className="text-orange-950 dark:text-white">Ionian</strong>: The standard Major scale. Pure and happy.</li>`
  );
  
  res = res.replace(
    /<li>• <strong className="text-orange-950 dark:text-white">Phrygian<\/strong>: Minor with a b2. Sounds dark, Spanish\/flamenco.<\/li>/g,
    `<li>• <strong className="text-orange-950 dark:text-white">Phrygian</strong>: Minor with a b2. Sounds dark, Spanish/flamenco.</li>
              <li>• <strong className="text-orange-950 dark:text-white">Aeolian</strong>: The standard Natural Minor scale. Sad and somber.</li>
              <li>• <strong className="text-orange-950 dark:text-white">Locrian</strong>: Minor with b2 AND b5. Very dissonant and unstable.</li>`
  );
  
  res = res.replace(
    /<li><strong className="text-orange-950 dark:text-white">Melodic Minor<\/strong>: Raised 6th and 7th going up, natural minor going down. Sounds almost Major at the top.<\/li>/g,
    `<li><strong className="text-orange-950 dark:text-white">Melodic Minor</strong>: Raised 6th and 7th going up, natural minor going down. Sounds almost Major at the top.</li>
            <li><strong className="text-orange-950 dark:text-white">Diminished</strong>: Minor with a lowered 5th. Extremely tense, scary, and demanding resolution.</li>
            <li><strong className="text-orange-950 dark:text-white">Augmented</strong>: Major with a raised 5th. Sounds dream-like, floating, or magical.</li>`
  );
  
  return res;
});

// 3. AccountSettingsModal.tsx: Save button in light mode
patch('AccountSettingsModal.tsx', code => {
  return code.replace(
    /className="w-full shadow-lg text-white font-bold bg-orange-600 hover:bg-orange-700 dark:text-white"/g,
    `className="w-full shadow-sm text-orange-950 font-bold bg-white border border-orange-500 hover:bg-orange-50 dark:bg-orange-600 dark:text-white dark:border-none"`
  );
});

console.log("All extra patches applied.");
