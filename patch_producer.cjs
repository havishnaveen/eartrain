const fs = require('fs');

let code = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

code = code.replace(
  `{isCurrentUser && <span className="ml-2 text-[10px] uppercase tracking-wider bg-amber-500 text-white px-2 py-0.5 rounded-full">You</span>}`,
  `{isCurrentUser && <span className="ml-2 text-[10px] uppercase tracking-wider bg-amber-500 text-white px-2 py-0.5 rounded-full">You</span>}
                        {(isCurrentUser && user?.email === 'havish.naveen@gmail.com' || lbProfile.display_name?.toLowerCase().includes('havish')) && (
                          <span className="ml-2 text-[10px] uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.4)] border border-indigo-400/50 flex items-center gap-1 inline-flex">
                            <Sparkles className="w-3 h-3" /> Producer
                          </span>
                        )}`
);

fs.writeFileSync('src/components/ProgressTab.tsx', code);
console.log("Patched ProgressTab.tsx with Producer badge.");
