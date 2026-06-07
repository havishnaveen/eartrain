const fs = require('fs');
const path = require('path');

const exDir = 'src/components/exercises';
const files = fs.readdirSync(exDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(exDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix (root, interval) -> getNoteAtInterval(root, interval)
  content = content.replace(/\(root,\s*([^)]+)\)/g, 'getNoteAtInterval(root, $1)');
  
  // Fix (base, interval) -> getNoteAtInterval(base, interval)
  content = content.replace(/\(base,\s*([^)]+)\)/g, 'getNoteAtInterval(base, $1)');

  fs.writeFileSync(filePath, content);
}
console.log("Patched getNoteAtInterval.");
