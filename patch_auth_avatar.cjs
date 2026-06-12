const fs = require('fs');

let code = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

// Inside fetchProfile
code = code.replace(
  `        const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
        if (error) {
          console.error('Error fetching profile:', error);
          return;
        }
        let p = data as Profile;`,
  `        const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
        if (error) {
          console.error('Error fetching profile:', error);
          return;
        }
        let p = data as Profile;
        setProfilePic(p.avatar_url || null);`
);

// Remove the hardcoded localStorage setProfilePic inside getSession / onAuthStateChange
code = code.replace(
  `      if (session?.user) { fetchProfile(session.user.id); setProfilePic(localStorage.getItem(\`profile_pic_\${session.user.id}\`)); }`,
  `      if (session?.user) { fetchProfile(session.user.id); }`
);

code = code.replace(
  `      if (session?.user) {
        fetchProfile(session.user.id)
        setProfilePic(localStorage.getItem(\`profile_pic_\${session.user.id}\`));
      } else {`,
  `      if (session?.user) {
        fetchProfile(session.user.id)
      } else {`
);

fs.writeFileSync('src/lib/useAuth.tsx', code);
console.log("Patched useAuth");
