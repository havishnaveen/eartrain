const fs = require('fs');
const glob = require('glob'); // Need to use glob or just fs.readdirSync
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('Exercise.tsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Add isQuiz?: boolean to Props
  const propsMatch = content.match(/type \w+Props = \{[\s\S]*?onAnswer: \(isCorrect: boolean\) => void;\n\}/);
  if (propsMatch) {
    content = content.replace(propsMatch[0], propsMatch[0].replace('}', '  isQuiz?: boolean;\n}'));
  } else {
    // Some might have it written differently
    const propsMatch2 = content.match(/type \w+Props = \{[\s\S]*?onAnswer: \(c: boolean\) => void;\n\}/);
    if (propsMatch2) {
      content = content.replace(propsMatch2[0], propsMatch2[0].replace('}', '  isQuiz?: boolean;\n}'));
    }
  }

  // Add isQuiz to destructuring
  const funcMatch = content.match(/export function \w+\(\{\s*(.*?onAnswer.*?)\s*\}\s*:\s*\w+Props\)/);
  if (funcMatch) {
    if (!funcMatch[1].includes('isQuiz')) {
      content = content.replace(funcMatch[0], funcMatch[0].replace(funcMatch[1], funcMatch[1] + ', isQuiz'));
    }
  }

  // Wrap the grid that has the answer buttons
  // Typically: <div className="grid grid-cols-...
  // Or: <div className="flex flex-wrap gap-4 ...
  // Find the LAST <div className="grid or <div className="flex flex-wrap that contains <Button
  
  // This is tricky. Let's just use CSS!
});
