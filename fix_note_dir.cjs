const fs = require('fs');

let content = fs.readFileSync('src/components/lessons/NoteDirectionLesson.tsx', 'utf8');

const generateFunc = `  const currentSequence = useRef<SequenceEvent[]>([]);

  const generateQuiz = () => {
      const isUp = Math.random() > 0.5;
      targetDirection.current = isUp ? "UP" : "DOWN";
      
      const startOctave = Math.random() > 0.5 ? 3 : 4;
      const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
      let idx = Math.floor(Math.random() * 5); // 0 to 4 so we can go up
      if (!isUp) idx = Math.floor(Math.random() * 5) + 2; // 2 to 6 so we can go down
      
      const events: SequenceEvent[] = [
        { notes: [{ note: notes[idx], octave: startOctave }], duration: 1, gapAfter: 0 },
        { notes: [{ note: notes[isUp ? idx + 1 : idx - 1], octave: startOctave }], duration: 1, gapAfter: 0 },
        { notes: [{ note: notes[isUp ? idx + 2 : idx - 2], octave: startOctave }], duration: 1, gapAfter: 0.5 }
      ];
      currentSequence.current = events;
  };

  const playTryIt = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setQuizStatus("playing");
    
    if (currentSequence.current.length === 0) {
      generateQuiz();
    }
    
    // Hide keyboard highlights during the test!
    await playSequenceWithUI(currentSequence.current, () => {}); `;

const playTryItMatch = /const currentSequence = useRef<SequenceEvent\[\]>\(\[\]\);[\s\S]*?await playSequenceWithUI\(currentSequence\.current, \(\) => \{\}\); /;
content = content.replace(playTryItMatch, generateFunc);

content = content.replace(/setTimeout\(\(\) => \{\n\s*setQuizStatus\("idle"\);\n\s*\}, 1500\);/g, `setTimeout(() => {
        generateQuiz();
        setQuizStatus("idle");
      }, 1500);`);

fs.writeFileSync('src/components/lessons/NoteDirectionLesson.tsx', content);

