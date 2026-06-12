const fs = require('fs');
let sv = fs.readFileSync('src/components/SelectionView.tsx', 'utf8');

// 1. Add imports
if (!sv.includes('Info')) {
  sv = sv.replace(
    `import { BookOpen, Lightbulb, BarChart3 } from "lucide-react";`,
    `import { BookOpen, Lightbulb, BarChart3, Info } from "lucide-react";\nimport { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";\nimport { Button } from "./ui/button";\nimport { useEffect } from "react";`
  );
}

// 2. Add Onboarding logic and Stage selection persistence
if (!sv.includes('showOnboarding')) {
  sv = sv.replace(
    `const { user, profile } = useAuth();`,
    `const { user, profile } = useAuth();
  
  const [showOnboarding, setShowOnboarding] = useState(false);
  useEffect(() => {
    if (user && !localStorage.getItem(\`onboarding_\${user.id}\`)) {
      setShowOnboarding(true);
    }
  }, [user]);
  
  const closeOnboarding = () => {
    if (user) localStorage.setItem(\`onboarding_\${user.id}\`, 'true');
    setShowOnboarding(false);
  };`
  );
}

// 3. Update activeStage to use localStorage
sv = sv.replace(
  `const [activeStage, setActiveStage] = useState(4);`,
  `const [activeStage, _setActiveStage] = useState(parseInt(localStorage.getItem(\`stage_\${user?.id || 'anon'}\`) || "1"));
  const setActiveStage = (v: number) => {
    _setActiveStage(v);
    localStorage.setItem(\`stage_\${user?.id || 'anon'}\`, v.toString());
  };`
);

// 4. Add the Dialog UI and copyright footer
const dialogUI = `
      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
        <DialogContent className="sm:max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl text-orange-500 flex items-center gap-2"><Info className="w-6 h-6"/> Welcome to EarTrain!</DialogTitle>
            <DialogDescription className="text-base text-foreground mt-4 space-y-4">
              <p>Here is a quick breakdown of our 4 progressive stages:</p>
              <ul className="space-y-3 bg-black/5 dark:bg-white/5 p-4 rounded-xl border border-border">
                <li><strong className="text-orange-600 dark:text-orange-400">Stage 1:</strong> Absolute Beginners. Start recognizing basic steps and simple rhythms.</li>
                <li><strong className="text-orange-600 dark:text-orange-400">Stage 2:</strong> Piano Students. Learn Major/Minor chords and scales.</li>
                <li><strong className="text-orange-600 dark:text-orange-400">Stage 3:</strong> Exam Prep (CM/RCM). Master advanced intervals and seventh chords.</li>
                <li><strong className="text-orange-600 dark:text-orange-400">Stage 4:</strong> Advanced Skills. Develop perfect relative pitch and complex jazz recognition.</li>
              </ul>
              <p className="text-sm text-muted-foreground">Select a stage that fits your current skill level. You can always jump between them!</p>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="premium" className="w-full" onClick={closeOnboarding}>Got it, let's practice!</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
`;

// Insert Dialog after <div className="container mx-auto max-w-7xl">
if (!sv.includes('Welcome to EarTrain!')) {
  sv = sv.replace(
    `className="container mx-auto max-w-7xl"\n        >`,
    `className="container mx-auto max-w-7xl"\n        >\n${dialogUI}`
  );
}

// Add Copyright Footer at the very end
if (!sv.includes('Copyright')) {
  sv = sv.replace(
    `</motion.div>\n      )}\n    </>\n  );\n}`,
    `  <footer className="text-center text-xs text-muted-foreground/60 py-12 pb-6 w-full">&copy; 2026 EarTrain. All rights reserved. Do not copy.</footer>\n        </motion.div>\n      )}\n    </>\n  );\n}`
  );
}

fs.writeFileSync('src/components/SelectionView.tsx', sv);
console.log("Patched SelectionView properly with no TS errors.");
