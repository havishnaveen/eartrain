const fs = require('fs');
const path = require('path');

const exDir = 'src/components/exercises';
const files = fs.readdirSync(exDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(exDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  if (content.includes('getNoteAtInterval') && !content.includes('getNoteAtInterval,')) {
    content = content.replace(/import\s*\{([^}]*)\}\s*from\s*['"]@\/lib\/audio['"]/g, (match, p1) => {
      let parts = p1.split(',').map(s => s.trim()).filter(Boolean);
      if (!parts.includes('getNoteAtInterval')) parts.push('getNoteAtInterval');
      return `import { ${parts.join(', ')} } from "@/lib/audio"`;
    });
  }
  
  // NoteDurationExercise unused variable MusicStaff
  if (file === 'NoteDurationExercise.tsx') {
    content = content.replace(/import\s*\{\s*MusicStaff\s*\}\s*from\s*['"]\.\.\/MusicStaff['"];?/g, '');
  }

  fs.writeFileSync(filePath, content);
}
console.log("Patched imports.");
