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

// 1. ExerciseContainer.tsx: Sticky top bar
patch('ExerciseContainer.tsx', code => {
  let res = code.replace(
    /<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">/g,
    `<div className="sticky top-4 z-50 bg-background/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">`
  );
  return res;
});

// 2. MusicStaff.tsx: Scrollable, taller container
patch('MusicStaff.tsx', code => {
  // Remove scale logic and rewrite the container
  return `import { motion } from "framer-motion";

export type MusicStaffProps = {
  notes: { note: string, octave: number }[];
  caption: string;
}

export function MusicStaff({ notes, caption }: MusicStaffProps) {
  const diatonicValue = (n: { note: string, octave: number }) => {
    const letters = ["C", "D", "E", "F", "G", "A", "B"];
    const base = letters.indexOf(n.note.replace(/[^A-G]/g, ''));
    return (n.octave - 4) * 7 + base;
  };

  const innerWidth = Math.max(611, 210 + notes.length * 90 + 50);

  return (
    <div className="bg-[#1a1c23] border border-border rounded-xl p-8 my-6 flex flex-col items-center w-full">
      <div 
        className="w-full flex justify-start bg-white rounded-xl overflow-x-auto overflow-y-hidden shadow-inner my-4 custom-scrollbar"
      >
        <div 
          className="relative shrink-0 mx-auto my-24" 
          style={{ width: \`\${innerWidth}px\`, height: '422px' }}
        >
          <img src="/musicstaff.jpg" alt="Grand Staff" className="absolute inset-0 w-full h-full pointer-events-none" style={{ objectFit: 'fill' }} />

          {/* Notes rendering */}
          {notes.map((n, i) => {
            const dv = diatonicValue(n);
            
            let yPosition;
            if (dv >= 0) {
              yPosition = 149 - (dv - 2) * 14;
            } else {
              yPosition = 291 - (dv + 2) * 14;
            }

            const isSharp = n.note.includes("#");
            const isFlat = n.note.includes("b");

            const ledgerLines = [];
            if (dv >= 0) {
              if (dv === 0) ledgerLines.push(149 + 28);
              for (let lDv = 12; lDv <= dv; lDv += 2) {
                ledgerLines.push(149 - (lDv - 2) * 14);
              }
            } else {
              if (dv === -1) ledgerLines.push(291 - 28);
              for (let lDv = -12; lDv >= dv; lDv -= 2) {
                ledgerLines.push(291 - (lDv + 2) * 14);
              }
            }

            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, top: yPosition - 10 }}
                animate={{ opacity: 1, top: yPosition }}
                transition={{ delay: i * 0.15, type: "spring" }}
                className="absolute flex items-center justify-center z-10"
                style={{ left: 210 + i * 90, width: 36, height: 28, marginTop: -14 }}
              >
                {/* Ledger Lines */}
                {ledgerLines.map(ly => (
                  <div key={ly} className="absolute h-[3px] bg-black w-[54px]" style={{ top: ly - yPosition + 13, left: -9 }}></div>
                ))}

                {isSharp && <span className="absolute -left-12 -top-6 text-black font-serif text-5xl font-bold">♯</span>}
                {isFlat && <span className="absolute -left-12 -top-6 text-black font-serif text-5xl font-bold">♭</span>}
                
                <div className="w-[36px] h-[26px] bg-black rounded-[50%] rotate-[-15deg]"></div>
                
                {dv >= 0 ? (
                  <div className="w-[3px] h-28 bg-black absolute right-[1px] bottom-[12px]"></div>
                ) : (
                  <div className="w-[3px] h-28 bg-black absolute left-[1px] top-[12px]"></div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
      <p className="mt-8 text-orange-400 font-bold tracking-wide text-lg">{caption}</p>
    </div>
  );
}
`;
});

console.log("Patches applied.");
