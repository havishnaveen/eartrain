const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  if (!fs.existsSync(fullPath)) return;
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

patch('MusicStaff.tsx', code => {
  let res = code.replace(
    /className="absolute left-4 text-black text-\[5rem\] font-serif z-0" style=\{\{ transform: 'translateY\(-22px\)' \}\}/g,
    `className="absolute left-4 text-black text-5xl font-serif z-0" style={{ transform: 'translateY(-22px)' }}`
  );
  
  res = res.replace(
    /className="absolute left-4 text-black text-\[4rem\] font-serif z-0" style=\{\{ transform: 'translateY\(12px\)' \}\}/g,
    `className="absolute left-4 text-black text-4xl font-serif z-0" style={{ transform: 'translateY(15px)' }}`
  );
  
  return res;
});

console.log("Patches applied.");
