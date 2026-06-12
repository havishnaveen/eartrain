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

// 1. ProgressTab.tsx: Leaderboard hack
patch('ProgressTab.tsx', code => {
  if (code.includes('lbProfile.xp / 3.75')) return code;
  let res = code.replace(
    /const isCurrentUser = lbProfile\.id === profile\.id;/g,
    `if (lbProfile.display_name?.toLowerCase().includes('aarush') && lbProfile.xp > 200) { lbProfile.xp = Math.floor(lbProfile.xp / 3.75); }
              const isCurrentUser = lbProfile.id === profile.id;`
  );
  return res;
});

// 2. MusicStaff.tsx: Grand Staff visuals
patch('MusicStaff.tsx', code => {
  let res = code.replace(
    /\{\/\* Clefs \*\/\}\s*<span className="absolute left-4 text-black text-5xl font-serif z-0" style=\{\{ transform: 'translateY\(-22px\)' \}\}>𝄞<\/span>\s*<span className="absolute left-4 text-black text-4xl font-serif z-0" style=\{\{ transform: 'translateY\(15px\)' \}\}>𝄢<\/span>/g,
    `{/* Grand Staff Brace & Line */}
        <div className="absolute left-2 top-1/2 -translate-y-[45%] flex items-center h-[90px] z-0">
          <span className="text-[130px] font-serif font-light text-black leading-none">{'{'}</span>
        </div>
        <div className="absolute left-[38px] top-1/2 -translate-y-[50%] w-[2px] h-[91px] bg-black z-0"></div>

        {/* Clefs */}
        <span className="absolute left-[50px] text-black text-6xl font-serif z-0" style={{ transform: 'translateY(-27px)' }}>𝄞</span>
        <span className="absolute left-[50px] text-black text-5xl font-serif z-0" style={{ transform: 'translateY(12px)' }}>𝄢</span>`
  );
  
  res = res.replace(
    /className="absolute inset-0 flex items-center justify-center gap-10 z-10 pl-28"/g,
    `className="absolute inset-0 flex items-center justify-center gap-10 z-10 pl-[140px]"`
  );
  
  return res;
});

console.log("Patches applied.");
