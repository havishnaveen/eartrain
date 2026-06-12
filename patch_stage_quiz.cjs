const fs = require('fs');

let content = fs.readFileSync('src/components/StageQuizExercise.tsx', 'utf8');

// +13 -> +10, -3 -> -6
content = content.replace(/setScore\(prev => prev \+ 13\);/g, 'setScore(prev => prev + 10);');
content = content.replace(/setScore\(prev => Math\.max\(0, prev \- 3\)\);/g, 'setScore(prev => Math.max(0, prev - 6));');
content = content.replace(/Correct\! \+13 XP/g, 'Correct! +10 XP');
content = content.replace(/Incorrect\! \-3 XP/g, 'Incorrect! -6 XP');

// If wrong, auto-advance after 1.5s so user cannot answer twice
// In handleAnswer:
const handleAnswerMatch = /const handleAnswer = \(correct: boolean\) => \{[\s\S]*?setFeedback\(\{ type: 'incorrect', id: Date\.now\(\) \}\);\n\s*\}\n\s*\};/;
const newHandleAnswer = `const handleAnswer = (correct: boolean) => {
    if (correct) {
      setScore(prev => prev + 10);
      setFeedback({ type: 'correct', id: Date.now() });
    } else {
      setScore(prev => Math.max(0, prev - 6));
      setFeedback({ type: 'incorrect', id: Date.now() });
      setTimeout(() => {
        handleNext();
      }, 2500); // Wait 2.5s to let them read the explanation, then auto-advance
    }
  };`;
content = content.replace(handleAnswerMatch, newHandleAnswer);

// Prevent clicks when feedback is shown
content = content.replace(
  '{renderActiveExercise()}',
  `{renderActiveExercise()}
            
            {/* Prevent answering twice if feedback is showing */}
            {feedback && (
                <div className="absolute inset-0 z-[40] bg-transparent cursor-not-allowed"></div>
            )}`
);

fs.writeFileSync('src/components/StageQuizExercise.tsx', content);

