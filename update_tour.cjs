const fs = require('fs');
let file = fs.readFileSync('src/components/SelectionView.tsx', 'utf8');

const newSteps = `
            { 
              target: '#tour-badges', 
              title: 'Unlock Badges', 
              content: 'Hit milestones to unlock badges and earn huge gem payouts.',
              onBeforeShow: async () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            {
              target: '#badges-modal-content',
              title: 'Claim Your Rewards',
              content: 'This is the Badges Menu! You can claim your earned gems here to buy Streak Freezes and other items in the Gem Shop.',
              onBeforeShow: async () => {
                const btn = document.getElementById('tour-badges');
                if (btn) btn.click();
                await new Promise(r => setTimeout(r, 600));
              }
            }
          ]}
          onComplete={() => {
            const closeBtn = document.querySelector('#badges-modal-content button');
            if (closeBtn) closeBtn.click();
            localStorage.setItem('tour_done_v8', 'true');
`;

file = file.replace(/\{\s*target:\s*'#tour-badges',\s*title:\s*'Unlock Badges',[\s\S]*?onBeforeShow:.*?\}\s*\}\s*\]\}\s*onComplete=\{\(\) => \{\s*localStorage\.setItem\('tour_done_v8', 'true'\);/g, newSteps);

// Also need to bump the reset version so the user sees it immediately
file = file.replace(/tour_v11_reset/g, 'tour_v12_reset');

fs.writeFileSync('src/components/SelectionView.tsx', file);
