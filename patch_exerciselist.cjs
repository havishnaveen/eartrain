const fs = require('fs');
let content = fs.readFileSync('src/components/ExerciseList.tsx', 'utf8');

content = content.replace(
  /\<Card key=\{ex\.id\} onClick=\{.*?\} className=\{\`group cursor-pointer border flex flex-col justify-between min-h-\[240px\] transition-all duration-500 relative overflow-hidden hover:scale-\[1\.02\] \$\{glowClass\} \$\{lightBorder\}\`\}\>/g,
  `<Card key={ex.id} onClick={() => onSelectExercise(ex.id, ex.name)} className={\`group cursor-pointer border flex flex-col justify-between min-h-[240px] transition-all duration-500 relative overflow-hidden hover:scale-[1.02] \${glowClass} \${lightBorder} \${ex.isQuiz ? 'ring-2 ring-orange-500 shadow-xl shadow-orange-500/20' : ''}\`}>`
);

content = content.replace(
  /\{\/\* Light mode: white bg \*\/\}/g,
  `{ex.isQuiz && <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/10 dark:from-orange-500/20 dark:to-amber-500/20" />}
              {ex.isQuiz && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-orange-500 text-white text-[10px] font-black tracking-widest shadow-md z-30">
                  QUIZ
                </div>
              )}
              {/* Light mode: white bg */}`
);

fs.writeFileSync('src/components/ExerciseList.tsx', content);
