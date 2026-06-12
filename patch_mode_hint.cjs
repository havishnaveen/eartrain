const fs = require('fs');

let code = fs.readFileSync('src/components/exercises/ModeClassificationExercise.tsx', 'utf8');

const replacement = `{showHint && !isRetry && (
        <HintDisplay>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-left w-full mt-1">
            <div className="space-y-2">
              <p className="font-bold border-b border-white/10 pb-1 mb-2 text-orange-950 dark:text-white">Major Modes</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Ionian:</strong> Happy Major</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Lydian:</strong> Dreamy (#4)</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Mixolydian:</strong> Bluesy (b7)</p>
            </div>
            <div className="space-y-2">
              <p className="font-bold border-b border-white/10 pb-1 mb-2 text-orange-950 dark:text-white">Minor Modes</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Aeolian:</strong> Sad Minor</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Dorian:</strong> Jazzy (nat 6)</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Phrygian:</strong> Dark (b2)</p>
              <p><strong className="text-orange-600 dark:text-orange-400">Locrian:</strong> Unstable (b5)</p>
            </div>
          </div>
        </HintDisplay>
      )}`;

// We need to match either the old format or the one we just patched
code = code.replace(/\{showHint && !isRetry && \([\s\S]*?<\/HintDisplay>\s*\)\}/, replacement);
// Or if it didn't use HintDisplay before (because regex failed):
code = code.replace(/\{showHint && !isRetry && \([\s\S]*?<\/p>\s*\)\}/, replacement);

fs.writeFileSync('src/components/exercises/ModeClassificationExercise.tsx', code);
console.log("Patched ModeClassificationExercise.tsx hint.");
