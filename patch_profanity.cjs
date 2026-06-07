const fs = require('fs');

let auth = fs.readFileSync('src/lib/useAuth.tsx', 'utf8');

const importFilter = `import { Session, User } from '@supabase/supabase-js'
import { Filter } from 'bad-words'
const filter = new Filter();`;

auth = auth.replace("import { Session, User } from '@supabase/supabase-js'", importFilter);

auth = auth.replace(
  "const newProfile: Profile = { id, display_name: email.split('@')[0], current_streak: 0, longest_streak: 0, last_practice_date: null, total_practice_time_minutes: 0, xp: 0, level: 1, gems: 0, streak_freezes: 0 };",
  "const newProfile: Profile = { id, display_name: filter.clean(email.split('@')[0]), current_streak: 0, longest_streak: 0, last_practice_date: null, total_practice_time_minutes: 0, xp: 0, level: 1, gems: 0, streak_freezes: 0 };"
);

auth = auth.replace(
  "let newProfile = { ...profile, ...updates };",
  `if (updates.display_name) {
      updates.display_name = filter.clean(updates.display_name);
    }
    let newProfile = { ...profile, ...updates };`
);

fs.writeFileSync('src/lib/useAuth.tsx', auth);

let modal = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');

const importModalFilter = `import { toast } from "sonner";
import { Filter } from "bad-words";
const filter = new Filter();`;

modal = modal.replace('import { toast } from "sonner";', importModalFilter);

modal = modal.replace(
  '    if (displayName !== profile?.display_name) {',
  `    if (filter.isProfane(displayName)) {
      toast.error("Please choose an appropriate display name.");
      setIsSaving(false);
      return;
    }
    
    if (displayName !== profile?.display_name) {`
);

fs.writeFileSync('src/components/AccountSettingsModal.tsx', modal);
console.log("Patched profanity filters");
