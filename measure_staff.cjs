const fs = require('fs');
const { PNG } = require('pngjs');

fs.createReadStream('public/long_musicstaff.png')
  .pipe(new PNG())
  .on('parsed', function() {
    let linesY = [];
    const x = Math.floor(this.width / 2);
    
    for (let y = 0; y < this.height; y++) {
      let isBlack = false;
      for (let dx = -5; dx <= 5; dx++) {
        const idx = (this.width * y + (x + dx)) << 2;
        const r = this.data[idx];
        const g = this.data[idx+1];
        const b = this.data[idx+2];
        const a = this.data[idx+3];
        if (a > 128 && r < 100 && g < 100 && b < 100) {
          isBlack = true; break;
        }
      }
      if (isBlack) linesY.push(y);
    }
    
    // Group adjacent pixels
    let groups = [];
    let current = [];
    for(let y of linesY) {
      if(current.length === 0 || y === current[current.length-1] + 1) {
        current.push(y);
      } else {
        groups.push(current);
        current = [y];
      }
    }
    if(current.length > 0) groups.push(current);
    
    const centers = groups.map(g => Math.round(g.reduce((a,b)=>a+b,0)/g.length));
    console.log("Image height:", this.height);
    console.log("Lines found at Y:", centers);
  });
