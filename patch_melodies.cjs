const fs = require('fs');

let content = fs.readFileSync('src/components/TipsTab.tsx', 'utf8');

const regex = /const melodies: Record<string, \{n: string, o: number, t: number\}\[]> = \{[\s\S]*?\};\n/;

const newMelodies = `
type AudioSequence = {
  i: [{n: string, o: number}, {n: string, o: number}]; // interval
  m: {n: string, o: number, t: number, d?: number}[]; // melody with optional custom duration
};

const melodies: Record<string, AudioSequence> = {
  "asc_1": {
    i: [{n: "E", o: 3}, {n: "F", o: 3}],
    m: [{n: "E", o: 3, t: 0, d: 0.5}, {n: "F", o: 3, t: 500, d: 0.5}, {n: "E", o: 3, t: 1000, d: 0.5}, {n: "F", o: 3, t: 1400, d: 0.5}, {n: "E", o: 3, t: 1700, d: 0.4}, {n: "F", o: 3, t: 1900, d: 0.4}, {n: "E", o: 3, t: 2100, d: 0.4}, {n: "F", o: 3, t: 2300, d: 0.4}]
  },
  "asc_2": {
    i: [{n: "C", o: 4}, {n: "D", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.3}, {n: "C", o: 4, t: 300, d: 0.3}, {n: "D", o: 4, t: 600, d: 0.6}, {n: "C", o: 4, t: 1200, d: 0.6}, {n: "F", o: 4, t: 1800, d: 0.6}, {n: "E", o: 4, t: 2400, d: 1.0}]
  },
  "asc_3": {
    i: [{n: "A", o: 3}, {n: "C", o: 4}],
    m: [{n: "A", o: 3, t: 0, d: 0.4}, {n: "C", o: 4, t: 400, d: 0.8}, {n: "D", o: 4, t: 1200, d: 0.4}, {n: "E", o: 4, t: 1600, d: 0.8}, {n: "F", o: 4, t: 2400, d: 0.4}, {n: "E", o: 4, t: 2800, d: 0.8}]
  },
  "asc_4": {
    i: [{n: "C", o: 4}, {n: "E", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.4}, {n: "E", o: 4, t: 400, d: 0.4}, {n: "F", o: 4, t: 800, d: 0.4}, {n: "G", o: 4, t: 1200, d: 1.5}, {n: "C", o: 4, t: 2700, d: 0.4}, {n: "E", o: 4, t: 3100, d: 0.4}, {n: "F", o: 4, t: 3500, d: 0.4}, {n: "G", o: 4, t: 3900, d: 1.5}]
  },
  "asc_5": {
    i: [{n: "C", o: 4}, {n: "F", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "F", o: 4, t: 800, d: 0.8}, {n: "F", o: 4, t: 1600, d: 0.4}, {n: "F", o: 4, t: 2000, d: 0.8}]
  },
  "asc_6": {
    i: [{n: "C", o: 4}, {n: "F#", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "F#", o: 4, t: 800, d: 0.6}, {n: "G", o: 4, t: 1400, d: 1.0}]
  },
  "desc_1": {
    i: [{n: "C", o: 5}, {n: "B", o: 4}],
    m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "B", o: 4, t: 800, d: 0.6}, {n: "A", o: 4, t: 1400, d: 0.6}, {n: "G", o: 4, t: 2000, d: 1.2}]
  },
  "desc_2": {
    i: [{n: "E", o: 4}, {n: "D", o: 4}],
    m: [{n: "E", o: 4, t: 0, d: 0.4}, {n: "D", o: 4, t: 400, d: 0.4}, {n: "C", o: 4, t: 800, d: 0.4}, {n: "D", o: 4, t: 1200, d: 0.4}, {n: "E", o: 4, t: 1600, d: 0.4}, {n: "E", o: 4, t: 2000, d: 0.4}, {n: "E", o: 4, t: 2400, d: 0.8}]
  },
  "desc_3": {
    i: [{n: "G", o: 4}, {n: "E", o: 4}],
    m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "E", o: 4, t: 800, d: 1.2}, {n: "E", o: 4, t: 2000, d: 0.4}, {n: "G", o: 4, t: 2400, d: 0.4}, {n: "A", o: 4, t: 2800, d: 0.8}, {n: "G", o: 4, t: 3600, d: 0.8}]
  },
  "desc_4": {
    i: [{n: "E", o: 4}, {n: "C", o: 4}],
    m: [{n: "E", o: 4, t: 0, d: 1.0}, {n: "C", o: 4, t: 1000, d: 1.5}]
  },
  "desc_5": {
    i: [{n: "G", o: 4}, {n: "D", o: 4}],
    m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "G", o: 4, t: 800, d: 0.4}, {n: "D", o: 4, t: 1200, d: 0.8}, {n: "G", o: 4, t: 2000, d: 0.4}, {n: "A", o: 4, t: 2400, d: 0.8}, {n: "D", o: 4, t: 3200, d: 0.8}]
  },
  "desc_6": {
    i: [{n: "F", o: 4}, {n: "B", o: 3}],
    m: [{n: "F", o: 4, t: 0, d: 0.6}, {n: "B", o: 3, t: 600, d: 0.6}, {n: "F", o: 4, t: 1200, d: 0.6}, {n: "B", o: 3, t: 1800, d: 0.6}]
  }
};
`;

content = content.replace(regex, newMelodies);

const playReplacement = `
    const seq = melodies[key];
    if (!seq) return;
    
    // Play the pure interval first
    playNote(seq.i[0].n, seq.i[0].o, 1.0, 1, 0);
    playNote(seq.i[1].n, seq.i[1].o, 1.0, 1, 1000);
    
    // Pause 1 second, then play the full melody excerpt
    const offset = 3000;
    seq.m.forEach(note => {
      playNote(note.n, note.o, note.d || 0.5, 1, offset + note.t);
    });
    
    // Reset active audio state after sequence finishes
    const totalTime = offset + Math.max(...seq.m.map(n => n.t)) + 1500;`;

const oldPlayBody = `
    const melody = melodies[key];
    if (!melody || melody.length < 2) return;
    
    // Play the pure interval first (base and target)
    playNote(melody[0].n, melody[0].o, 1.5, 1, 0);
    playNote(melody[1].n, melody[1].o, 1.5, 1, 1000);
    
    // Pause 1 second, then play the full melody excerpt
    const offset = 3000;
    melody.forEach(note => {
      playNote(note.n, note.o, 0.5, 1, offset + note.t);
    });
    
    // Reset active audio state after sequence finishes
    const totalTime = offset + Math.max(...melody.map(n => n.t)) + 1500;`;

content = content.replace(oldPlayBody, playReplacement);

fs.writeFileSync('src/components/TipsTab.tsx', content);
console.log("TipsTab melodies patched");
