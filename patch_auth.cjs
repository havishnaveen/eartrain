const fs = require('fs');

let content = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

// 1. Add profilePic to AuthContext
content = content.replace(
  'profile: Profile | null',
  'profile: Profile | null\n  profilePic: string | null\n  setProfilePic: (pic: string | null) => void'
);

content = content.replace(
  'const [profile, setProfile] = useState<Profile | null>(null)',
  'const [profile, setProfile] = useState<Profile | null>(null)\n  const [profilePic, setProfilePic] = useState<string | null>(null)'
);

// 2. Load profilePic when user is set
content = content.replace(
  'if (session?.user) fetchProfile(session.user.id)',
  'if (session?.user) { fetchProfile(session.user.id); setProfilePic(localStorage.getItem(`profile_pic_${session.user.id}`)); }'
);
content = content.replace(
  'if (session?.user) {\n        fetchProfile(session.user.id)',
  'if (session?.user) {\n        fetchProfile(session.user.id)\n        setProfilePic(localStorage.getItem(`profile_pic_${session.user.id}`));'
);
content = content.replace(
  'localStorage.setItem(`mock_profile_${id}`, JSON.stringify(newProfile));\n      setProfile(newProfile);',
  'localStorage.setItem(`mock_profile_${id}`, JSON.stringify(newProfile));\n      setProfile(newProfile);\n      setProfilePic(localStorage.getItem(`profile_pic_${id}`));'
);
content = content.replace(
  '} else {\n      setProfile(JSON.parse(profileStr));\n    }',
  '} else {\n      setProfile(JSON.parse(profileStr));\n      setProfilePic(localStorage.getItem(`profile_pic_${id}`));\n    }'
);

// 3. Auto level up logic in updateProfile
content = content.replace(
  'const newProfile = { ...profile, ...updates };',
  `let newProfile = { ...profile, ...updates };
    if (newProfile.xp !== undefined) {
      let calcLevel = 1;
      while (newProfile.xp >= calcLevel * 50) {
        calcLevel++;
      }
      newProfile.level = calcLevel;
      updates.level = calcLevel;
    }`
);

// 4. Update provider value
content = content.replace(
  'value={{ session, user, profile, signOut',
  'value={{ session, user, profile, profilePic, setProfilePic, signOut'
);

// 5. Update AccountSettingsModal to use useAuth setProfilePic
let accountModal = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');
accountModal = accountModal.replace(
  'const [profilePic, setProfilePic] = useState<string | null>(',
  'const { profilePic, setProfilePic } = useAuth(); // useAuth provides global profile pic\n  // useState<string | null>('
);
accountModal = accountModal.replace(
  'user ? localStorage.getItem(`profile_pic_${user.id}`) : null\n  );',
  ''
);
// It already does setProfilePic and localStorage.setItem, which is fine!
fs.writeFileSync('src/components/AccountSettingsModal.tsx', accountModal);
fs.writeFileSync('src/lib/useAuth.tsx', content);

console.log("Auth & Settings Patched");
