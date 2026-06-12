const fs = require('fs');
let code = fs.readFileSync('src/components/exercises/NoteDurationExercise.tsx', 'utf8');
code = code.replace(/const gradient = gradients\[colorIdx\];[\s\n]*/g, '');
code = code.replace(/const gradients = \["from-emerald-500 to-teal-500", "from-cyan-500 to-blue-500", "from-orange-500 to-amber-500", "from-purple-500 to-pink-500"\];[\s\n]*/g, '');
fs.writeFileSync('src/components/exercises/NoteDurationExercise.tsx', code);
