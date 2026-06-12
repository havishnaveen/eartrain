const fs = require('fs');

let code = fs.readFileSync('src/components/exercises/NoteDurationExercise.tsx', 'utf8');

// Use exact '1 e + a'
code = code.replace(
  `const syllables = ["1", "e", "&", "a", "2", "e", "&", "a", "3", "e", "&", "a", "4", "e", "&", "a"];`,
  `const syllables = ["1", "e", "+", "a", "2", "e", "+", "a", "3", "e", "+", "a", "4", "e", "+", "a"];`
);

// Better visualizer
code = code.replace(
  `    // Animate the active step lighting up
    for (let i = 0; i < totalStepsToPlay; i++) {
      setTimeout(() => {
        setActiveStep(i);
      }, i * (beatMs / 4));
    }
    
    setTimeout(() => {
      setIsPlaying(false);
      setActiveStep(-1);
    }, 3500);`,
  `    // Accurate visualizer using requestAnimationFrame
    const startTime = performance.now();
    const stepMs = beatMs / 4;
    
    const animate = (time: number) => {
      const elapsed = time - startTime;
      const currentStep = Math.floor(elapsed / stepMs);
      
      if (currentStep < totalStepsToPlay) {
        setActiveStep(currentStep);
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setIsPlaying(false);
          setActiveStep(-1);
        }, 500); // Small buffer after finishing
      }
    };
    
    requestAnimationFrame(animate);`
);

fs.writeFileSync('src/components/exercises/NoteDurationExercise.tsx', code);
console.log("Patched NoteDurationExercise.tsx");
