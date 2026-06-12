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

// 1. ProgressTab.tsx: Fix badge farming by actually injecting useEffect
patch('ProgressTab.tsx', code => {
  // Let's replace the useState for activeGraph with itself + the useEffect
  if (!code.includes('localStorage.getItem(`claimedBadges_')) {
    let res = code.replace(
      /const \[activeGraph, setActiveGraph\] = useState<"xp" \| "exercises">\("xp"\);/g,
      `const [activeGraph, setActiveGraph] = useState<"xp" | "exercises">("xp");

  useEffect(() => {
    if (user) {
      const stored = localStorage.getItem(\`claimedBadges_\${user.id}\`);
      if (stored) {
        setClaimedBadges(JSON.parse(stored));
      }
    }
  }, [user]);`
    );
    return res;
  }
  return code;
});

// 2. useAuth.tsx: Reset Aarush's streak freezes to 0
function patchLib(filePath, replaceFn) {
  const fullPath = path.join('src', 'lib', filePath);
  if (!fs.existsSync(fullPath)) return;
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

patchLib('useAuth.tsx', code => {
  let res = code.replace(
    /if \(p\.display_name\?\.toLowerCase\(\)\.includes\('aarush'\) && p\.xp > 200\) \{/g,
    `if (p.display_name?.toLowerCase().includes('aarush')) {
        p.streak_freezes = 0;
        supabase.from('profiles').update({ streak_freezes: 0 }).eq('id', p.id);
      }
      if (p.display_name?.toLowerCase().includes('aarush') && p.xp > 200) {`
  );
  return res;
});

console.log("Patches applied.");
