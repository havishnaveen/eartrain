sed -i '' 's/localStorage.getItem(`stage_${user?.id || '\''anon'\''}`)/localStorage.getItem('\''eartrain_active_stage'\'')/g' src/components/SelectionView.tsx
sed -i '' 's/localStorage.getItem('\''stage_anon'\'')/localStorage.getItem('\''eartrain_active_stage'\'')/g' src/components/SelectionView.tsx
sed -i '' 's/localStorage.getItem(`stage_${user.id}`)/localStorage.getItem('\''eartrain_active_stage'\'')/g' src/components/SelectionView.tsx
sed -i '' 's/localStorage.setItem(`stage_${user.id}`, savedAnon);/localStorage.setItem('\''eartrain_active_stage'\'', savedAnon);/g' src/components/SelectionView.tsx
sed -i '' 's/localStorage.setItem(`stage_${user?.id || '\''anon'\''}`, v.toString());/localStorage.setItem('\''eartrain_active_stage'\'', v.toString());/g' src/components/SelectionView.tsx

sed -i '' 's/localStorage.getItem('\''stage_'\'' + (profile?.id || '\''anon'\''))/localStorage.getItem('\''eartrain_active_stage'\'')/g' src/components/AccountSettingsModal.tsx
sed -i '' 's/localStorage.setItem('\''stage_'\'' + (profile?.id || '\''anon'\''), s.toString());/localStorage.setItem('\''eartrain_active_stage'\'', s.toString());/g' src/components/AccountSettingsModal.tsx
