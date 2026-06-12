const fs = require('fs');

let code = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

code = code.replace(
  `                      <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center font-bold text-orange-500 shrink-0 overflow-hidden">
                        {(() => {
                          const pic = lbProfile.id === profile?.id ? profilePic : localStorage.getItem(\`profile_pic_\${lbProfile.id}\`);
                          return pic ? (
                            <img src={pic} alt="User" className="w-full h-full object-cover" />
                          ) : (
                            lbProfile.display_name?.charAt(0).toUpperCase() || 'U'
                          );
                        })()}
                      </div>`,
  `                      <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center font-bold text-orange-500 shrink-0 overflow-hidden">
                        {(() => {
                          const pic = lbProfile.avatar_url || (lbProfile.id === profile?.id ? profilePic : null);
                          return pic ? (
                            <img src={pic} alt="User" className="w-full h-full object-cover" />
                          ) : (
                            lbProfile.display_name?.charAt(0).toUpperCase() || 'U'
                          );
                        })()}
                      </div>`
);

fs.writeFileSync('src/components/ProgressTab.tsx', code);
console.log("Patched ProgressTab LB Profile Pic");
