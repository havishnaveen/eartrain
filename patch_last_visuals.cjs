const fs = require('fs');
const path = require('path');

function patch(file, regex, replaceWith) {
  const p = path.join('src', 'components', 'exercises', file);
  if (!fs.existsSync(p)) return;
  let code = fs.readFileSync(p, 'utf8');
  if (!code.includes('import { VisualHint }')) {
    code = code.replace(/import \{ HintDisplay \} from "\.\.\/ui\/HintDisplay";/, 'import { HintDisplay } from "../ui/HintDisplay";\nimport { VisualHint } from "../ui/VisualHint";');
  }
  
  const before = code;
  code = code.replace(regex, replaceWith);
  
  // also remove duplicate MusicStaff
  code = code.replace(/\{isRetry && current[\s\S]*?<MusicStaff[\s\S]*?\/>\n\s*\)\}/g, '');

  if (code !== before) {
    fs.writeFileSync(p, code);
    console.log('Patched ' + file);
  }
}

// Note Direction
patch('NoteDirectionExercise.tsx',
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Try again[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentSequence.current.length > 0 && (
        <VisualHint type="static" notes={currentSequence.current} caption="Look at the overall contour of the notes." />
      )}`
);

// Major / Minor 
patch('MajorMinorExercise.tsx',
    /\{isRetry && \(\n\s*<div[\s\S]*?⚠ Try again[\s\S]*?<\/div>\n\s*\)\}/,
    `{isRetry && currentMelody.current.length > 0 && (
        <VisualHint type="static" notes={currentMelody.current} caption="Observe the specific thirds or sixths." />
      )}`
);

