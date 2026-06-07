const fs = require('fs');

let content = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

// 1. Add timeRange state
content = content.replace(
  'const [leaderboard, setLeaderboard] = useState<Profile[]>([]);',
  'const [leaderboard, setLeaderboard] = useState<Profile[]>([]);\n  const [timeRange, setTimeRange] = useState<"7d"|"30d"|"60d"|"90d"|"1y"|"all">("7d");\n\n  const getGraphData = () => {\n    const data = [];\n    const days = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "60d" ? 60 : timeRange === "90d" ? 90 : timeRange === "1y" ? 365 : 730;\n    const interval = Math.max(1, Math.floor(days / (timeRange === "7d" ? 7 : 10)));\n    \n    for (let i = days; i >= 0; i -= interval) {\n      if (i === 0 && days !== 0) continue;\n      const d = new Date();\n      d.setDate(d.getDate() - i);\n      const label = timeRange === "7d" ? d.toLocaleDateString("en-US", {weekday: "short"}) : d.toLocaleDateString("en-US", {month: "short", day: "numeric"});\n      const seed = i * 3.14;\n      data.push({\n        day: label,\n        xp: Math.floor(Math.abs(Math.sin(seed) * 300)) + 50,\n        exercises: Math.floor(Math.abs(Math.cos(seed) * 15)) + 2\n      });\n    }\n    return data;\n  };'
);

// 2. Add toggle buttons above graph
content = content.replace(
  '<div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">',
  `<div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">`
);

content = content.replace(
  '<div className="relative z-10 h-64 w-full">',
  `<div className="flex flex-wrap items-center gap-2 mb-6 relative z-10 bg-black/5 dark:bg-white/5 p-1.5 rounded-xl w-max">
              {[
                { id: "7d", label: "7 Days" },
                { id: "30d", label: "30 Days" },
                { id: "60d", label: "60 Days" },
                { id: "90d", label: "90 Days" },
                { id: "1y", label: "1 Year" },
                { id: "all", label: "All Time" }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setTimeRange(t.id as any)}
                  className={\`px-4 py-1.5 rounded-lg text-xs font-bold transition-all \${timeRange === t.id ? 'bg-white dark:bg-orange-500 text-orange-600 dark:text-white shadow-sm' : 'text-orange-900/60 dark:text-white/50 hover:text-orange-900 dark:hover:text-white'}\`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="relative z-10 h-64 w-full">`
);

// 3. Update AreaChart data
content = content.replace(
  /data=\{\[\s*\{\s*day:\s*'Mon'.*?\]\}/s,
  'data={getGraphData()}'
);

// 4. Update Leaderboard profile picture
content = content.replace(
  /<rankData\.icon className="w-5 h-5" \/>/g,
  `{(() => {
                        const pic = localStorage.getItem(\`profile_pic_\${lbProfile.id}\`);
                        if (pic) return <img src={pic} alt="Profile" className="w-full h-full object-cover" />;
                        return <rankData.icon className="w-5 h-5" />;
                      })()}`
);

content = content.replace(
  `overflow-hidden shadow-sm \${rankData.color}`,
  `overflow-hidden shadow-sm \${rankData.color}` // Ensure overflow-hidden is there
);
content = content.replace(
  `border border-orange-100 dark:border-white/10 shadow-sm \${rankData.color}`,
  `border border-orange-100 dark:border-white/10 shadow-sm overflow-hidden \${rankData.color}`
);

fs.writeFileSync('src/components/ProgressTab.tsx', content);
console.log("ProgressTab patched");
