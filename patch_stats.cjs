const fs = require('fs');

let content = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

const statsLogic = `
  // We incrementally track the attempt in a ref so it doesn't create new history entries for the same session
  const sessionAttemptRef = React.useRef<{attemptId: number, total: number, correct: number} | null>(null);

  const saveStats = (isCorrect: boolean) => {
    if (mode === "performance" && user) {
      const statsKey = \`eartrain_stats_\${user.id}_\${id}\`;
      const saved = JSON.parse(localStorage.getItem(statsKey) || '{"history": [], "attempts": 0}');
      
      if (!sessionAttemptRef.current) {
        saved.attempts += 1;
        sessionAttemptRef.current = { attemptId: saved.attempts, total: 1, correct: isCorrect ? 1 : 0 };
        saved.history.push({ attempt: saved.attempts, score: isCorrect ? 100 : 0 });
      } else {
        sessionAttemptRef.current.total += 1;
        if (isCorrect) sessionAttemptRef.current.correct += 1;
        const scorePct = Math.round((sessionAttemptRef.current.correct / sessionAttemptRef.current.total) * 100);
        
        // update the last entry
        const lastEntry = saved.history.find(h => h.attempt === sessionAttemptRef.current.attemptId);
        if (lastEntry) lastEntry.score = scorePct;
      }
      
      if (saved.history.length > 10) saved.history = saved.history.slice(-10);
      localStorage.setItem(statsKey, JSON.stringify(saved));
    }
  };
`;

content = content.replace(
  'const handleAnswer = (correct: boolean) => {',
  statsLogic + '\n  const handleAnswer = (correct: boolean) => {\n    saveStats(correct);'
);

content = content.replace(
  /if \(mode === "performance" && totalCount > 0 && user\) \{[\s\S]*?localStorage\.setItem\(statsKey, JSON\.stringify\(saved\)\);\n    \}/,
  '// Stats are now saved incrementally per answer'
);

// We need to import React at the top if it's not imported properly. (It is usually imported).
if (!content.includes("import React")) {
  content = 'import React from "react";\n' + content;
}

fs.writeFileSync('src/components/ExerciseContainer.tsx', content);
console.log("Stats patched");
