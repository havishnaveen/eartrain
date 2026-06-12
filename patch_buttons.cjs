const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  if (!fs.existsSync(fullPath)) return;
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

patch('ExerciseContainer.tsx', code => {
  return code.replace(/Back \/ Leave/g, 'Leave').replace(/Back \/ Save & Exit/g, 'Save & Exit');
});

patch('AccountSettingsModal.tsx', code => {
  return code.replace(/Save & Done/g, 'Save & Exit');
});

console.log("Patches applied.");
