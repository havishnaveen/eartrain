const fs = require('fs');
let sv = fs.readFileSync('src/components/SelectionView.tsx', 'utf8');

// Add import
sv = sv.replace(
  `import { Play, Lock, Music, Headphones, Zap, TrendingUp, Settings2 } from "lucide-react";`,
  `import { Play, Lock, Music, Headphones, Zap, TrendingUp, Settings2, Info } from "lucide-react";\nimport { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";\nimport { Button } from "./ui/button";`
);

// Add Onboarding state and Stage state
sv = sv.replace(
  `const { user, profile } = useAuth();`,
  `const { user, profile } = useAuth();\n  const [showOnboarding, setShowOnboarding] = useState(false);\n  useEffect(() => { if (user && !localStorage.getItem(\`onb_\${user.id}\`)) setShowOnboarding(true); }, [user]);\n  const closeOnb = () => { if (user) localStorage.setItem(\`onb_\${user.id}\`, 'true'); setShowOnboarding(false); };\n  const [activeStage, setActiveStage] = useState(localStorage.getItem(\`stage_\${user?.id || 'anon'}\`) || "1");\n  const handleStage = (v) => { setActiveStage(v); localStorage.setItem(\`stage_\${user?.id || 'anon'}\`, v); };`
);

// Update Tabs value
sv = sv.replace(
  `<Tabs defaultValue="1" className="w-full">`,
  `<Tabs value={activeStage} onValueChange={handleStage} className="w-full">`
);

// Update Stage tabs UI
sv = sv.replace(
  `className="flex-1 py-3 text-sm font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white transition-all duration-300 rounded-xl hover:bg-orange-500/10 data-[state=active]:ring-2 data-[state=active]:ring-orange-500 data-[state=active]:ring-offset-2 data-[state=active]:ring-offset-background"`,
  `className="flex-1 py-3 text-sm font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-white transition-all duration-300 rounded-xl hover:bg-orange-500/10 data-[state=active]:shadow-[0_0_20px_rgba(249,115,22,0.6)] data-[state=active]:border-orange-400 border border-transparent dark:data-[state=active]:bg-orange-600 dark:data-[state=active]:shadow-[0_0_25px_rgba(249,115,22,0.8)]"`
);

// Find the last </div> before the final </> return
const lastDivIdx = sv.lastIndexOf('</div>');
if (lastDivIdx !== -1) {
  const before = sv.substring(0, lastDivIdx);
  const after = sv.substring(lastDivIdx);
  sv = before + `  <footer className="text-center text-xs text-muted-foreground/60 py-12 pb-6 w-full">&copy; 2026 EarTrain. All rights reserved. Do not copy.</footer>\n      ` + after;
}

// Prepend the Dialog inside the outermost <div className="w-full flex justify-center py-8">
sv = sv.replace(
  `return (\n    <div className="w-full flex justify-center py-8">`,
  `return (\n    <div className="w-full flex justify-center py-8">\n      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}><DialogContent className="sm:max-w-md bg-card border-border"><DialogHeader><DialogTitle className="text-2xl text-orange-500 flex items-center gap-2"><Info className="w-6 h-6"/> Welcome to EarTrain!</DialogTitle><DialogDescription className="text-base text-foreground mt-4 space-y-4"><p>Here is a quick breakdown of our 4 progressive stages:</p><ul className="space-y-3 bg-black/5 dark:bg-white/5 p-4 rounded-xl border border-border"><li><strong className="text-orange-600 dark:text-orange-400">Stage 1:</strong> Absolute Beginners. Start recognizing basic steps and simple rhythms.</li><li><strong className="text-orange-600 dark:text-orange-400">Stage 2:</strong> Piano Students. Learn Major/Minor chords and scales.</li><li><strong className="text-orange-600 dark:text-orange-400">Stage 3:</strong> Exam Prep (CM/RCM). Master advanced intervals and seventh chords.</li><li><strong className="text-orange-600 dark:text-orange-400">Stage 4:</strong> Advanced Skills. Develop perfect relative pitch and complex jazz recognition.</li></ul><p className="text-sm text-muted-foreground">Select a stage that fits your current skill level. You can always jump between them!</p></DialogDescription></DialogHeader><DialogFooter><Button variant="premium" className="w-full" onClick={closeOnb}>Got it, let's practice!</Button></DialogFooter></DialogContent></Dialog>`
);

fs.writeFileSync('src/components/SelectionView.tsx', sv);
console.log("Patched SelectionView properly");
