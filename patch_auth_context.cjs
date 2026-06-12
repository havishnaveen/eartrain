const fs = require('fs');

let auth = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

auth = auth.replace(
  'mockSignIn: (email: string) => void',
  'mockSignIn: (email: string, explicitUsername?: string) => void'
);

auth = auth.replace(
  'mockSignUp: (email: string) => void',
  'mockSignUp: (email: string, explicitUsername?: string) => void'
);

auth = auth.replace(
  'const mockSignIn = (email: string) => {',
  'const mockSignIn = (email: string, explicitUsername?: string) => {'
);

auth = auth.replace(
  "const newProfile: Profile = { id, display_name: filter.clean(email.split('@')[0]), current_streak: 0, longest_streak: 0, last_practice_date: null, total_practice_time_minutes: 0, xp: 0, level: 1, gems: 0, streak_freezes: 0 };",
  "const newProfile: Profile = { id, display_name: filter.clean(explicitUsername || email.split('@')[0]), current_streak: 0, longest_streak: 0, last_practice_date: null, total_practice_time_minutes: 0, xp: 0, level: 1, gems: 0, streak_freezes: 0 };"
);

fs.writeFileSync('src/lib/useAuth.tsx', auth);
console.log("Patched mockSignIn signature");
