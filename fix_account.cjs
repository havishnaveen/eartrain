const fs = require('fs');
let content = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');

content = content.replace(/tab: 'account' \| 'preferences'/g, "tab: 'account' | 'preferences' | 'help'");
content = content.replace(/tab === 'account' \? 'Account Settings' : 'User Preferences'/g, "tab === 'account' ? 'Account Settings' : tab === 'preferences' ? 'User Preferences' : 'Help & Support'");

const helpContent = `
          {tab === 'help' ? (
            <div className="space-y-6">
              <div className="bg-orange-50/50 dark:bg-orange-950/20 rounded-2xl p-6 border border-orange-200/50 dark:border-orange-900/50">
                <h4 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <Mail className="text-orange-500 w-5 h-5" /> Contact Support
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Need help, have a suggestion, or want to report a bug? Feel free to reach out directly to the developer at:
                </p>
                <a href="mailto:havish.naveen@gmail.com" className="text-lg font-bold text-orange-600 dark:text-orange-400 hover:underline">
                  havish.naveen@gmail.com
                </a>
              </div>
              
              <div className="bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl p-6 border border-blue-200/50 dark:border-blue-900/50">
                <h4 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> 
                  Interactive Tutorial
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Want a refresher on how to use EarTrain? You can rerun the interactive tutorial anytime to learn about all the features and mechanics.
                </p>
                <button 
                  onClick={() => {
                    localStorage.removeItem('tour_done_v13');
                    window.location.reload();
                  }}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold transition-colors"
                >
                  Restart Tutorial
                </button>
              </div>
            </div>
          ) : tab === 'account' ? (
`;

content = content.replace(/\{tab === 'account' \? \(/g, helpContent);

fs.writeFileSync('src/components/AccountSettingsModal.tsx', content);
