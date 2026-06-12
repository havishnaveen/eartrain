const fs = require('fs');
const path = require('path');

const fullPath = path.join('src', 'components', 'exercises', 'ExactNoteExercise.tsx');
let code = fs.readFileSync(fullPath, 'utf8');

if (!code.includes('VisualHint')) {
  code = code.replace(
    /import \{ HintDisplay \} from "\.\.\/ui\/HintDisplay";/g,
    `import { HintDisplay } from "../ui/HintDisplay";\nimport { VisualHint } from "../ui/VisualHint";`
  );
  
  code = code.replace(
    /\{isRetry && currentNote\.current && \([\s\S]*?<\/div>\n\s*\)\}/g,
    `{isRetry && currentNote.current && (
        <VisualHint type="scale-walkup" notes={[currentNote.current]} caption="Anchor to Middle C and walk to the target note" />
      )}`
  );
  
  fs.writeFileSync(fullPath, code);
  console.log('Patched ExactNoteExercise.tsx');
}
