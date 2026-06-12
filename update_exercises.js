const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Remove generateQuestion and setTimeout from onAnswer(true)
  content = content.replace(/onAnswer\(true\);\s*generateQuestion\(\);\s*if\s*\(typeof window !== 'undefined'\)\s*\(window as any\)\.eartrainTimer = setTimeout\(playSequence,\s*1000\);/g, 
  "onAnswer(true);\n      setShowNext(true);");

  // 2. Add showNext state
  if (!content.includes('const [showNext')) {
    content = content.replace(/const \[isPlaying,\s*setIsPlaying\] = useState\(false\);/, 
    "const [isPlaying, setIsPlaying] = useState(false);\n  const [showNext, setShowNext] = useState(false);");
  }

  // 3. Add Next button overlay logic
  // We'll append it right before the final closing div of the component.
  // Wait, some components return <div ...> ... </div>;
  // Let's replace the last </div> with the overlay and then the closing </div>
  if (!content.includes('Next Question')) {
    content = content.replace(/(<\/div>\s*)$/, `
      {showNext && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl">
          <Button 
            size="lg" 
            className="text-xl px-8 py-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20"
            onClick={() => {
              setShowNext(false);
              generateQuestion();
              if (typeof window !== 'undefined') (window as any).eartrainTimer = setTimeout(playSequence, 100);
            }}
          >
            Next Question
          </Button>
        </div>
      )}
    </div>
`);
  }

  // 4. Make the main container relative if it isn't
  if (content.includes('className="p-8 flex flex-col items-center"')) {
    content = content.replace('className="p-8 flex flex-col items-center"', 'className="p-8 flex flex-col items-center relative"');
  } else if (content.includes('className="p-8 flex flex-col items-center max-w-2xl mx-auto"')) {
    content = content.replace('className="p-8 flex flex-col items-center max-w-2xl mx-auto"', 'className="p-8 flex flex-col items-center max-w-2xl mx-auto relative"');
  }

  fs.writeFileSync(filePath, content);
}
console.log("Updated 16 exercises.");
