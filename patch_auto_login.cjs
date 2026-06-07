const fs = require('fs');
let auth = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

auth = auth.replace(
  'const mockSignIn = (email: string) => {',
  `const mockSignIn = (email: string) => {
    localStorage.setItem('mock_active_user', email);`
);

auth = auth.replace(
  'if (IS_MOCK) return;',
  `if (IS_MOCK) {
      const activeMockUser = localStorage.getItem('mock_active_user');
      if (activeMockUser) {
        // Automatically restore mock session
        const id = \`mock-user-\${activeMockUser}\`;
        const mockUser = { id, email: activeMockUser, app_metadata: {}, user_metadata: {}, aud: 'authenticated', created_at: '' } as User;
        setUser(mockUser);
        
        let profileStr = localStorage.getItem(\`mock_profile_\${id}\`);
        if (profileStr) {
          let p = JSON.parse(profileStr);
          let cLevel = 1;
          while (p.xp >= cLevel * 50) cLevel++;
          p.level = cLevel;
          setProfile(p);
          setProfilePic(localStorage.getItem(\`profile_pic_\${id}\`));
        }
      }
      return;
    }`
);

auth = auth.replace(
  'if (IS_MOCK) {\n      setUser(null);\n      setProfile(null);',
  `if (IS_MOCK) {
      localStorage.removeItem('mock_active_user');
      setUser(null);
      setProfile(null);`
);

fs.writeFileSync('src/lib/useAuth.tsx', auth);
console.log("Mock auto login patched");
