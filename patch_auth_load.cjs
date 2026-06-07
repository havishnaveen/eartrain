const fs = require('fs');

let content = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

// Fix the level on load
content = content.replace(
  'if (mockProfile) setProfile(JSON.parse(mockProfile));',
  `if (mockProfile) {
        let p = JSON.parse(mockProfile);
        let calcLevel = 1;
        while (p.xp >= calcLevel * 50) calcLevel++;
        if (p.level !== calcLevel) {
          p.level = calcLevel;
          localStorage.setItem(\`mock_profile_\${userId}\`, JSON.stringify(p));
        }
        setProfile(p);
      }`
);

content = content.replace(
  'if (data) setProfile(data as Profile)',
  `if (data) {
      let p = data as Profile;
      let calcLevel = 1;
      while (p.xp >= calcLevel * 50) calcLevel++;
      if (p.level !== calcLevel) {
        p.level = calcLevel;
        supabase.from('profiles').update({ level: calcLevel }).eq('id', p.id);
      }
      setProfile(p);
    }`
);

fs.writeFileSync('src/lib/useAuth.tsx', content);
console.log("Auth load patched");
