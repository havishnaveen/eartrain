const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Change setTimeout(playSequence, 100) to playSequence()
  content = content.replace(/if\s*\(typeof window !== 'undefined'\)\s*\(window as any\)\.eartrainTimer = setTimeout\(playSequence, 100\);/g, "playSequence();");
  
  // Make sure generateQuestion sets hasPlayed(false) if it exists
  if (content.includes('setHasPlayed') && !content.includes('setHasPlayed(false)') && content.includes('generateQuestion')) {
      content = content.replace(/generateQuestion \= \(\) \=\> \{/, "generateQuestion = () => {\n    setHasPlayed(false);");
  }

  fs.writeFileSync(filePath, content);
}
console.log("Updated 16 exercises (removed timeout).");
