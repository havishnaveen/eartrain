const fs = require('fs');

// 1. Progress Tab: Graph dates and Bar colors
let progress = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');
progress = progress.replace(
  'const interval = Math.max(1, Math.floor(days / (timeRange === "7d" ? 7 : 10)));',
  `const interval = Math.max(1, Math.floor(days / (timeRange === "7d" ? 7 : 10)));
    const userCreatedAt = profile?.created_at ? new Date(profile.created_at).getTime() : new Date().getTime() - 86400000;`
);
progress = progress.replace(
  'const d = new Date();\n      d.setDate(d.getDate() - i);',
  'const d = new Date();\n      d.setDate(d.getDate() - i);\n      if (d.getTime() < userCreatedAt - 86400000) continue;'
);
progress = progress.replace(
  'bg-orange-100 dark:bg-black/40 border border-orange-200 dark:border-orange-950 rounded-full',
  'bg-orange-950/20 dark:bg-black/80 border border-orange-900/30 dark:border-black rounded-full'
);
fs.writeFileSync('src/components/ProgressTab.tsx', progress);

// 2. Tips Tab: Note durations and accurate notes
let tips = fs.readFileSync('src/components/TipsTab.tsx', 'utf8');
tips = tips.replace(
  '"asc_1": [{n: "C", o: 3, t: 0}, {n: "Db", o: 3, t: 500}, {n: "C", o: 3, t: 1000}, {n: "Db", o: 3, t: 1500}, {n: "C", o: 3, t: 1800}, {n: "Db", o: 3, t: 2100}],',
  '"asc_1": [{n: "E", o: 2, t: 0}, {n: "F", o: 2, t: 500}, {n: "E", o: 2, t: 1000}, {n: "F", o: 2, t: 1500}, {n: "E", o: 2, t: 1800}, {n: "F", o: 2, t: 2100}],'
);
tips = tips.replace(
  'melody.forEach(note => {\n      playNote(note.n, note.o, 1.5, 1, offset + note.t);\n    });',
  'melody.forEach(note => {\n      playNote(note.n, note.o, 0.5, 1, offset + note.t);\n    });'
);

// Joy to the world should be descending major scale, so it goes C, B, A, G. The first interval is a descending minor 2nd from C to B. But it's actually C5, B4, A4...
// Mary had a little lamb: M2: E, D, C, D, E. Correct.
// Hey Jude: m3: C5, A4, A4.
tips = tips.replace(
  '"desc_3": [{n: "C", o: 5, t: 0}, {n: "A", o: 4, t: 800}],',
  '"desc_3": [{n: "C", o: 5, t: 0}, {n: "A", o: 4, t: 500}, {n: "A", o: 4, t: 1000}],'
);

fs.writeFileSync('src/components/TipsTab.tsx', tips);
console.log("Fixes applied");
