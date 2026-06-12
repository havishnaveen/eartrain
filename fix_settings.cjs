const fs = require('fs');
let s = fs.readFileSync('src/components/SettingsMenu.tsx', 'utf8');

s = s.replace(/useState<'account' \| 'preferences' \| null>/g, "useState<'account' | 'preferences' | 'help' | null>");
s = s.replace(/<SlidersHorizontal className="w-4 h-4" \/>\n              User Preferences\n            <\/button>/g, `<SlidersHorizontal className="w-4 h-4" />
              User Preferences
            </button>
            <button 
              onClick={() => {
                setIsOpen(false);
                setSettingsModalTab('help');
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-foreground rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              Help & Support
            </button>`);

fs.writeFileSync('src/components/SettingsMenu.tsx', s);
