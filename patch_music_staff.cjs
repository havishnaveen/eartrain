const fs = require('fs');

let code = fs.readFileSync('src/components/MusicStaff.tsx', 'utf8');

code = code.replace(
  `        {/* Treble Staff Lines */}
        <div className="absolute top-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={\`t\${i}\`} className="w-full h-px bg-white/20"></div>)}
        </div>
        
        {/* Bass Staff Lines */}
        <div className="absolute bottom-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={\`b\${i}\`} className="w-full h-px bg-white/20"></div>)}
        </div>`,
  `        {/* Treble Staff Lines */}
        <div className="absolute top-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={\`t\${i}\`} className="w-full h-px bg-white/20"></div>)}
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Treble_clef.svg" alt="Treble Clef" className="absolute -left-2 -top-4 h-28 opacity-80 invert" style={{ pointerEvents: 'none' }} />
        </div>
        
        {/* Bass Staff Lines */}
        <div className="absolute bottom-8 left-0 right-0 h-16 flex flex-col justify-between">
          {[1,2,3,4,5].map(i => <div key={\`b\${i}\`} className="w-full h-px bg-white/20"></div>)}
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/3d/Bass_clef.svg" alt="Bass Clef" className="absolute left-2 -top-1 h-14 opacity-80 invert" style={{ pointerEvents: 'none' }} />
        </div>`
);

code = code.replace(
  `                {isSharp && <span className="absolute -left-4 -top-2 text-white font-serif text-lg font-bold">♯</span>}
                {isFlat && <span className="absolute -left-4 -top-2 text-white font-serif text-lg font-bold">♭</span>}
                <div className="w-4 h-3 bg-white rounded-full rotate-[-15deg]"></div>
                <div className="w-px h-10 bg-white absolute -right-px bottom-1.5"></div>`,
  `                {isSharp && <span className="absolute -left-4 -top-2 text-white font-serif text-lg font-bold">♯</span>}
                {isFlat && <span className="absolute -left-4 -top-2 text-white font-serif text-lg font-bold">♭</span>}
                {yOffset > 10 ? (
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Quarter_note_with_upwards_stem.svg" alt="Note" className="w-5 absolute -left-1 bottom-0 invert" style={{ filter: 'brightness(100)' }} />
                ) : (
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Quarter_note_with_downwards_stem.svg" alt="Note" className="w-5 absolute -left-1 top-0 invert" style={{ filter: 'brightness(100)' }} />
                )}`
);

fs.writeFileSync('src/components/MusicStaff.tsx', code);
console.log("Patched MusicStaff SVG images");
