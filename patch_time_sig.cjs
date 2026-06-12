const fs = require('fs');
const path = require('path');

const p = path.join('src', 'components', 'exercises', 'TimeSignatureExercise.tsx');
let code = fs.readFileSync(p, 'utf8');

if (!code.includes('BeatGrid')) {
  code = code.replace(/import \{ HintDisplay \} from "\.\.\/ui\/HintDisplay";/, 'import { HintDisplay } from "../ui/HintDisplay";\nimport { BeatGrid } from "../ui/BeatGrid";');
  
  code = code.replace(
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Incorrect[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentSig.current && (
        <BeatGrid beats={currentSig.current.beats} timeSig={currentSig.current.name} onPlay={playSequence} isPlaying={isPlaying} />
      )}`
  );

  fs.writeFileSync(p, code);
  console.log('Patched TimeSignatureExercise.tsx');
}
