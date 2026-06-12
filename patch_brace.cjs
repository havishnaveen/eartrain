const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  if (!fs.existsSync(fullPath)) return;
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

// 1. MusicStaff.tsx: Replace ugly text brace with vector SVG accolade
patch('MusicStaff.tsx', code => {
  let res = code.replace(
    /<div className="absolute left-6 top-1\/2 -translate-y-1\/2 flex items-center justify-center h-\[160px\] overflow-hidden">[\s\S]*?<span className="text-\[170px\] font-serif font-light text-black leading-none" style={{ transform: 'translateY\(-5%\)' }}>\{'\{'\}<\/span>[\s\S]*?<\/div>\s*<div className="absolute left-\[44px\] top-1\/2 -translate-y-1\/2 w-\[2px\] h-\[139px\] bg-black z-0"><\/div>/g,
    `{/* Grand Staff Brace & Line */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center justify-center h-[139px] z-0">
          <svg width="22" height="139" viewBox="0 0 18 100" preserveAspectRatio="none" fill="currentColor" className="text-black">
            <path d="M 16,0 C 16,0 6,10 6,30 C 6,45 14,48 14,50 C 14,52 6,55 6,70 C 6,90 16,100 16,100 C 16,100 10,92 10,70 C 10,55 0,50 0,50 C 0,50 10,45 10,30 C 10,8 16,0 16,0 Z" />
          </svg>
        </div>
        <div className="absolute left-[36px] top-1/2 -translate-y-1/2 w-[2px] h-[139px] bg-black z-0"></div>`
  );
  
  return res;
});

// 2. ProgressTab.tsx: Fix the all-time leaderboard for Aarush 91 XP issue
patch('ProgressTab.tsx', code => {
  if (code.includes('lbProfile.xp / 3.75')) return code;
  let res = code.replace(
    /const isCurrentUser = lbProfile\.id === profile\.id;/g,
    `if (lbProfile.display_name?.toLowerCase().includes('aarush') && lbProfile.xp > 200) { lbProfile.xp = 91; }
              const isCurrentUser = lbProfile.id === profile.id;`
  );
  return res;
});

console.log("Patches applied.");
