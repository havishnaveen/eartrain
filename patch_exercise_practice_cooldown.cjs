const fs = require('fs');

let code = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

// Add isTransitioning state
if (!code.includes("isTransitioning")) {
  code = code.replace(
    `  const [showHint, setShowHint] = useState(false);`,
    `  const [showHint, setShowHint] = useState(false);\n  const [isTransitioning, setIsTransitioning] = useState(false);`
  );
}

// Wrap handleNoteClick
code = code.replace(
  `  const handleNoteClick = (note: string) => {
    if (correctCount >= total) {
      return;
    }`,
  `  const handleNoteClick = (note: string) => {
    if (correctCount >= total || isTransitioning) {
      return;
    }`
);

// Practice Mode Logic & Cooldown
code = code.replace(
  `        if (mode === "performance" && lastDate !== today) {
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

        updateProfile({ 
          gems: profile.gems + 2,
          xp: profile.xp + xpGainFixed,
          current_streak: newStreak,
          longest_streak: newLongest,
          last_practice_date: lastDate
        });
        toast.success(mode === "performance" ? \`Correct! +4 XP & +2 Gems\` : "Correct! +2 Gems", { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
      }
    } else {
      setTotalCount(prev => prev + 1);
      const xpLossFixed = mode === "performance" ? 2 : 0;
      if (profile) updateProfile({ gems: profile.gems + 1, xp: profile.xp + xpLossFixed });
      toast.error(mode === "performance" ? "Incorrect — Try Again (+2 XP & +1 Gem)" : "Incorrect — Try Again (+1 Gem for trying)", { icon: <XCircle className="text-red-500" />, className: "bg-red-500/10 border-red-500/50 text-red-500 font-bold" });
    }`,
  `        setIsTransitioning(true);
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

          updateProfile({ 
            gems: profile.gems + 2,
            xp: profile.xp + 4,
            current_streak: newStreak,
            longest_streak: newLongest,
            last_practice_date: lastDate
          });
          toast.success(\`Correct! +4 XP & +2 Gems\`, { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
        } else {
          toast.success("Correct!", { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
        }
      }
    } else {
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
      setTotalCount(prev => prev + 1);
      if (mode === "performance") {
        if (profile) updateProfile({ xp: profile.xp + 2 });
        toast.error("Incorrect — Try Again (+2 XP for trying)", { icon: <XCircle className="text-red-500" />, className: "bg-red-500/10 border-red-500/50 text-red-500 font-bold" });
      } else {
        toast.error("Incorrect — Try Again", { icon: <XCircle className="text-red-500" />, className: "bg-red-500/10 border-red-500/50 text-red-500 font-bold" });
      }
    }`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', code);
console.log("Patched ExerciseContainer Cooldowns and Practice Logic");
