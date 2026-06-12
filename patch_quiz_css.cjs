const fs = require('fs');

// 1. Update index.css
let css = fs.readFileSync('src/index.css', 'utf8');
if (!css.includes('quiz-incorrect-state')) {
  css += `\n
.quiz-incorrect-state .eartrain-ui-btn:not(.quiz-continue-btn) {
    opacity: 0 !important;
    pointer-events: none !important;
}\n`;
  fs.writeFileSync('src/index.css', css);
}

// 2. Update StageQuizExercise.tsx
let sqe = fs.readFileSync('src/components/StageQuizExercise.tsx', 'utf8');

// The line is currently:
// className={`bg-card border shadow-2xl rounded-2xl overflow-hidden ${feedback ? 'pointer-events-none' : ''}`}
sqe = sqe.replace(
  "className={`bg-card border shadow-2xl rounded-2xl overflow-hidden ${feedback ? 'pointer-events-none' : ''}`}",
  "className={`quiz-exercise-container bg-card border shadow-2xl rounded-2xl overflow-hidden ${feedback?.type === 'incorrect' ? 'quiz-incorrect-state' : ''}`}"
);

// Add quiz-continue-btn to the Continue button
sqe = sqe.replace(
  '<Button size="lg" className="text-xl px-8 py-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-xl shadow-red-500/20 pointer-events-auto"',
  '<Button size="lg" className="quiz-continue-btn text-xl px-8 py-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-xl shadow-red-500/20 pointer-events-auto"'
);

fs.writeFileSync('src/components/StageQuizExercise.tsx', sqe);
