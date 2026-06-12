const fs = require('fs');

let code = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');

code = code.replace(
  `  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      if (file.size > 5 * 1024 * 1024) {`,
  `  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {`
);

fs.writeFileSync('src/components/AccountSettingsModal.tsx', code);
console.log("Patched async error");
