const fs = require('fs');

let code = fs.readFileSync('src/components/MusicStaff.tsx', 'utf8');

code = code.replace(
  `      <div className="w-full max-w-lg h-48 relative border-y border-dashed border-gray-700/50 flex flex-col justify-center">
        {/* Treble Staff Lines */}
        <div className="absolute top-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={\`t\${i}\`} className="w-full h-px bg-white/20"></div>)}
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Treble_clef.svg" alt="Treble Clef" className="absolute -left-2 -top-4 h-28 opacity-80 invert" style={{ pointerEvents: 'none' }} />
        </div>
        
        {/* Bass Staff Lines */}
        <div className="absolute bottom-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={\`b\${i}\`} className="w-full h-px bg-white/20"></div>)}
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3d/Bass_clef.svg" alt="Bass Clef" className="absolute left-2 -top-1 h-14 opacity-80 invert" style={{ pointerEvents: 'none' }} />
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
                {yOffset > 10 ? (
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Quarter_note_with_upwards_stem.svg" alt="Note" className="w-5 absolute -left-1 bottom-0 invert" style={{ filter: 'brightness(100)' }} />
                ) : (
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Quarter_note_with_downwards_stem.svg" alt="Note" className="w-5 absolute -left-1 top-0 invert" style={{ filter: 'brightness(100)' }} />
                )}
              </motion.div>
            )
          })}
        </div>
      </div>`,
  `      <div className="w-full max-w-lg h-64 relative flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner my-4">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Grand_staff.svg/1024px-Grand_staff.svg.png" referrerPolicy="no-referrer" alt="Grand Staff" className="w-full h-full object-cover opacity-90" style={{ pointerEvents: 'none' }} />

        {/* Notes rendering */}
        <div className="absolute inset-0 flex items-center justify-center gap-12 z-10 pl-16">
          {notes.map((n, i) => {
            const dv = diatonicValue(n);
            const isTreble = dv >= -2;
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
      </div>`
);

fs.writeFileSync('src/components/MusicStaff.tsx', code);
console.log("Patched MusicStaff with Grand Staff PNG");
