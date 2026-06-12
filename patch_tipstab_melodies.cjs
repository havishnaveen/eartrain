const fs = require('fs');

let code = fs.readFileSync('src/components/TipsTab.tsx', 'utf8');

const replacement = `type AudioSequence = {
  i: [{n: string, o: number}, {n: string, o: number}];
  m: {n: string, o: number, t: number, d?: number}[];
};

const melodies: Record<string, AudioSequence> = {
  "asc_1": { i: [{n: "E", o: 2}, {n: "F", o: 2}], m: [{n: "E", o: 2, t: 0, d: 0.5}, {n: "F", o: 2, t: 500, d: 0.5}, {n: "E", o: 2, t: 1000, d: 0.5}, {n: "F", o: 2, t: 1400, d: 0.5}] },
  "asc_2": { i: [{n: "C", o: 4}, {n: "D", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.5}, {n: "D", o: 4, t: 500, d: 0.5}, {n: "E", o: 4, t: 1000, d: 0.5}, {n: "C", o: 4, t: 1500, d: 0.5}] },
  "asc_3": { i: [{n: "A", o: 3}, {n: "C", o: 4}], m: [{n: "A", o: 3, t: 0, d: 0.5}, {n: "C", o: 4, t: 500, d: 0.8}, {n: "D", o: 4, t: 1300, d: 0.5}, {n: "E", o: 4, t: 1800, d: 1.0}] },
  "asc_4": { i: [{n: "C", o: 4}, {n: "E", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.5}, {n: "E", o: 4, t: 500, d: 0.5}, {n: "F", o: 4, t: 1000, d: 0.5}, {n: "G", o: 4, t: 1500, d: 1.5}] },
  "asc_5": { i: [{n: "C", o: 4}, {n: "F", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.5}, {n: "F", o: 4, t: 500, d: 0.8}, {n: "F", o: 4, t: 1300, d: 0.5}, {n: "F", o: 4, t: 1800, d: 0.8}] },
  "asc_7": { i: [{n: "C", o: 4}, {n: "G", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "G", o: 4, t: 800, d: 0.8}, {n: "F", o: 4, t: 1600, d: 0.3}, {n: "E", o: 4, t: 1900, d: 0.3}, {n: "D", o: 4, t: 2200, d: 0.3}, {n: "C", o: 5, t: 2500, d: 1.0}, {n: "G", o: 4, t: 3500, d: 1.0}] },
  "asc_8": { i: [{n: "E", o: 4}, {n: "C", o: 5}], m: [{n: "D", o: 4, t: 0, d: 0.3}, {n: "D#", o: 4, t: 300, d: 0.3}, {n: "E", o: 4, t: 600, d: 0.4}, {n: "C", o: 5, t: 1000, d: 0.6}, {n: "E", o: 4, t: 1600, d: 0.4}, {n: "C", o: 5, t: 2000, d: 0.6}] },
  "asc_9": { i: [{n: "C", o: 4}, {n: "A", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "A", o: 4, t: 800, d: 0.8}, {n: "F", o: 4, t: 1600, d: 1.5}] },
  "asc_10": { i: [{n: "C", o: 4}, {n: "A#", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "A#", o: 4, t: 800, d: 0.8}, {n: "G#", o: 4, t: 1600, d: 0.8}, {n: "G", o: 4, t: 2400, d: 1.5}] },
  "asc_11": { i: [{n: "C", o: 4}, {n: "B", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "B", o: 4, t: 800, d: 1.5}, {n: "A", o: 4, t: 2300, d: 0.8}, {n: "B", o: 4, t: 3100, d: 0.8}, {n: "C", o: 5, t: 3900, d: 1.5}] },
  "asc_12": { i: [{n: "C", o: 4}, {n: "C", o: 5}], m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "C", o: 5, t: 800, d: 1.5}, {n: "B", o: 4, t: 2300, d: 0.5}, {n: "G", o: 4, t: 2800, d: 0.5}, {n: "A", o: 4, t: 3300, d: 0.5}, {n: "B", o: 4, t: 3800, d: 0.5}, {n: "C", o: 5, t: 4300, d: 1.5}] },
  "asc_13": { i: [{n: "C", o: 4}, {n: "F#", o: 4}], m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "F#", o: 4, t: 800, d: 0.6}, {n: "F", o: 4, t: 1400, d: 0.4}, {n: "C", o: 4, t: 1800, d: 0.4}] },
  
  "desc_1": { i: [{n: "C", o: 5}, {n: "B", o: 4}], m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "B", o: 4, t: 800, d: 0.6}, {n: "A", o: 4, t: 1400, d: 0.6}, {n: "G", o: 4, t: 2000, d: 1.2}] },
  "desc_2": { i: [{n: "E", o: 4}, {n: "D", o: 4}], m: [{n: "E", o: 4, t: 0, d: 0.5}, {n: "D", o: 4, t: 500, d: 0.5}, {n: "C", o: 4, t: 1000, d: 0.5}, {n: "D", o: 4, t: 1500, d: 0.5}, {n: "E", o: 4, t: 2000, d: 0.5}, {n: "E", o: 4, t: 2500, d: 0.5}, {n: "E", o: 4, t: 3000, d: 1.0}] },
  "desc_3": { i: [{n: "G", o: 4}, {n: "E", o: 4}], m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "E", o: 4, t: 800, d: 1.2}, {n: "E", o: 4, t: 2000, d: 0.4}, {n: "G", o: 4, t: 2400, d: 0.4}, {n: "A", o: 4, t: 2800, d: 0.8}, {n: "G", o: 4, t: 3600, d: 0.8}] },
  "desc_4": { i: [{n: "E", o: 4}, {n: "C", o: 4}], m: [{n: "E", o: 4, t: 0, d: 1.0}, {n: "C", o: 4, t: 1000, d: 1.5}] },
  "desc_5": { i: [{n: "G", o: 4}, {n: "C", o: 4}], m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 0.8}, {n: "C", o: 5, t: 1600, d: 0.8}, {n: "A", o: 4, t: 2400, d: 0.8}, {n: "G", o: 4, t: 3200, d: 1.5}] },
  "desc_7": { i: [{n: "G", o: 4}, {n: "C", o: 4}], m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 0.8}, {n: "C", o: 5, t: 1600, d: 0.8}] },
  "desc_8": { i: [{n: "C", o: 5}, {n: "E", o: 4}], m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "E", o: 4, t: 800, d: 1.5}, {n: "E", o: 4, t: 2300, d: 0.5}, {n: "F", o: 4, t: 2800, d: 0.5}, {n: "G", o: 4, t: 3300, d: 1.5}] },
  "desc_9": { i: [{n: "C", o: 5}, {n: "D#", o: 4}], m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "D#", o: 4, t: 800, d: 1.5}] },
  "desc_10": { i: [{n: "F", o: 5}, {n: "G", o: 4}], m: [{n: "F", o: 5, t: 0, d: 0.8}, {n: "G", o: 4, t: 800, d: 1.5}, {n: "A#", o: 4, t: 2300, d: 0.8}] },
  "desc_11": { i: [{n: "C", o: 5}, {n: "C#", o: 4}], m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "C#", o: 4, t: 800, d: 1.5}] },
  "desc_12": { i: [{n: "C", o: 5}, {n: "C", o: 4}], m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 1.5}] },
  "desc_13": { i: [{n: "F#", o: 4}, {n: "C", o: 4}], m: [{n: "F#", o: 4, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 1.5}, {n: "F#", o: 4, t: 2300, d: 0.8}, {n: "C", o: 4, t: 3100, d: 1.5}] }
};

  const ascIntervals = [
    { id: 1, name: "Minor 2nd", dir: "↑ ascending", song: "Jaws Theme", desc: 'The menacing two-note motif', icon: Waves, iconColor: "text-red-700 dark:text-red-200", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
    { id: 2, name: "Major 2nd", dir: "↑ ascending", song: "Frère Jacques", desc: 'The first leap "Frè-re"', icon: Cake, iconColor: "text-orange-700 dark:text-orange-200", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 3, name: "Minor 3rd", dir: "↑ ascending", song: "Greensleeves", desc: 'The opening melody "A-las my love"', icon: Crown, iconColor: "text-amber-700 dark:text-amber-200", bg: "bg-amber-500/10 dark:bg-amber-500/30", border: "border-amber-400/30" },
    { id: 4, name: "Major 3rd", dir: "↑ ascending", song: "When the Saints", desc: '"Oh when the saints" — first leap', icon: Sun, iconColor: "text-yellow-700 dark:text-yellow-200", bg: "bg-yellow-500/10 dark:bg-yellow-500/30", border: "border-yellow-400/30" },
    { id: 5, name: "Perfect 4th", dir: "↑ ascending", song: "Here Comes the Bride", desc: 'The iconic wedding march opening', icon: Heart, iconColor: "text-orange-600 dark:text-orange-300", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 7, name: "Perfect 5th", dir: "↑ ascending", song: "Star Wars Theme", desc: 'The heroic opening jump', icon: Star, iconColor: "text-blue-600 dark:text-blue-300", bg: "bg-blue-500/10 dark:bg-blue-500/30", border: "border-blue-400/30" },
    { id: 8, name: "Minor 6th", dir: "↑ ascending", song: "The Entertainer", desc: 'The upbeat ragtime leap', icon: Music, iconColor: "text-purple-600 dark:text-purple-300", bg: "bg-purple-500/10 dark:bg-purple-500/30", border: "border-purple-400/30" },
    { id: 9, name: "Major 6th", dir: "↑ ascending", song: "NBC Chimes", desc: 'The famous three-note broadcast tone', icon: Tv, iconColor: "text-indigo-600 dark:text-indigo-300", bg: "bg-indigo-500/10 dark:bg-indigo-500/30", border: "border-indigo-400/30" },
    { id: 10, name: "Minor 7th", dir: "↑ ascending", song: "Star Trek (Original)", desc: 'The final frontier melody', icon: Star, iconColor: "text-cyan-600 dark:text-cyan-300", bg: "bg-cyan-500/10 dark:bg-cyan-500/30", border: "border-cyan-400/30" },
    { id: 11, name: "Major 7th", dir: "↑ ascending", song: "Take On Me (Chorus)", desc: 'The high "Take On Me"', icon: Heart, iconColor: "text-pink-600 dark:text-pink-300", bg: "bg-pink-500/10 dark:bg-pink-500/30", border: "border-pink-400/30" },
    { id: 12, name: "Perfect Octave", dir: "↑ ascending", song: "Over the Rainbow", desc: '"Some-where over the rainbow"', icon: Cloud, iconColor: "text-emerald-600 dark:text-emerald-300", bg: "bg-emerald-500/10 dark:bg-emerald-500/30", border: "border-emerald-400/30" },
    { id: 13, name: "Tritone", dir: "↑ ascending", song: "The Simpsons Theme", desc: '"The Simp-sons" — the opening leap', icon: Tv, iconColor: "text-red-600 dark:text-red-300", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
  ];

  const descIntervals = [
    { id: 1, name: "Minor 2nd", dir: "↓ descending", song: "Joy to the World", desc: 'First two notes "Joy to"', icon: Waves, iconColor: "text-red-700 dark:text-red-200", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
    { id: 2, name: "Major 2nd", dir: "↓ descending", song: "Mary Had a Little Lamb", desc: '"Ma-ry" first two notes', icon: Cake, iconColor: "text-orange-700 dark:text-orange-200", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 3, name: "Minor 3rd", dir: "↓ descending", song: "Hey Jude", desc: '"Hey Jude" opening', icon: Crown, iconColor: "text-amber-700 dark:text-amber-200", bg: "bg-amber-500/10 dark:bg-amber-500/30", border: "border-amber-400/30" },
    { id: 4, name: "Major 3rd", dir: "↓ descending", song: "Swing Low, Sweet Chariot", desc: '"Swing low"', icon: Sun, iconColor: "text-yellow-700 dark:text-yellow-200", bg: "bg-yellow-500/10 dark:bg-yellow-500/30", border: "border-yellow-400/30" },
    { id: 5, name: "Perfect 4th", dir: "↓ descending", song: "O Come, All Ye Faithful", desc: '"O come"', icon: Heart, iconColor: "text-orange-600 dark:text-orange-300", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 7, name: "Perfect 5th", dir: "↓ descending", song: "Flintstones Theme", desc: 'The "Yabba dabba doo" drop', icon: Star, iconColor: "text-blue-600 dark:text-blue-300", bg: "bg-blue-500/10 dark:bg-blue-500/30", border: "border-blue-400/30" },
    { id: 8, name: "Minor 6th", dir: "↓ descending", song: "Love Story Theme", desc: 'The melancholic melody drop', icon: Heart, iconColor: "text-purple-600 dark:text-purple-300", bg: "bg-purple-500/10 dark:bg-purple-500/30", border: "border-purple-400/30" },
    { id: 9, name: "Major 6th", dir: "↓ descending", song: "Nobody Knows the Trouble", desc: 'The classic spiritual opening', icon: Music, iconColor: "text-indigo-600 dark:text-indigo-300", bg: "bg-indigo-500/10 dark:bg-indigo-500/30", border: "border-indigo-400/30" },
    { id: 10, name: "Minor 7th", dir: "↓ descending", song: "Watermelon Man", desc: 'The funky jazz opening drop', icon: Star, iconColor: "text-cyan-600 dark:text-cyan-300", bg: "bg-cyan-500/10 dark:bg-cyan-500/30", border: "border-cyan-400/30" },
    { id: 11, name: "Major 7th", dir: "↓ descending", song: "I Love You (Cole Porter)", desc: 'The jazz standard opening', icon: Heart, iconColor: "text-pink-600 dark:text-pink-300", bg: "bg-pink-500/10 dark:bg-pink-500/30", border: "border-pink-400/30" },
    { id: 12, name: "Perfect Octave", dir: "↓ descending", song: "Willow Weep for Me", desc: 'The dramatic bluesy drop', icon: Cloud, iconColor: "text-emerald-600 dark:text-emerald-300", bg: "bg-emerald-500/10 dark:bg-emerald-500/30", border: "border-emerald-400/30" },
    { id: 13, name: "Tritone", dir: "↓ descending", song: "European Police Siren", desc: 'The classic high-low siren', icon: Tv, iconColor: "text-red-600 dark:text-red-300", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
  ];`

const regex = /type AudioSequence = \{[\s\S]*?\n  \];/g;
code = code.replace(regex, replacement);

fs.writeFileSync('src/components/TipsTab.tsx', code);
console.log("Patched TipsTab.tsx");
