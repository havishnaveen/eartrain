import { motion } from "framer-motion";

export type MusicStaffProps = {
  notes: { note: string, octave: number }[];
  caption: string;
}

export function MusicStaff({ notes, caption }: MusicStaffProps) {
  // A visual representation of the notes since we don't have the grand-staff.png locally.
  // This renders a beautiful, stylized CSS-based grand staff for the correct answer.
  
  const diatonicValue = (n: { note: string, octave: number }) => {
    const letters = ["C", "D", "E", "F", "G", "A", "B"];
    const base = letters.indexOf(n.note.replace(/[^A-G]/g, ''));
    return (n.octave - 4) * 7 + base;
  };

  return (
    <div className="bg-[#1a1c23] border border-border rounded-xl p-8 my-6 flex flex-col items-center">
      <div className="w-full max-w-lg h-48 relative border-y border-dashed border-gray-700/50 flex flex-col justify-center">
        {/* Treble Staff Lines */}
        <div className="absolute top-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={`t${i}`} className="w-full h-px bg-white/20"></div>)}
        </div>
        
        {/* Bass Staff Lines */}
        <div className="absolute bottom-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={`b${i}`} className="w-full h-px bg-white/20"></div>)}
        </div>

        {/* Notes rendering (mock positions) */}
        <div className="absolute inset-0 flex items-center justify-center gap-8 z-10">
          {notes.map((n, i) => {
            const dv = diatonicValue(n);
            const isTreble = dv >= -2;
            const yOffset = isTreble ? -20 - (dv * 4) : 40 - (dv * 4);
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
                {isSharp && <span className="absolute -left-4 -top-2 text-white font-serif text-lg font-bold">♯</span>}
                {isFlat && <span className="absolute -left-4 -top-2 text-white font-serif text-lg font-bold">♭</span>}
                <div className="w-4 h-3 bg-white rounded-full rotate-[-15deg]"></div>
                <div className="w-px h-10 bg-white absolute -right-px bottom-1.5"></div>
              </motion.div>
            )
          })}
        </div>
      </div>
      <p className="mt-6 text-orange-400 font-bold tracking-wide">{caption}</p>
    </div>
  );
}
