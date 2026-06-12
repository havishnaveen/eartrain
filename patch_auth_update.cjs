const fs = require('fs');

let code = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

code = code.replace(
  `    if (IS_MOCK) {
      if (profile) {
        const newProfile = { ...profile, ...updates };`,
  `    if (updates.avatar_url !== undefined) {
      setProfilePic(updates.avatar_url);
    }
    
    if (IS_MOCK) {
      if (profile) {
        if (updates.avatar_url) localStorage.setItem(\`profile_pic_\${profile.id}\`, updates.avatar_url);
        const newProfile = { ...profile, ...updates };`
);

fs.writeFileSync('src/lib/useAuth.tsx', code);
console.log("Patched updateProfile");
