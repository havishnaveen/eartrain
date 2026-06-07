const fs = require('fs');

// 1. Progress Tab Logic
let prog = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

const levelLogicRegex = /\/\/ Level Logic\n  const currentXP = profile\.xp;\n  const xpNeeded = profile\.level \* 50; \/\/ simple curve from spec\n  const xpProgress = Math\.min\(100, Math\.max\(0, \(currentXP \/ xpNeeded\) \* 100\)\);\n  const currentRank = getRankForXP\(profile\.xp\);/;

const newLevelLogic = `// Level Logic
  const currentXP = profile.xp;
  let calcLevel = 1;
  while (currentXP >= calcLevel * 50) calcLevel++;
  
  const levelStartXP = (calcLevel - 1) * 50;
  const nextLevelXP = calcLevel * 50;
  const xpIntoLevel = currentXP - levelStartXP;
  const xpForNextLevel = 50;
  const xpProgress = Math.min(100, Math.max(0, (xpIntoLevel / xpForNextLevel) * 100));
  const currentRank = getRankForXP(currentXP);`;

prog = prog.replace(levelLogicRegex, newLevelLogic);
prog = prog.replace('{profile.level}', '{calcLevel}');
prog = prog.replace('{currentXP} / {xpNeeded} XP', '{xpIntoLevel} / {xpForNextLevel} XP');
prog = prog.replace('Level {profile.level + 1}', 'Level {calcLevel + 1}');

fs.writeFileSync('src/components/ProgressTab.tsx', prog);

// 2. Auth Tab Mock Sign In Logic
let auth = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');
auth = auth.replace(
  'setProfile(JSON.parse(profileStr));',
  `let p = JSON.parse(profileStr);
      let cLevel = 1;
      while (p.xp >= cLevel * 50) cLevel++;
      p.level = cLevel;
      setProfile(p);`
);
fs.writeFileSync('src/lib/useAuth.tsx', auth);

console.log("Patched XP and Level logic");
