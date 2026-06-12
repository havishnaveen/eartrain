const fs = require('fs');

// 1. SettingsMenu.tsx (Hide password)
let sm = fs.readFileSync('src/components/SettingsMenu.tsx', 'utf8');
sm = sm.replace(/<div className="flex items-center gap-2 text-xs font-mono bg-background border border-border rounded-lg p-2 shadow-inner">\s*<Shield className="w-3\.5 h-3\.5 text-orange-500" \/>\s*<span className="truncate text-muted-foreground">Password: \*\*\*\*\*\*\*\*\*\*<\/span>\s*<\/div>/g, '');
fs.writeFileSync('src/components/SettingsMenu.tsx', sm);

// 2. AccountSettingsModal.tsx
let asm = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');
asm = asm.replace(/Back \/ Cancel/g, 'Back');
asm = asm.replace(/<label className="absolute[^>]*>/, '<label htmlFor="profilePicUpload" className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">');
asm = asm.replace(/<input type="file" accept="image\/\*" className="hidden" onChange=\{handleImage\} \/>/, '<input id="profilePicUpload" type="file" accept="image/*" className="hidden" onChange={handleImage} />');
fs.writeFileSync('src/components/AccountSettingsModal.tsx', asm);

// 3. ExerciseList.tsx
let el = fs.readFileSync('src/components/ExerciseList.tsx', 'utf8');
el = el.replace(/0 \$\{selectedExercise\.title\} exercises done/g, 'Start practicing to see your progress');
fs.writeFileSync('src/components/ExerciseList.tsx', el);

// 4. Header.tsx (Tooltip for Gems & XP)
let header = fs.readFileSync('src/components/Header.tsx', 'utf8');
// Wrap Gems in group
header = header.replace(/<div className="flex items-center gap-1\.5 bg-black\/5 dark:bg-white\/5 px-3 py-1\.5 rounded-full border border-border">/g, 
  '<div className="relative group flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded-full border border-border cursor-help">\n' +
  '<div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 p-2 bg-black dark:bg-white text-white dark:text-black text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 text-center shadow-xl">Earn XP by practicing to rank up! Earn Gems to unlock rewards!</div>'
);
fs.writeFileSync('src/components/Header.tsx', header);

console.log("Group 1 patched successfully!");
