const fs = require('fs');
const path = require('path');

const fullPath = path.join('src', 'components', 'ExerciseContainer.tsx');
let code = fs.readFileSync(fullPath, 'utf8');

// 1. Add failedCurrentAttempt state
code = code.replace(
  /const \[totalCount, setTotalCount\] = useState\(0\);/g,
  `const [totalCount, setTotalCount] = useState(0);\n  const [failedCurrentAttempt, setFailedCurrentAttempt] = useState(false);`
);

// 2. Update handleAnswer logic
code = code.replace(
  /const handleAnswer = \(correct: boolean\) => \{[\s\S]*?\} else \{\n\s*toast\.error\("Incorrect — Try Again", \{ icon: <XCircle className="text-red-500" \/>, className: "bg-red-500\/10 border-red-500\/50 text-red-500 font-bold" \}\);\n\s*\}\n\s*\};\n/g,
  `const handleAnswer = (correct: boolean) => {
    if (isTransitioning) return;
    saveStats(correct);
    stopAllAudio();
    
    if (correct) {
      setCorrectCount(prev => prev + 1);
      setTotalCount(prev => prev + 1);
      
      const earnedReward = !failedCurrentAttempt;
      
      if (profile) {
        const today = new Date().toISOString().split('T')[0];
        let newStreak = profile.current_streak;
        let newLongest = profile.longest_streak;
        let lastDate = profile.last_practice_date;
        
        setIsTransitioning(true);
        setTimeout(() => setIsTransitioning(false), 500);

        if (mode === "performance") {
          if (lastDate !== today) {
            if (lastDate) {
              const yesterday = new Date();
              yesterday.setDate(yesterday.getDate() - 1);
              if (lastDate === yesterday.toISOString().split('T')[0]) {
                newStreak += 1;
              } else {
                newStreak = 1;
              }
            } else {
              newStreak = 1;
            }
            if (newStreak > newLongest) newLongest = newStreak;
            lastDate = today;
          }

          if (earnedReward) {
            updateProfile({ 
              gems: profile.gems + 2,
              xp: profile.xp + 4,
              current_streak: newStreak,
              longest_streak: newLongest,
              last_practice_date: lastDate
            });
          }
          
          toast.success("Correct!", { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
        } else {
          toast.success("Correct!", { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
        }
      }
      setFailedCurrentAttempt(false);
    } else {
      setFailedCurrentAttempt(true);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
      setTotalCount(prev => prev + 1);
      toast.error("Incorrect — Try Again", { icon: <XCircle className="text-red-500" />, className: "bg-red-500/10 border-red-500/50 text-red-500 font-bold" });
    }
  };
`
);

fs.writeFileSync(fullPath, code);
console.log('Patched ExerciseContainer.tsx');
