const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

// 1. ExerciseList.tsx
patch('ExerciseList.tsx', code => {
  return code.replace(/0 \{ex\.name\} exercises done/g, 'Start practicing to see your progress.');
});

// 2. ExerciseContainer.tsx
patch('ExerciseContainer.tsx', code => {
  return code.replace(/\{isPracticeMode \? "Back \/ Leave" : "Back \/ Save & Exit"\}/g, '{isPracticeMode ? "Leave" : "Back / Save & Exit"}');
});

// 3. SettingsMenu.tsx
patch('SettingsMenu.tsx', code => {
  return code.replace(
    `<div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-slate-600 dark:text-white shadow-sm border border-slate-300 dark:border-slate-600">
          <Settings className="w-4 h-4" />
        </div>`,
    `{profile.avatar_url ? (
          <img src={profile.avatar_url} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-orange-500 shadow-sm" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-slate-600 dark:text-white shadow-sm border border-slate-300 dark:border-slate-600">
            <Settings className="w-4 h-4" />
          </div>
        )}`
  );
});

// 4. AccountSettingsModal.tsx
patch('AccountSettingsModal.tsx', code => {
  return code.replace(
    `className="w-full shadow-md font-bold text-white tracking-wide"`,
    `className="w-full shadow-md font-bold text-black dark:text-white tracking-wide"`
  ).replace(
    `<Button variant="premium" type="submit" disabled={isSaving || isUploading} className="w-full shadow-lg">`,
    `<Button variant="premium" type="submit" disabled={isSaving || isUploading} className="w-full shadow-lg text-black dark:text-white font-bold">`
  );
});

// 5. AuthModal.tsx
patch('AuthModal.tsx', code => {
  // Add CM Prep emphasize text
  let res = code.replace(
    `className="text-muted-foreground mt-2"`,
    `className="text-muted-foreground mt-2"`
  ).replace(
    `Create an account to track your progress`,
    `Create an account to track your progress. The ultimate tool for CM and RCM exam preparation.`
  );
  
  // Fix Email duplicate logic
  // Look for: const { error } = await supabase.auth.signUp(
  // The line after should be checked for data.user?.identities?.length === 0
  res = res.replace(
    `const { error } = await supabase.auth.signUp({`,
    `const { data: signUpData, error } = await supabase.auth.signUp({`
  );
  
  res = res.replace(
    `if (error) {`,
    `if (signUpData?.user && signUpData.user.identities && signUpData.user.identities.length === 0) {
          throw new Error("That email is already in use, if it is you, sign in!");
        }
        if (error) {`
  );
  return res;
});

// 6. StageSelector.tsx
patch('StageSelector.tsx', code => {
  return code.replace(
    `? \`border-orange-300 dark:border-orange-500 bg-transparent dark:bg-orange-500/20 \${s.glow} scale-[1.02] shadow-[0_0_20px_rgba(249,115,22,0.4)]\``,
    `? \`border-orange-500 bg-white dark:border-orange-500 dark:bg-gradient-to-br dark:from-orange-600/90 dark:to-amber-600/90 \${s.glow} scale-[1.02] shadow-[0_0_20px_rgba(249,115,22,0.3)] dark:shadow-[0_0_30px_rgba(249,115,22,0.6)] z-10\``
  );
});

// 7. TipsTab.tsx (Jaws theme)
patch('TipsTab.tsx', code => {
  // Currently: 
  // "asc_1": { i: [{n: "E", o: 2}, {n: "F", o: 2}], m: [{n: "E", o: 2, t: Math.floor(0 * 0.65), d: 0.5}, {n: "F", o: 2, t: Math.floor(500 * 0.65), d: 0.5}, {n: "E", o: 2, t: Math.floor(1000 * 0.65), d: 0.5}, {n: "F", o: 2, t: Math.floor(1400 * 0.65), d: 0.5}] },
  // Let's replace asc_1 entirely.
  // We'll use a direct string replacement since the t math floors might make the string dynamic.
  // We can just use regex to replace the whole line for asc_1.
  return code.replace(
    /"asc_1": \{ i: \[\{n: "E", o: 2\}, \{n: "F", o: 2\}\], m: \[\{n: "E", o: 2, t: Math\.floor\(0 \* 0\.65\), d: 0\.5\}, \{n: "F", o: 2, t: Math\.floor\(500 \* 0\.65\), d: 0\.5\}, \{n: "E", o: 2, t: Math\.floor\(1000 \* 0\.65\), d: 0\.5\}, \{n: "F", o: 2, t: Math\.floor\(1400 \* 0\.65\), d: 0\.5\}\] \},/,
    `"asc_1": { i: [{n: "E", o: 2}, {n: "F", o: 2}], m: [{n: "E", o: 2, t: 0, d: 0.2}, {n: "F", o: 2, t: 600, d: 0.2}, {n: "E", o: 2, t: 1200, d: 0.2}, {n: "F", o: 2, t: 1800, d: 0.2}, {n: "E", o: 2, t: 2400, d: 0.1}, {n: "F", o: 2, t: 2700, d: 0.1}, {n: "E", o: 2, t: 3000, d: 0.1}, {n: "F", o: 2, t: 3300, d: 0.4}] },`
  );
});

// 8. 12 Exercise files ("Press the button ABOVE")
const exercisesDir = path.join('src', 'components', 'exercises');
const exerciseFiles = fs.readdirSync(exercisesDir).filter(f => f.endsWith('.tsx'));

exerciseFiles.forEach(file => {
  const fullPath = path.join(exercisesDir, file);
  let code = fs.readFileSync(fullPath, 'utf8');
  code = code.replace(/Press the play button to hear the/g, 'Press the button ABOVE to hear the');
  fs.writeFileSync(fullPath, code);
});
console.log('Patched 12 exercises');

// 9. SelectionView.tsx Onboarding Mandatory Stage Selection
patch('SelectionView.tsx', code => {
  let res = code.replace(
    `<Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>`,
    `<Dialog open={showOnboarding} onOpenChange={(open) => { if(!open && activeStage) closeOnboarding(); }}>`
  );
  
  res = res.replace(
    `<p className="text-sm text-muted-foreground">Select a stage that fits your current skill level. You can always jump between them!</p>
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex justify-end">
            <Button variant="premium" className="w-full" onClick={closeOnboarding}>Got it, let's practice!</Button>
          </div>
        </DialogContent>`,
    `<p className="text-sm text-muted-foreground font-bold text-center mt-6">Select a stage to begin:</p>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <Button variant="outline" className="border-orange-500/50 hover:bg-orange-500 hover:text-white" onClick={() => { setActiveStage(1); closeOnboarding(); }}>Stage 1</Button>
                <Button variant="outline" className="border-amber-500/50 hover:bg-amber-500 hover:text-white" onClick={() => { setActiveStage(2); closeOnboarding(); }}>Stage 2</Button>
                <Button variant="outline" className="border-rose-500/50 hover:bg-rose-500 hover:text-white" onClick={() => { setActiveStage(3); closeOnboarding(); }}>Stage 3</Button>
                <Button variant="outline" className="border-red-500/50 hover:bg-red-500 hover:text-white" onClick={() => { setActiveStage(4); closeOnboarding(); }}>Stage 4</Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>`
  );
  return res;
});

console.log('All follow-up patches applied!');
