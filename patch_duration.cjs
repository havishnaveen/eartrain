const fs = require('fs');

let content = fs.readFileSync('src/components/exercises/NoteDurationExercise.tsx', 'utf8');

const generateQ = /const generateQuestion = \(\) => \{\n\s*setHasPlayed\(false\);\n\s*currentDuration\.current = options\[Math\.floor\(Math\.random\(\) \* options\.length\)\];\n\s*setIsRetry\(false\);\n\s*\};/;

const newGenerateQ = `const generateQuestion = () => {
    setHasPlayed(false);
    // Ensure no consecutive repeats for better distribution
    const availableOptions = options.filter(o => o !== currentDuration.current);
    currentDuration.current = availableOptions[Math.floor(Math.random() * availableOptions.length)];
    setIsRetry(false);
  };`;

content = content.replace(generateQ, newGenerateQ);
fs.writeFileSync('src/components/exercises/NoteDurationExercise.tsx', content);

