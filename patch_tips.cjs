const fs = require('fs');

let code = fs.readFileSync('src/components/TipsTab.tsx', 'utf8');

// 1. Update Happy Birthday context
code = code.replace(
  `{ id: 2, name: "Major 2nd", dir: "↑ ascending", song: "Frère Jacques", desc: 'The first leap "Frè-re"'`,
  `{ id: 2, name: "Major 2nd", dir: "↑ ascending", song: "Happy Birthday", desc: 'The first leap "Hap-py Birth..."'`
);

// Update asc_2 to Happy Birthday melody
code = code.replace(
  `"asc_2": { i: [{n: "C", o: 4}, {n: "D", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.5}, {n: "D", o: 4, t: 500, d: 0.5}, {n: "E", o: 4, t: 1000, d: 0.5}, {n: "C", o: 4, t: 1500, d: 0.5}] },`,
  `"asc_2": { i: [{n: "C", o: 4}, {n: "D", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.3}, {n: "C", o: 4, t: 300, d: 0.3}, {n: "D", o: 4, t: 600, d: 0.6}, {n: "C", o: 4, t: 1200, d: 0.6}, {n: "F", o: 4, t: 1800, d: 0.6}, {n: "E", o: 4, t: 2400, d: 1.0}] },`
);

// 2. Speed up rhythm logic
code = code.replace(
  `    playNote(seq.i[0].n, seq.i[0].o, 1.0, 1, 0);
    playNote(seq.i[1].n, seq.i[1].o, 1.0, 1, 1000);
    
    // Pause 1 second, then play the full melody excerpt
    const offset = 3000;`,
  `    playNote(seq.i[0].n, seq.i[0].o, 0.8, 1, 0);
    playNote(seq.i[1].n, seq.i[1].o, 0.8, 1, 600);
    
    const offset = 1800;`
);

// Speed up ALL melodies by multiplying t and d by 0.6
// We will write a regex replacer for the melodies block
const melodiesRegex = /const melodies: Record<string, AudioSequence> = \{([\s\S]*?)\};\n\n  const ascIntervals/;
const match = code.match(melodiesRegex);
if (match) {
  let melodiesStr = match[1];
  melodiesStr = melodiesStr.replace(/t: (\d+)/g, (match, p1) => `t: Math.floor(${p1} * 0.65)`);
  code = code.replace(match[1], melodiesStr);
}

fs.writeFileSync('src/components/TipsTab.tsx', code);
console.log("Patched TipsTab rhythms and songs");
