const fs = require('fs');
const path = require('path');
const p = path.join('src', 'components', 'exercises', 'CadencesExercise.tsx');
let code = fs.readFileSync(p, 'utf8');

code = code.replace(
  /notes=\{currentCadence\.current!\.cadenceObj[\s\S]*?\}\s*caption=/g,
  `notes={currentCadence.current!.cadenceObj.pattern.flatMap(chord => chord.map(s => getNoteAtInterval(currentCadence.current!.root, s)))} 
          caption=`
);

fs.writeFileSync(p, code);
console.log('Fixed CadencesExercise.tsx');
