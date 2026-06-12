import { motion } from "framer-motion";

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
    <div className="bg-slate-100 dark:bg-[#1a1c23] border border-border rounded-xl p-8 my-6 flex flex-col items-center w-full">
      <div 
        className="w-full flex justify-start bg-white rounded-xl overflow-x-auto overflow-y-hidden shadow-inner my-4 custom-scrollbar"
      >
        <div 
          className="relative shrink-0 mx-auto my-24" 
          style={{ width: `${innerWidth}px`, height: '422px' }}
        >
          <img 
            src="/musicstaff.jpg" 
            alt="Grand Staff" 
            className="absolute inset-0 pointer-events-none" 
            style={{ objectFit: 'none', objectPosition: 'left top', width: '100%', height: '100%' }} 
          />
          
          {/* CSS Staff Extenders (matches 4px/5px #181818 lines exactly to prevent stretching) */}
          <div className="absolute top-0 bottom-0 right-0 pointer-events-none" style={{ left: '500px', zIndex: 1 }}>
            <div className="absolute left-0 right-0 h-[4px] bg-[#181818]" style={{ top: 36 }} />
            {[64, 92, 120, 148].map(y => <div key={'t'+y} className="absolute left-0 right-0 h-[5px] bg-[#181818]" style={{ top: y }} />)}
            
            {[290, 318, 346, 374, 402].map(y => <div key={'b'+y} className="absolute left-0 right-0 h-[5px] bg-[#181818]" style={{ top: y }} />)}
          </div>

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
            );
          })}
        </div>
      </div>
      
      {innerWidth > 700 && (
        <p className="text-sm text-orange-500/80 font-bold animate-pulse mt-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>
          Scroll sideways to view full sequence
        </p>
      )}
      
      <p className="mt-8 text-orange-400 font-bold tracking-wide text-lg">{caption}</p>
    </div>
  );
}
