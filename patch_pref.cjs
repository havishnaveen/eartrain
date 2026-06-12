const fs = require('fs');
const path = require('path');

function patch(filePath, replaceFn) {
  const fullPath = path.join('src', 'components', filePath);
  if (!fs.existsSync(fullPath)) return;
  let code = fs.readFileSync(fullPath, 'utf8');
  code = replaceFn(code);
  fs.writeFileSync(fullPath, code);
  console.log('Patched ' + filePath);
}

// 1. MusicStaff.tsx: Clef sizing and note sizing
patch('MusicStaff.tsx', code => {
  let res = code.replace(
    /className="absolute left-6 text-black text-6xl font-serif z-0" style=\{\{ transform: 'translateY\(-27px\)' \}\}/g,
    `className="absolute left-6 text-black text-5xl font-serif z-0" style={{ transform: 'translateY(-22px)' }}`
  );
  
  res = res.replace(
    /className="absolute left-6 text-black text-5xl font-serif z-0" style=\{\{ transform: 'translateY\(12px\)' \}\}/g,
    `className="absolute left-6 text-black text-4xl font-serif z-0" style={{ transform: 'translateY(15px)' }}`
  );

  res = res.replace(
    /className="w-\[14px\] h-\[10px\] bg-black rounded-\[50%\] rotate-\[-15deg\]"/g,
    `className="w-[12px] h-[9px] bg-black rounded-[50%] rotate-[-15deg]"`
  );
  
  res = res.replace(
    /className="relative w-\[14px\] flex justify-center"/g,
    `className="relative w-[12px] flex justify-center"`
  );

  return res;
});

// 2. SelectionView.tsx: Listen to stage_changed
patch('SelectionView.tsx', code => {
  if (code.includes('stage_changed')) return code;
  let res = code.replace(
    /const setActiveStage = \(v: number\) => \{/g,
    `useEffect(() => {
    const handler = (e: any) => _setActiveStage(e.detail);
    window.addEventListener('stage_changed', handler);
    return () => window.removeEventListener('stage_changed', handler);
  }, []);
  const setActiveStage = (v: number) => {`
  );
  return res;
});

// 3. AccountSettingsModal.tsx: Add tabs and Preferences
patch('AccountSettingsModal.tsx', code => {
  if (!code.includes('activeTab')) {
    code = code.replace(/const \[isSaving, setIsSaving\] = useState\(false\);/, `const [isSaving, setIsSaving] = useState(false);\n  const [activeTab, setActiveTab] = useState<'account' | 'preferences'>('account');\n  const [prefStage, setPrefStage] = useState(parseInt(localStorage.getItem('stage_' + (profile?.id || 'anon')) || "1"));`);
    
    // Add tab selector below title
    code = code.replace(/<h3 className="text-3xl font-bold mb-8 flex items-center gap-3">\s*<Settings className="text-orange-500" \/> Account Settings\s*<\/h3>/, `<h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Settings className="text-orange-500" /> Settings
          </h3>
          <div className="flex gap-4 mb-8 border-b border-border pb-4">
            <button type="button" onClick={() => setActiveTab('account')} className={\`font-bold text-lg transition-colors \${activeTab === 'account' ? 'text-orange-600 dark:text-orange-400 border-b-2 border-orange-500' : 'text-muted-foreground hover:text-foreground'}\`}>Account</button>
            <button type="button" onClick={() => setActiveTab('preferences')} className={\`font-bold text-lg transition-colors \${activeTab === 'preferences' ? 'text-orange-600 dark:text-orange-400 border-b-2 border-orange-500' : 'text-muted-foreground hover:text-foreground'}\`}>Preferences</button>
          </div>`);
          
    // Wrap form in activeTab === 'account'
    code = code.replace(/<form onSubmit=\{handleSave\} className="space-y-6">([\s\S]*?)<\/form>/, `{activeTab === 'account' ? (
          <form onSubmit={handleSave} className="space-y-6">
            $1
          </form>
          ) : (
          <div className="space-y-6">
            <div className="space-y-4">
              <label className="text-lg font-bold text-foreground">Active Stage</label>
              <p className="text-sm text-muted-foreground mb-4">Select which stage you want to practice. This sets your default dashboard.</p>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map(s => (
                  <button 
                    key={s}
                    onClick={() => {
                      setPrefStage(s);
                      localStorage.setItem('stage_' + (profile?.id || 'anon'), s.toString());
                      window.dispatchEvent(new CustomEvent('stage_changed', { detail: s }));
                      toast.success(\`Stage \${s} set as active!\`);
                    }}
                    className={\`p-4 rounded-xl border-2 transition-all font-bold text-lg \${prefStage === s ? 'border-orange-500 bg-orange-500/10 text-orange-700 dark:text-orange-400' : 'border-border bg-card hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground'}\`}
                  >
                    Stage {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          )}`);
  }
  
  // Also fix the button contrast!
  // The user said: "Account settings light mode, the bottom right save and exit button is still not the correc tcolor scheme and is not easily readable. Remember. Orange and balck text only and orange outline with a white box."
  code = code.replace(/className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2 group"/g, 
  `className="px-8 py-3 bg-white border-2 border-orange-500 text-black dark:text-white dark:bg-orange-600 font-bold rounded-xl shadow-sm hover:bg-orange-50 dark:hover:bg-orange-700 transition-all disabled:opacity-50 flex items-center gap-2 group"`);
  
  return code;
});

console.log("Patches applied.");
