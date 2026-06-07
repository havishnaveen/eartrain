const fs = require('fs');

let prog = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

const fetchLogic = `    const fetchLeaderboard = async () => {
      const isMock = import.meta.env.VITE_SUPABASE_URL === undefined || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co';
      if (isMock) {
        // If mock, just show the user and a fake bot
        setLeaderboard([
          profile,
          { id: "mock-bot-1", display_name: "EarTrainingBot", xp: profile.xp > 20 ? profile.xp - 15 : 5, level: 1, current_streak: 2, gems: 0, streak_freezes: 0 } as any
        ].sort((a, b) => b.xp - a.xp));
        return;
      }

      try {
        const { data, error } = await supabase.from('profiles').select('*').order('xp', { ascending: false }).limit(10);
        if (data && data.length > 0 && !error) {
          setLeaderboard(data as Profile[]);
        } else {
          setLeaderboard([profile]); // Only show current user if no other data
        }
      } catch (e) {
        setLeaderboard([profile]);
      }
    };`;

prog = prog.replace(/const fetchLeaderboard = async \(\) => \{[\s\S]*?\} catch \(e\) \{\n        setLeaderboard\(\[profile\]\);\n      \}\n    \};/, fetchLogic);

fs.writeFileSync('src/components/ProgressTab.tsx', prog);
console.log("Patched leaderboard");
