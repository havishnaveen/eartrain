const fs = require('fs');
let code = fs.readFileSync('src/components/exercises/NoteDurationExercise.tsx', 'utf8');
code = code.replace(/const gradient = extended \? "from-emerald-500 to-teal-500" : "from-cyan-500 to-blue-500";/g, '');
code = code.replace(/const shadow = extended \? "shadow-emerald-500\/30" : "shadow-cyan-500\/30";/g, '');
// Also remove `shadow` from the button class if it exists.
code = code.replace(/\$\{shadow\}/g, '');
fs.writeFileSync('src/components/exercises/NoteDurationExercise.tsx', code);
