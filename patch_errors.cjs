const fs = require('fs');
const path = require('path');

const exDir = 'src/components/exercises';
const files = fs.readdirSync(exDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(exDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix import { } from "../"
  content = content.replace(/import\s*\{\s*\}\s*from\s*['"]\.\.\/['"]/g, 'import { MusicStaff } from "../MusicStaff"');
  // Fix <notes=
  content = content.replace(/<notes=/g, '<MusicStaff notes=');
  // Fix getNoteAtInterval usage:
  // Examples: 
  // const n2 = (n1, 3);
  // current = (current, direction ? step : -step);
  // getNoteAtInterval(baseNote, interval)
  
  content = content.replace(/=\s*\(\s*(n1|baseNote|current)\s*,\s*([^)]+)\s*\)/g, '= getNoteAtInterval($1, $2)');
  // And the imports: if missing getNoteAtInterval, add it back to lib/audio imports
  if (content.includes('getNoteAtInterval(') && !content.includes('getNoteAtInterval')) {
     content = content.replace(/from\s*['"]@\/lib\/audio['"]/, ', getNoteAtInterval from "@/lib/audio"');
  }

  // Restore the import { playNote, ... } from "@/lib/audio" correctly:
  content = content.replace(/import\s*\{([^}]*)\}\s*from\s*['"]@\/lib\/audio['"]/g, (match, p1) => {
    let parts = p1.split(',').map(s => s.trim()).filter(Boolean);
    if (content.includes('getNoteAtInterval') && !parts.includes('getNoteAtInterval')) parts.push('getNoteAtInterval');
    return `import { ${parts.join(', ')} } from "@/lib/audio"`;
  });

  fs.writeFileSync(filePath, content);
}
console.log("Patched errors.");
