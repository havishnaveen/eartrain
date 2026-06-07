const fs = require('fs');

let content = fs.readFileSync('src/components/TipsTab.tsx', 'utf8');

// 1. Add to ascIntervals array
content = content.replace(
  '{ id: "asc_6", name: "Tritone", song: "The Simpsons" }',
  `{ id: "asc_6", name: "Tritone", song: "The Simpsons" },
    { id: "asc_7", name: "Perfect 5th", song: "Star Wars Theme" },
    { id: "asc_8", name: "Minor 6th", song: "The Entertainer" },
    { id: "asc_9", name: "Major 6th", song: "NBC Chimes" },
    { id: "asc_10", name: "Minor 7th", song: "Star Trek (Original)" },
    { id: "asc_11", name: "Major 7th", song: "Take On Me (Chorus)" },
    { id: "asc_12", name: "Perfect Octave", song: "Over the Rainbow" }`
);

// 2. Add to descIntervals array
content = content.replace(
  '{ id: "desc_6", name: "Tritone", song: "European Police Siren" }',
  `{ id: "desc_6", name: "Tritone", song: "European Police Siren" },
    { id: "desc_7", name: "Perfect 5th", song: "Flintstones Theme" },
    { id: "desc_8", name: "Minor 6th", song: "Love Story Theme" },
    { id: "desc_9", name: "Major 6th", song: "Nobody Knows the Trouble" },
    { id: "desc_10", name: "Minor 7th", song: "Watermelon Man" },
    { id: "desc_11", name: "Major 7th", song: "I Love You (Cole Porter)" },
    { id: "desc_12", name: "Perfect Octave", song: "Willow Weep for Me" }`
);

// 3. Add sequences to melodies object
const extraMelodies = `  "asc_7": {
    i: [{n: "C", o: 4}, {n: "G", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 1.0}, {n: "G", o: 4, t: 1000, d: 1.0}, {n: "F", o: 4, t: 2000, d: 0.3}, {n: "E", o: 4, t: 2300, d: 0.3}, {n: "D", o: 4, t: 2600, d: 0.3}, {n: "C", o: 5, t: 2900, d: 1.0}, {n: "G", o: 4, t: 3900, d: 1.0}]
  },
  "asc_8": {
    i: [{n: "E", o: 4}, {n: "C", o: 5}],
    m: [{n: "D", o: 4, t: 0, d: 0.3}, {n: "D#", o: 4, t: 300, d: 0.3}, {n: "E", o: 4, t: 600, d: 0.3}, {n: "C", o: 5, t: 900, d: 1.0}, {n: "E", o: 4, t: 1900, d: 0.3}, {n: "C", o: 5, t: 2200, d: 1.0}]
  },
  "asc_9": {
    i: [{n: "C", o: 4}, {n: "A", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "A", o: 4, t: 800, d: 0.8}, {n: "F", o: 4, t: 1600, d: 1.5}]
  },
  "asc_10": {
    i: [{n: "C", o: 4}, {n: "A#", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 1.0}, {n: "F", o: 4, t: 1000, d: 1.0}, {n: "A#", o: 4, t: 2000, d: 1.0}, {n: "G#", o: 4, t: 3000, d: 1.0}]
  },
  "asc_11": {
    i: [{n: "A", o: 3}, {n: "G#", o: 4}],
    m: [{n: "A", o: 3, t: 0, d: 0.8}, {n: "G#", o: 4, t: 800, d: 0.8}, {n: "E", o: 4, t: 1600, d: 0.8}, {n: "F#", o: 4, t: 2400, d: 1.5}]
  },
  "asc_12": {
    i: [{n: "C", o: 4}, {n: "C", o: 5}],
    m: [{n: "C", o: 4, t: 0, d: 1.0}, {n: "C", o: 5, t: 1000, d: 1.0}, {n: "B", o: 4, t: 2000, d: 0.5}, {n: "G", o: 4, t: 2500, d: 0.5}, {n: "A", o: 4, t: 3000, d: 0.5}, {n: "B", o: 4, t: 3500, d: 0.5}, {n: "C", o: 5, t: 4000, d: 1.0}]
  },
  "desc_7": {
    i: [{n: "G", o: 4}, {n: "C", o: 4}],
    m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 0.8}, {n: "C", o: 5, t: 1600, d: 0.8}, {n: "A", o: 4, t: 2400, d: 0.4}, {n: "G", o: 4, t: 2800, d: 0.8}]
  },
  "desc_8": {
    i: [{n: "C", o: 5}, {n: "E", o: 4}],
    m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "E", o: 4, t: 800, d: 0.8}, {n: "F", o: 4, t: 1600, d: 0.4}, {n: "G", o: 4, t: 2000, d: 0.4}, {n: "A", o: 4, t: 2400, d: 0.4}, {n: "G", o: 4, t: 2800, d: 0.8}]
  },
  "desc_9": {
    i: [{n: "A", o: 4}, {n: "C", o: 4}],
    m: [{n: "A", o: 4, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 1.0}, {n: "D", o: 4, t: 1800, d: 0.4}, {n: "E", o: 4, t: 2200, d: 0.8}]
  },
  "desc_10": {
    i: [{n: "A#", o: 4}, {n: "C", o: 4}],
    m: [{n: "A#", o: 4, t: 0, d: 0.6}, {n: "C", o: 4, t: 600, d: 0.6}, {n: "D", o: 4, t: 1200, d: 0.4}, {n: "D#", o: 4, t: 1600, d: 0.8}]
  },
  "desc_11": {
    i: [{n: "C", o: 5}, {n: "C#", o: 4}],
    m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "C#", o: 4, t: 800, d: 0.8}, {n: "D#", o: 4, t: 1600, d: 0.8}, {n: "C", o: 5, t: 2400, d: 1.5}]
  },
  "desc_12": {
    i: [{n: "C", o: 5}, {n: "C", o: 4}],
    m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "C", o: 4, t: 800, d: 0.8}, {n: "E", o: 4, t: 1600, d: 0.4}, {n: "G", o: 4, t: 2000, d: 0.4}, {n: "A", o: 4, t: 2400, d: 0.8}]
  },
};`;

content = content.replace('};\n\nconst TipsTab', extraMelodies + '\n\nconst TipsTab');

fs.writeFileSync('src/components/TipsTab.tsx', content);
console.log("Added rest of intervals");
