const fs = require('fs');
const path = require('path');

const exDir = 'src/components/exercises';
const files = fs.readdirSync(exDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(exDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/({[^}]*)mode(,[^}]*})/, (match, p1, p2) => {
    return p1 + p2.replace(/^,\s*/, '');
  });
  content = content.replace(/{ mode }/, '{}');
  content = content.replace(/getNoteAtInterval,?\s*/g, '');
  content = content.replace(/MusicStaff,?\s*/g, '');
  
  fs.writeFileSync(filePath, content);
}

let accSet = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');
accSet = accSet.replace(/Upload,?\s*/g, '');
fs.writeFileSync('src/components/AccountSettingsModal.tsx', accSet);

let exList = fs.readFileSync('src/components/ExerciseList.tsx', 'utf8');
exList = exList.replace(/,\s*idx\)/g, ')');
fs.writeFileSync('src/components/ExerciseList.tsx', exList);

let exCont = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');
exCont = exCont.replace(/AnimatePresence,?\s*/g, '');
exCont = exCont.replace(/id, name, stage/g, 'name, stage');
fs.writeFileSync('src/components/ExerciseContainer.tsx', exCont);

console.log("Cleanup done.");
