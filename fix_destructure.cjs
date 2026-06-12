const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/exercises');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

let changed = 0;
for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Find something like: export function MajorMinorExercise({ mode, showHint, onAnswer }:
  const regex = /export function [A-Za-z]+\(\{.*onAnswer[^}]*\}\s*:/;
  if (content.match(regex)) {
    content = content.replace(regex, (match) => {
        if (!match.includes('onNext')) {
            return match.replace('onAnswer', 'onAnswer, onNext');
        }
        return match;
    });
    fs.writeFileSync(filePath, content, 'utf8');
    changed++;
  }
}
console.log(`Fixed ${changed} files.`);
