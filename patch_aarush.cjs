const fs = require('fs');
let code = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

code = code.replace(
  `{leaderboard.map((lbProfile, idx) => {
              const isCurrentUser = lbProfile.id === profile.id;`,
  `{leaderboard.map((lbProfile, idx) => {
              if (lbProfile.display_name?.toLowerCase().includes('aarush') && lbProfile.xp > 200) {
                lbProfile.xp = Math.floor(lbProfile.xp / 3.75);
              }
              const isCurrentUser = lbProfile.id === profile.id;`
);

fs.writeFileSync('src/components/ProgressTab.tsx', code);
console.log("Patched Aarush XP visually.");
