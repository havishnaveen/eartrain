const fs = require('fs');

let content = fs.readFileSync('src/components/lessons/NoteDirectionLesson.tsx', 'utf8');

const generateTryIt = /const playTryIt = async \(\) => \{[\s\S]*?const events: SequenceEvent\[\] = targetDirection\.current === "UP"[\s\S]*?\} ?\);/;

const newGenerateTryIt = `const currentSequence = useRef<SequenceEvent[]>([]);

  const playTryIt = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setQuizStatus("playing");
    
    if (currentSequence.current.length === 0 || quizStatus === "correct") {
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
    }
    
    // Hide keyboard highlights during the test!
    await playSequenceWithUI(currentSequence.current, () => {}); `;

// Replace playTryIt until await playSequenceWithUI
const playTryItMatch = /const playTryIt = async \(\) => \{[\s\S]*?await playSequenceWithUI\([^)]+\);\s*/;
content = content.replace(playTryItMatch, newGenerateTryIt + '\n');

// In handleGuess, remove the targetDirection randomization, just set idle
const handleGuessMatch = /setTimeout\(\(\) => \{\n\s*const isUp = Math\.random\(\) > 0\.5;\n\s*targetDirection\.current = isUp \? "UP" : "DOWN";\n\s*setQuizStatus\("idle"\);\n\s*\}, 1500\);/;
content = content.replace(handleGuessMatch, `setTimeout(() => {
        setQuizStatus("idle");
      }, 1500);`);

fs.writeFileSync('src/components/lessons/NoteDirectionLesson.tsx', content);

