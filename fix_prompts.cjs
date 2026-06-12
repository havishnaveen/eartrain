const fs = require('fs');
const path = require('path');
const dir = 'src/components/exercises';

fs.readdirSync(dir).forEach(file => {
  if (file.endsWith('.tsx')) {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Regex to match the prompt
    content = content.replace(
      /\{!hasPlayed && <p className="(.*?)">(Press play to hear the|Press the button above to hear the) .*?<\/p>\}/g,
      '{!hasPlayed && <p className="$1">Click the button above to hear the exercise</p>}'
    );
    
    fs.writeFileSync(fullPath, content);
  }
});
console.log('Fixed prompts!');
