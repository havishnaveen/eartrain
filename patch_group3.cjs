const fs = require('fs');

// 1. ProgressTab.tsx (Claim Badges bug)
let pt = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');
pt = pt.replace(
  `useEffect(() => {
    // Fake graph data based on XP`,
  `useEffect(() => {
    if (user) {
      setClaimedBadges(JSON.parse(localStorage.getItem(\`claimedBadges_\${user.id}\`) || '[]'));
    }
  }, [user]);

  useEffect(() => {
    // Fake graph data based on XP`
);
// Remove the old setClaimedBadges call if it exists inside another useEffect
pt = pt.replace(/setClaimedBadges\(JSON\.parse\(localStorage\.getItem\(`claimedBadges_\$\{user\.id\}`\) \|\| '\[\]'\)\);\n/g, '');
fs.writeFileSync('src/components/ProgressTab.tsx', pt);

// 2. SelectionView.tsx (Dark Mode UI, Copyright, Onboarding Modal)
let sv = fs.readFileSync('src/components/SelectionView.tsx', 'utf8');

// Add Copyright
sv = sv.replace(
  `</div>\n    </div>\n  );\n}`,
  `</div>\n      <footer className="text-center text-xs text-muted-foreground/60 py-12 pb-6 w-full">&copy; 2026 EarTrain. All rights reserved. Do not copy.</footer>\n    </div>\n  );\n}`
);

// Enhance Tabs UI
sv = sv.replace(
  `className="flex-1 py-3 text-sm font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white transition-all duration-300 rounded-xl hover:bg-orange-500/10 data-[state=active]:ring-2 data-[state=active]:ring-orange-500 data-[state=active]:ring-offset-2 data-[state=active]:ring-offset-background"`,
  `className="flex-1 py-3 text-sm font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white transition-all duration-300 rounded-xl hover:bg-orange-500/10 data-[state=active]:shadow-[0_0_20px_rgba(249,115,22,0.6)] data-[state=active]:border-orange-400 border border-transparent dark:data-[state=active]:bg-orange-600 dark:data-[state=active]:shadow-[0_0_25px_rgba(249,115,22,0.8)]"`
);

// Add Onboarding guide logic and Stage saving
if (!sv.includes('showOnboarding')) {
  // imports
  sv = sv.replace(
    `import { Play, Lock, Music, Headphones, Zap, TrendingUp, Settings2 } from "lucide-react";`,
    `import { Play, Lock, Music, Headphones, Zap, TrendingUp, Settings2, Info } from "lucide-react";\nimport { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";\nimport { Button } from "./ui/button";`
  );

  // state
  sv = sv.replace(
    `const { user, profile } = useAuth();`,
    `const { user, profile } = useAuth();\n  const [showOnboarding, setShowOnboarding] = useState(false);\n\n  useEffect(() => {\n    if (user && !localStorage.getItem(\`onboarding_seen_\${user.id}\`)) {\n      setShowOnboarding(true);\n    }\n  }, [user]);\n\n  const closeOnboarding = () => {\n    if (user) localStorage.setItem(\`onboarding_seen_\${user.id}\`, 'true');\n    setShowOnboarding(false);\n  };\n\n  const [activeStage, setActiveStage] = useState(localStorage.getItem(\`selected_stage_\${user?.id || 'anon'}\`) || "1");\n\n  const handleStageChange = (v: string) => {\n    setActiveStage(v);\n    localStorage.setItem(\`selected_stage_\${user?.id || 'anon'}\`, v);\n  };`
  );

  // replace `<Tabs defaultValue="1"` with value/onValueChange
  sv = sv.replace(
    `<Tabs defaultValue="1" className="w-full">`,
    `<Tabs value={activeStage} onValueChange={handleStageChange} className="w-full">`
  );

  // Append Dialog
  sv = sv.replace(
    `return (\n    <div className="w-full flex justify-center py-8">`,
    `return (\n    <div className="w-full flex justify-center py-8">\n      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>\n        <DialogContent className="sm:max-w-md bg-card border-border">\n          <DialogHeader>\n            <DialogTitle className="text-2xl text-orange-500 flex items-center gap-2"><Info className="w-6 h-6"/> Welcome to EarTrain!</DialogTitle>\n            <DialogDescription className="text-base text-foreground mt-4 space-y-4">\n              <p>Here is a quick breakdown of our 4 progressive stages:</p>\n              <ul className="space-y-3 bg-black/5 dark:bg-white/5 p-4 rounded-xl border border-border">\n                <li><strong className="text-orange-600 dark:text-orange-400">Stage 1:</strong> Absolute Beginners. Start recognizing basic steps and simple rhythms.</li>\n                <li><strong className="text-orange-600 dark:text-orange-400">Stage 2:</strong> Piano Students. Learn Major/Minor chords and scales.</li>\n                <li><strong className="text-orange-600 dark:text-orange-400">Stage 3:</strong> Exam Prep (CM/RCM). Master advanced intervals and seventh chords.</li>\n                <li><strong className="text-orange-600 dark:text-orange-400">Stage 4:</strong> Advanced Skills. Develop perfect relative pitch and complex jazz recognition.</li>\n              </ul>\n              <p className="text-sm text-muted-foreground">Select a stage that fits your current skill level. You can always jump between them!</p>\n            </DialogDescription>\n          </DialogHeader>\n          <DialogFooter>\n            <Button variant="premium" className="w-full" onClick={closeOnboarding}>Got it, let's practice!</Button>\n          </DialogFooter>\n        </DialogContent>\n      </Dialog>`
  );
}
fs.writeFileSync('src/components/SelectionView.tsx', sv);

console.log("Group 3 patched successfully!");
