const fs = require('fs');
let code = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

if (!code.includes('activeGraph')) {
  code = code.replace(
    `const [timeRange, setTimeRange] = useState<"7d"|"30d"|"60d"|"90d"|"1y"|"all">("7d");`,
    `const [timeRange, setTimeRange] = useState<"7d"|"30d"|"60d"|"90d"|"1y"|"all">("7d");
  const [activeGraph, setActiveGraph] = useState<"xp" | "exercises">("xp");`
  );
}

// Add h-fit to Leaderboard Card to prevent it from stretching to fill the grid cell
code = code.replace(
  `{/* Leaderboard Card */}
        <Card className="p-8 relative overflow-hidden shadow-2xl border border-orange-200 dark:border-amber-500/20 transition-all duration-300 flex flex-col">`,
  `{/* Leaderboard Card */}
        <Card className="p-8 relative overflow-hidden shadow-2xl border border-orange-200 dark:border-amber-500/20 transition-all duration-300 flex flex-col h-fit">`
);

// Add the Toggle Button
code = code.replace(
  `            <div className="flex flex-wrap items-center gap-2 mb-6 relative z-10 bg-black/5 dark:bg-white/5 p-1.5 rounded-xl w-max">`,
  `            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 relative z-10">
              <div className="flex flex-wrap items-center gap-2 bg-black/5 dark:bg-white/5 p-1.5 rounded-xl w-max">`
);

code = code.replace(
  `                </button>
              ))}
            </div>`,
  `                </button>
              ))}
            </div>
            
            <div className="flex bg-black/5 dark:bg-white/5 p-1.5 rounded-xl w-max">
              <button 
                onClick={() => setActiveGraph("xp")} 
                className={\`px-4 py-1.5 rounded-lg text-xs font-bold transition-all \${activeGraph === "xp" ? 'bg-orange-500 text-white shadow-sm' : 'text-orange-900/60 dark:text-white/50 hover:text-orange-900 dark:hover:text-white'}\`}
              >
                XP Gained
              </button>
              <button 
                onClick={() => setActiveGraph("exercises")} 
                className={\`px-4 py-1.5 rounded-lg text-xs font-bold transition-all \${activeGraph === "exercises" ? 'bg-amber-500 text-white shadow-sm' : 'text-orange-900/60 dark:text-white/50 hover:text-orange-900 dark:hover:text-white'}\`}
              >
                Exercises
              </button>
            </div>
            </div>`
);

// Update Recharts Area elements for solid/dotted logic
code = code.replace(
  `<Area yAxisId="left" type="monotone" dataKey="xp" name="Total XP Gained" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" />
                  <Area yAxisId="right" type="monotone" dataKey="exercises" name="Exercises Completed" stroke="#fbbf24" strokeWidth={3} fillOpacity={1} fill="url(#colorEx)" />`,
  `<Area yAxisId="left" type="monotone" dataKey="xp" name="Total XP Gained" stroke="#f97316" strokeWidth={activeGraph === 'xp' ? 4 : 2} strokeDasharray={activeGraph === 'xp' ? "0" : "5 5"} fillOpacity={activeGraph === 'xp' ? 1 : 0.2} fill="url(#colorXp)" />
                  <Area yAxisId="right" type="monotone" dataKey="exercises" name="Exercises Completed" stroke="#fbbf24" strokeWidth={activeGraph === 'exercises' ? 4 : 2} strokeDasharray={activeGraph === 'exercises' ? "0" : "5 5"} fillOpacity={activeGraph === 'exercises' ? 1 : 0.2} fill="url(#colorEx)" />`
);

fs.writeFileSync('src/components/ProgressTab.tsx', code);
console.log("Patched ProgressTab.tsx");
