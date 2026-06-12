const fs = require('fs');

// 1. ExerciseContainer.tsx
let ec = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');

// Copy update
ec = ec.replace(
  /Press the play button to hear the/g,
  'Press the button ABOVE to hear the'
);

// Back / Leave for Practice Mode
ec = ec.replace(
  `<Button variant="outline" onClick={handleExit}><ArrowLeft className="w-4 h-4 mr-2" /> Back / Save & Exit</Button>`,
  `<Button variant="outline" onClick={handleExit}><ArrowLeft className="w-4 h-4 mr-2" /> {isPracticeMode ? "Back / Leave" : "Back / Save & Exit"}</Button>`
);

fs.writeFileSync('src/components/ExerciseContainer.tsx', ec);

// 2. Button UI Theme (ui/button.tsx)
let btn = fs.readFileSync('src/components/ui/button.tsx', 'utf8');

// Remove focus-visible:ring-ring which adds blue outline in some setups, use orange-500
btn = btn.replace(
  /focus-visible:ring-ring/g,
  'focus-visible:ring-orange-500'
);

// Replace default blue/slate rings with strict orange theme focus
btn = btn.replace(
  /focus-visible:ring-2 focus-visible:ring-offset-2/g,
  'focus-visible:ring-2 focus-visible:ring-offset-2 ring-offset-background'
);

fs.writeFileSync('src/components/ui/button.tsx', btn);

console.log("Group 4 patched successfully!");
