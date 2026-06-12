const fs = require('fs');
const path = require('path');

const lessonsDir = path.join(__dirname, 'src/components/lessons');
const files = fs.readdirSync(lessonsDir).filter(f => f.endsWith('Lesson.tsx'));

let changed = 0;
for (const file of files) {
  const filePath = path.join(lessonsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('quizStatus === "idle" || quizStatus === "correct"')) {
    content = content.replace(
      'quizStatus === "idle" || quizStatus === "correct"',
      'quizStatus === "correct"'
    );
    fs.writeFileSync(filePath, content, 'utf8');
    changed++;
  }
}

console.log(`Updated ${changed} files.`);
