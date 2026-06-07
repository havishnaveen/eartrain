const fs = require('fs');

let content = fs.readFileSync('src/components/TipsTab.tsx', 'utf8');

// 1. Add imports
content = content.replace(
  'import { useState } from "react";',
  'import { useState, useEffect } from "react";\nimport { playNote, stopAllAudio, initAudio } from "@/lib/audio";'
);

// 2. Add sequence data and playSequence function
const sequenceData = `
const melodies: Record<string, {n: string, o: number, t: number}[]> = {
  "asc_1": [{n: "C", o: 3, t: 0}, {n: "Db", o: 3, t: 500}, {n: "C", o: 3, t: 1000}, {n: "Db", o: 3, t: 1500}, {n: "C", o: 3, t: 1800}, {n: "Db", o: 3, t: 2100}],
  "asc_2": [{n: "C", o: 4, t: 0}, {n: "C", o: 4, t: 400}, {n: "D", o: 4, t: 800}, {n: "C", o: 4, t: 1600}],
  "asc_3": [{n: "A", o: 3, t: 0}, {n: "C", o: 4, t: 500}, {n: "D", o: 4, t: 1000}, {n: "E", o: 4, t: 1500}],
  "asc_4": [{n: "C", o: 4, t: 0}, {n: "E", o: 4, t: 400}, {n: "F", o: 4, t: 800}, {n: "G", o: 4, t: 1200}],
  "asc_5": [{n: "C", o: 4, t: 0}, {n: "F", o: 4, t: 600}, {n: "F", o: 4, t: 1200}, {n: "F", o: 4, t: 1800}],
  "asc_6": [{n: "C", o: 4, t: 0}, {n: "F#", o: 4, t: 600}, {n: "G", o: 4, t: 1200}],
  "desc_1": [{n: "C", o: 5, t: 0}, {n: "B", o: 4, t: 600}, {n: "A", o: 4, t: 1200}],
  "desc_2": [{n: "E", o: 4, t: 0}, {n: "D", o: 4, t: 400}, {n: "C", o: 4, t: 800}, {n: "D", o: 4, t: 1200}, {n: "E", o: 4, t: 1600}],
  "desc_3": [{n: "C", o: 5, t: 0}, {n: "A", o: 4, t: 800}],
  "desc_4": [{n: "E", o: 4, t: 0}, {n: "C", o: 4, t: 800}],
  "desc_5": [{n: "G", o: 4, t: 0}, {n: "D", o: 4, t: 800}, {n: "G", o: 4, t: 1600}],
  "desc_6": [{n: "F", o: 4, t: 0}, {n: "B", o: 3, t: 800}, {n: "F", o: 4, t: 1600}, {n: "B", o: 3, t: 2400}],
};
`;

content = content.replace(
  'const [intervalDir, setIntervalDir] = useState<"asc" | "desc">("asc");',
  `const [intervalDir, setIntervalDir] = useState<"asc" | "desc">("asc");
  const [activeAudio, setActiveAudio] = useState<string | null>(null);

  useEffect(() => {
    return () => { stopAllAudio(); };
  }, []);

  const handlePlaySequence = (dir: string, id: number) => {
    const key = \`\${dir}_\${id}\`;
    if (activeAudio === key) {
      stopAllAudio();
      setActiveAudio(null);
      return;
    }
    
    stopAllAudio();
    initAudio();
    setActiveAudio(key);
    
    const melody = melodies[key];
    if (!melody || melody.length < 2) return;
    
    // Play the pure interval first (base and target)
    playNote(melody[0].n, melody[0].o, 1.5, 1, 0);
    playNote(melody[1].n, melody[1].o, 1.5, 1, 1000);
    
    // Pause 1 second, then play the full melody excerpt
    const offset = 3000;
    melody.forEach(note => {
      playNote(note.n, note.o, 1.5, 1, offset + note.t);
    });
    
    // Reset active audio state after sequence finishes
    const totalTime = offset + Math.max(...melody.map(n => n.t)) + 1500;
    setTimeout(() => {
      setActiveAudio(prev => prev === key ? null : prev);
    }, totalTime);
  };
${sequenceData}`
);

// 3. Update onClick for the interval card
content = content.replace(
  /className=\{`flex items-center p-5 rounded-2xl border \$\{inv\.border\} bg-white\/40 dark:bg-black\/20 hover:bg-white\/60 dark:hover:bg-black\/30 transition-all cursor-pointer shadow-sm`\}/g,
  `className={\`flex items-center p-5 rounded-2xl border \${inv.border} \${activeAudio === \`\${intervalDir}_\${inv.id}\` ? 'bg-orange-500/10 border-orange-500/50 scale-[1.02]' : 'bg-white/40 dark:bg-black/20 hover:bg-white/60 dark:hover:bg-black/30'} transition-all cursor-pointer shadow-sm\`}\n                  onClick={() => handlePlaySequence(intervalDir, inv.id)}`
);

// Fix the active styling for the icon background too
content = content.replace(
  /<div className=\{`w-14 h-14 rounded-xl flex items-center justify-center mr-6 \$\{inv\.bg\}`\}>/g,
  `<div className={\`w-14 h-14 rounded-xl flex items-center justify-center mr-6 transition-all \${activeAudio === \`\${intervalDir}_\${inv.id}\` ? 'bg-orange-500 text-white animate-pulse' : inv.bg}\`}>`
);

fs.writeFileSync('src/components/TipsTab.tsx', content);
console.log("TipsTab patched successfully");
