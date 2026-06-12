const fs = require('fs');

let code = `import { motion } from "framer-motion";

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

  return (
    <div className="bg-[#1a1c23] border border-border rounded-xl p-8 my-6 flex flex-col items-center">
      <div className="w-full max-w-lg h-64 relative flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner my-4">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Grand_staff.svg/1024px-Grand_staff.svg.png" referrerPolicy="no-referrer" alt="Grand Staff" className="w-full h-full object-cover opacity-90" style={{ pointerEvents: 'none' }} />

        {/* Notes rendering */}
        <div className="absolute inset-0 flex items-center justify-center gap-12 z-10 pl-16">
          {notes.map((n, i) => {
            const dv = diatonicValue(n);
            // Calibrate these offsets visually to match the grand staff background
            // C4 (dv = 0) is roughly the middle.
            const yOffset = -22 - (dv * 8.5); 
            const isSharp = n.note.includes("#");
            const isFlat = n.note.includes("b");

            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: yOffset - 10 }}
                animate={{ opacity: 1, y: yOffset }}
                transition={{ delay: i * 0.15, type: "spring" }}
                className="relative"
              >
                {isSharp && <span className="absolute -left-6 -top-3 text-black font-serif text-2xl font-bold">♯</span>}
                {isFlat && <span className="absolute -left-6 -top-3 text-black font-serif text-2xl font-bold">♭</span>}
                <div className="w-5 h-4 bg-black rounded-[50%] rotate-[-15deg]"></div>
                {dv >= 0 ? (
                  <div className="w-[1.5px] h-12 bg-black absolute -right-[1px] bottom-2"></div>
                ) : (
                  <div className="w-[1.5px] h-12 bg-black absolute -left-[1px] top-2"></div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
      <p className="mt-6 text-orange-400 font-bold tracking-wide">{caption}</p>
    </div>
  );
}
`;

fs.writeFileSync('src/components/MusicStaff.tsx', code);
console.log("Restored MusicStaff.tsx");
