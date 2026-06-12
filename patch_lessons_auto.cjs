const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/lessons');
const files = fs.readdirSync(dir).filter(f => f.endsWith('Lesson.tsx'));

let changed = 0;
for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find handleGuess
  const guessRegex = /setQuizStatus\("correct"\);\s*setUnlocked\(true\);/g;
  if (content.match(guessRegex)) {
    content = content.replace(
      /setQuizStatus\("correct"\);\s*setUnlocked\(true\);/,
      `setQuizStatus("correct");
      setUnlocked(true);
      setTimeout(() => {
        generateQuiz();
        setQuizStatus("idle");
      }, 1500);`
    );
    fs.writeFileSync(filePath, content, 'utf8');
    changed++;
  } else {
    console.log("Could not find match in " + file);
  }
}
console.log(`Updated ${changed} lessons.`);
