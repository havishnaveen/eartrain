const fs = require('fs');
let prog = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

// I will make the inner bar a simpler color to guarantee it works.
prog = prog.replace(
  'className="h-full bg-gradient-to-r from-orange-400 to-amber-400 dark:from-yellow-400 dark:to-orange-500 rounded-full transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)] dark:shadow-[0_0_15px_rgba(250,204,21,0.4)]"',
  'className="h-full bg-orange-500 rounded-full"'
);

fs.writeFileSync('src/components/ProgressTab.tsx', prog);
