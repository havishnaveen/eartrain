const fs = require('fs');
const path = require('path');

const exDir = 'src/components/exercises';
const files = fs.readdirSync(exDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(exDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/<notes=/g, '<MusicStaff notes=');
  
  fs.writeFileSync(filePath, content);
}
console.log("Fixed MusicStaff.");
