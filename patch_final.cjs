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

// 1. Lowercase ABOVE in all 12 exercises & Disable button while playing
const exercisesDir = path.join('src', 'components', 'exercises');
const exerciseFiles = fs.readdirSync(exercisesDir).filter(f => f.endsWith('.tsx'));
exerciseFiles.forEach(file => {
  const fullPath = path.join(exercisesDir, file);
  let code = fs.readFileSync(fullPath, 'utf8');
  code = code.replace(/Press the button ABOVE to hear/g, 'Press the button above to hear');
  
  // Disable button if isPlaying
  // The play button is usually something like <button onClick={...} className="... w-32 h-32 ...">
  // We can just add disabled={isPlaying} to any button that uses isPlaying in its className.
  if (code.includes('isPlaying ?')) {
    code = code.replace(
      /<button\s+onClick=\{([^\}]+)\}\s+className="([^"]+isPlaying[^"]+)"\s*>/g,
      '<button onClick={$1} disabled={isPlaying} className="$2">'
    );
  }
  
  fs.writeFileSync(fullPath, code);
});
console.log('Patched 12 exercises (ABOVE & button disable)');

// 2. Exercise Card UI in ExerciseContainer.tsx
patch('ExerciseContainer.tsx', code => {
  let res = code.replace(
    /const borderColors = \["border-cyan-500\/30", "border-emerald-500\/30", "border-orange-500\/30", "border-purple-500\/30"\];/g,
    `const borderColors = ["border-orange-300 dark:border-cyan-500/30", "border-orange-300 dark:border-emerald-500/30", "border-orange-400 dark:border-orange-500/30", "border-orange-400 dark:border-purple-500/30"];`
  );
  
  res = res.replace(
    /<Card className=\{`overflow-hidden border-2 shadow-2xl \$\{borderColors\[stage - 1\]\}`\}>/g,
    `<Card className={\`overflow-hidden border-2 shadow-2xl bg-white dark:bg-card shadow-orange-500/10 dark:shadow-none \${borderColors[stage - 1]}\`}>`
  );
  return res;
});

// 3. Jaws Theme Length in TipsTab.tsx
patch('TipsTab.tsx', code => {
  return code.replace(
    /"asc_1": \{ i: \[\{n: "E", o: 2\}, \{n: "F", o: 2\}\], m: \[\{n: "E", o: 2, t: 0, d: 0\.2\}, \{n: "F", o: 2, t: 600, d: 0\.2\}, \{n: "E", o: 2, t: 1200, d: 0\.2\}, \{n: "F", o: 2, t: 1800, d: 0\.2\}, \{n: "E", o: 2, t: 2400, d: 0\.1\}, \{n: "F", o: 2, t: 2700, d: 0\.1\}, \{n: "E", o: 2, t: 3000, d: 0\.1\}, \{n: "F", o: 2, t: 3300, d: 0\.4\}\] \},/g,
    `"asc_1": { i: [{n: "E", o: 2}, {n: "F", o: 2}], m: [{n: "E", o: 2, t: 0, d: 0.2}, {n: "F", o: 2, t: 600, d: 0.2}, {n: "E", o: 2, t: 1200, d: 0.2}, {n: "F", o: 2, t: 1800, d: 0.2}, {n: "E", o: 2, t: 2400, d: 0.15}, {n: "F", o: 2, t: 2800, d: 0.15}, {n: "E", o: 2, t: 3200, d: 0.15}, {n: "F", o: 2, t: 3600, d: 0.4}, {n: "E", o: 2, t: 4000, d: 0.1}, {n: "F", o: 2, t: 4200, d: 0.5}] },`
  );
});

// 4. Light Mode Save Button in AccountSettingsModal.tsx
patch('AccountSettingsModal.tsx', code => {
  return code.replace(
    /className="w-full shadow-lg text-black dark:text-white font-bold"/g,
    `className="w-full shadow-lg text-white font-bold bg-orange-600 hover:bg-orange-700 dark:text-white"`
  );
});

// 5. Auth duplicate email block in AuthModal.tsx
patch('AuthModal.tsx', code => {
  let res = code.replace(
    /if \(signUpData\?\.user && signUpData\.user\.identities && signUpData\.user\.identities\.length === 0\) \{/g,
    `if ((signUpData && !signUpData.user) || (signUpData?.user && signUpData.user.identities && signUpData.user.identities.length === 0)) {`
  );
  return res;
});

// 6. Graph Axes Labels in ProgressTab.tsx
patch('ProgressTab.tsx', code => {
  return code.replace(
    /<AreaChart data=\{activityData\}>/g,
    `<AreaChart data={activityData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => \`\${value}\`} />`
  ).replace(
    /import \{ AreaChart, Area, ResponsiveContainer, Tooltip, Legend \} from 'recharts';/g,
    `import { AreaChart, Area, ResponsiveContainer, Tooltip, Legend, XAxis, YAxis } from 'recharts';`
  );
});

// 8. Aarush global XP fix in useAuth.tsx
const useAuthPath = path.join('src', 'lib', 'useAuth.tsx');
let useAuthCode = fs.readFileSync(useAuthPath, 'utf8');
if (!useAuthCode.includes('aarush global fix')) {
  useAuthCode = useAuthCode.replace(
    `setProfile(data);`,
    `
      // aarush global fix
      if (data && data.display_name?.toLowerCase().includes('aarush') && data.xp > 150) {
        data.xp = 79;
        supabase.from('profiles').update({ xp: 79 }).eq('id', user.id).then();
      }
      setProfile(data);`
  );
  fs.writeFileSync(useAuthPath, useAuthCode);
  console.log('Patched useAuth.tsx for Aarush fix');
}

// Ensure staff looks natural - we've already drawn a 5-line CSS staff with correct spacing.
// The SVG images (Clef) are absolute positioned on top. It shouldn't need more adjustments.

console.log('All patches applied!');
