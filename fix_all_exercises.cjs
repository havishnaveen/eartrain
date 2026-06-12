const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
    if (file === 'StageQuizExercise.tsx') continue;

    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // 1. Fix Light Mode Colors for wrong answers (isRetry)
    content = content.replace(/bg-\[\#1a1c23\] border border-border/g, 'bg-orange-50 dark:bg-[#1a1c23] border border-orange-200 dark:border-stone-800');
    content = content.replace(/bg-\[\#1a1c23\]/g, 'bg-orange-50 dark:bg-[#1a1c23]'); // Just in case it's alone
    content = content.replace(/bg-card/g, 'bg-orange-50 dark:bg-card'); // For PitchMemoryExercise

    // 2. Add onNext to Props if missing
    if (!content.includes('onNext?: () => void')) {
        content = content.replace(/(type \w+Props = \{[\s\S]*?onAnswer: \(isCorrect: boolean\) => void;)/, '$1\n  onNext?: () => void;');
    }

    // 3. Destructure onNext if missing
    if (!content.match(/export function \w+Exercise\(\{[^}]*onNext/)) {
        content = content.replace(/(export function \w+Exercise\(\{)([^}]*)(\}:)/, (match, p1, p2, p3) => {
            return p1 + p2 + ', onNext' + p3;
        });
    }

    // 4. Add showNext state and handleNext
    if (!content.includes('const [showNext, setShowNext]')) {
        content = content.replace(/(const \[isPlaying, setIsPlaying\] = useState\(false\);)/, '$1\n  const [showNext, setShowNext] = useState(false);');
        content = content.replace(/(const generateQuestion = \(\) => \{)/, `const handleNext = () => {\n    setShowNext(false);\n    generateQuestion();\n    setTimeout(playSequence, 500);\n  };\n\n  $1`);
    }

    // 5. Update auto-advance logic
    content = content.replace(/generateQuestion\(\);\s*setTimeout\(playSequence, 1000\);/g, 'if (!onNext) setShowNext(true);');
    content = content.replace(/generateQuestion\(\);\s*setTimeout\(playSequence, 1500\);/g, 'if (!onNext) setShowNext(true);');

    // 6. Inject blurry screen
    // First, clean up any existing blurry screen to avoid duplicates
    content = content.replace(/\{\s*showNext && !onNext && \([\s\S]*?<\/div>\s*\)\s*\}/g, '');
    
    const blurryScreen = `
      {showNext && !onNext && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl animate-in fade-in duration-300">
          <Button size="lg" className="quiz-continue-btn text-xl px-8 py-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20" onClick={handleNext}>CONTINUE</Button>
        </div>
      )}`;

    content = content.replace(/(return \(\s*<div[^>]*>)/, `$1\n${blurryScreen}`);

    // Ensure the main div is relative and overflow-hidden for the absolute overlay
    content = content.replace(/(return \(\s*<div className=")([^"]+)(")/, (match, p1, p2, p3) => {
        let classes = p2;
        if (!classes.includes('relative')) classes += ' relative';
        if (!classes.includes('overflow-hidden')) classes += ' overflow-hidden';
        return `${p1}${classes}${p3}`;
    });

    fs.writeFileSync(path.join(dir, file), content);
}
console.log("Fixed all exercises");
