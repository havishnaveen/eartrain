const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  if (content.includes('showNext &&')) {
    continue; // Already applied
  }

  // Find the last </div>
  const lastDivIndex = content.lastIndexOf('</div>');
  if (lastDivIndex !== -1) {
    const before = content.substring(0, lastDivIndex);
    const after = content.substring(lastDivIndex);
    
    const overlay = `
      {showNext && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl">
          <Button 
            size="lg" 
            className="text-xl px-8 py-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20"
            onClick={() => {
              setShowNext(false);
              generateQuestion();
              playSequence();
            }}
          >
            Next Question
          </Button>
        </div>
      )}
    `;
    
    content = before + overlay + after;
  }

  fs.writeFileSync(filePath, content);
}
console.log("Fixed overlay in exercises.");
