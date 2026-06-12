const fs = require('fs');
let code = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');

code = code.replace(
  `  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {`,
  `  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {`
);
fs.writeFileSync('src/components/AccountSettingsModal.tsx', code);
