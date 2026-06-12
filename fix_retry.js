const fs = require('fs');
const path = require('path');
const dir = './src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
files.forEach(f => {
  const p = path.join(dir, f);
  let content = fs.readFileSync(p, 'utf8');
  content = content.replace(/setIsRetry\(true\);/g, 'if (!onNext) setIsRetry(true);');
  fs.writeFileSync(p, content);
});
