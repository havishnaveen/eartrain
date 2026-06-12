const fs = require('fs');

let code = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

code = code.replace(
  `        updateProfile({ 
          gems: profile.gems + 2,
          xp: profile.xp + xpGain
        });
        toast.success(mode === "performance" ? \`Correct! +15 XP & +2 Gems\` : "Correct! +2 Gems", { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
      }
    } else {
      setTotalCount(prev => prev + 1);
      if (profile) updateProfile({ gems: profile.gems + 1 });
      toast.error("Incorrect — Try Again (+1 Gem for trying)", { icon: <XCircle className="text-red-500" />, className: "bg-red-500/10 border-red-500/50 text-red-500 font-bold" });
    }`,
  `        const xpGainFixed = mode === "performance" ? 4 : 0;
        
        const today = new Date().toISOString().split('T')[0];
        let newStreak = profile.current_streak;
        let newLongest = profile.longest_streak;
        let lastDate = profile.last_practice_date;
        
        if (mode === "performance" && lastDate !== today) {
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
    }`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', code);
console.log("Patched ExerciseContainer XP and Streak");
