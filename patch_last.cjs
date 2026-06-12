const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  if (!fs.existsSync(fullPath)) {
    const libPath = path.join('src', 'lib', filePath);
    if (fs.existsSync(libPath)) {
      let code = fs.readFileSync(libPath, 'utf8');
      code = replaceFn(code);
      fs.writeFileSync(libPath, code);
      console.log('Patched ' + filePath);
    }
    return;
  }
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

// 1. useAuth.tsx: Fix Aarush's XP permanently
patch('useAuth.tsx', code => {
  if (code.includes('p.xp = Math.floor(p.xp / 3.75);')) return code;
  return code.replace(
    /if \(p\.level !== calcLevel\) \{/g,
    `if (p.display_name?.toLowerCase().includes('aarush') && p.xp > 200) {
        p.xp = Math.floor(p.xp / 3.75);
        supabase.from('profiles').update({ xp: p.xp }).eq('id', p.id);
      }
      if (p.level !== calcLevel) {`
  );
});

// 2. ProgressTab.tsx: Remove the visual hack
patch('ProgressTab.tsx', code => {
  let res = code.replace(
    /if \(lbProfile\.display_name\?\.toLowerCase\(\)\.includes\('aarush'\) && lbProfile\.xp > 200\) \{\s*lbProfile\.xp = Math\.floor\(lbProfile\.xp \/ 3\.75\);\s*\}/g,
    ``
  );
  return res;
});

// 3. AccountSettingsModal.tsx: Save button text color
patch('AccountSettingsModal.tsx', code => {
  return code.replace(
    /className="px-8 py-3 bg-white border-2 border-orange-500 text-black dark:text-white/g,
    `className="px-8 py-3 bg-white border-2 border-orange-500 text-orange-500 dark:text-white`
  );
});

// 4. MusicStaff.tsx: Clef sizes
patch('MusicStaff.tsx', code => {
  let res = code.replace(
    /className="absolute left-6 text-black text-5xl font-serif z-0" style=\{\{ transform: 'translateY\(-22px\)' \}\}/g,
    `className="absolute left-4 text-black text-[5rem] font-serif z-0" style={{ transform: 'translateY(-22px)' }}`
  );
  
  res = res.replace(
    /className="absolute left-6 text-black text-4xl font-serif z-0" style=\{\{ transform: 'translateY\(15px\)' \}\}/g,
    `className="absolute left-4 text-black text-[4rem] font-serif z-0" style={{ transform: 'translateY(12px)' }}`
  );
  
  res = res.replace(
    /className="absolute inset-0 flex items-center justify-center gap-10 z-10 pl-24"/g,
    `className="absolute inset-0 flex items-center justify-center gap-10 z-10 pl-28"`
  );
  
  return res;
});

console.log("Patches applied.");
