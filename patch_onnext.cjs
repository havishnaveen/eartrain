const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/exercises');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

let changed = 0;
for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('type ') && !content.includes('onNext?: () => void')) {
    content = content.replace(/onAnswer: \(correct: boolean\) => void;/, 'onAnswer: (correct: boolean) => void;\n  onNext?: () => void;');
  }

  const componentRegex = /export function ([A-Za-z]+)\(\{\s*mode,\s*showHint,\s*onAnswer(.*)\s*\}\s*:/;
  if (content.match(componentRegex)) {
      content = content.replace(componentRegex, (fullMatch) => {
          if (!fullMatch.includes('onNext')) {
              return fullMatch.replace('onAnswer', 'onAnswer, onNext');
          }
          return fullMatch;
      });
  }

  // The actual replacement
  // onClick={() => {
  //   setShowNext(false);
  //   generateQuestion();
  //   playSequence();
  // }}
  
  // Replace with:
  // onClick={() => {
  //   setShowNext(false);
  //   if (onNext) onNext();
  //   else {
  //     generateQuestion();
  //     playSequence();
  //   }
  // }}
  
  const origLength = content.length;
  content = content.replace(/setShowNext\(false\);\s*generateQuestion\(\);\s*playSequence\(\);/g, `setShowNext(false);
              if (onNext) onNext();
              else {
                generateQuestion();
                playSequence();
              }`);

  if (content.length !== origLength) {
      fs.writeFileSync(filePath, content, 'utf8');
      changed++;
  } else {
      // some exercises might have `generateSequence` instead of `generateQuestion`
      const origLength2 = content.length;
      content = content.replace(/setShowNext\(false\);\s*generateSequence\(\);\s*playSequence\(\);/g, `setShowNext(false);
              if (onNext) onNext();
              else {
                generateSequence();
                playSequence();
              }`);
      
      if (content.length !== origLength2) {
          fs.writeFileSync(filePath, content, 'utf8');
          changed++;
      } else {
        const origLength3 = content.length;
        // ExactNote uses: 
        content = content.replace(/setShowNext\(false\);\s*generateNote\(\);\s*playNoteSequence\(\);/g, `setShowNext(false);
              if (onNext) onNext();
              else {
                generateNote();
                playNoteSequence();
              }`);
        if (content.length !== origLength3) {
            fs.writeFileSync(filePath, content, 'utf8');
            changed++;
        }
      }
  }
}
console.log(`Updated ${changed} exercises.`);
