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

// 1. ProgressTab.tsx: Fix badge farming by loading claimed badges on mount
patch('ProgressTab.tsx', code => {
  if (!code.includes('useEffect(() => {') || !code.includes('claimedBadges')) {
    // We'll inject the useEffect right after the useState declarations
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

// 2. MusicStaff.tsx: Extra note spacing
patch('MusicStaff.tsx', code => {
  let res = code.replace(
    /style=\{\{ left: 160 \+ i \* 90, width: 36, height: 28, marginTop: -14 \}\}/g,
    `style={{ left: 210 + i * 90, width: 36, height: 28, marginTop: -14 }}`
  );
  return res;
});

console.log("Patches applied.");
