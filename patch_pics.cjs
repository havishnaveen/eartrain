const fs = require('fs');

// 1. AccountSettingsModal
let modal = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');
modal = modal.replace(
  'localStorage.setItem(`profile_pic_${user.id}`, event.target.result as string);\n          }\n          toast.success("Profile picture updated!");',
  `try {
              localStorage.setItem(\`profile_pic_\${user.id}\`, event.target.result as string);
              toast.success("Profile picture updated!");
            } catch (err) {
              toast.error("Image file is too large! Please choose a smaller image (under 2MB).");
            }
          }`
);
fs.writeFileSync('src/components/AccountSettingsModal.tsx', modal);

// 2. ProgressTab
let prog = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');
prog = prog.replace(
  'const pic = localStorage.getItem(`profile_pic_${lbProfile.id}`);',
  'const pic = lbProfile.id === profile?.id ? profilePic : localStorage.getItem(`profile_pic_${lbProfile.id}`);'
);

// We need to pull profilePic from useAuth in ProgressTab if it's not already there.
if (!prog.includes('const { user, profile, updateProfile } = useAuth();')) {
  // It probably just pulls user and profile.
  prog = prog.replace(
    'const { user, profile, updateProfile } = useAuth();',
    'const { user, profile, updateProfile, profilePic } = useAuth();'
  );
} else {
  prog = prog.replace(
    'const { user, profile, updateProfile } = useAuth();',
    'const { user, profile, updateProfile, profilePic } = useAuth();'
  );
}

fs.writeFileSync('src/components/ProgressTab.tsx', prog);
console.log("Profile pics patched");
