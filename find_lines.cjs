const fs = require('fs');
const jpeg = require('jpeg-js');

const jpegData = fs.readFileSync('public/musicstaff.jpg');
const rawImageData = jpeg.decode(jpegData, {useTArray: true});

const width = rawImageData.width;
const height = rawImageData.height;
const data = rawImageData.data;

const rowDarkness = [];
for (let y = 0; y < height; y++) {
  let darkness = 0;
  // Sample middle column pixels to find lines
  for (let x = width/2 - 50; x < width/2 + 50; x++) {
    const idx = (width * y + x) << 2;
    const r = data[idx];
    const g = data[idx+1];
    const b = data[idx+2];
    darkness += (255 - (r+g+b)/3);
  }
  rowDarkness[y] = darkness;
}

// Find peaks
const peaks = [];
for (let y = 1; y < height - 1; y++) {
  if (rowDarkness[y] > 2000 && rowDarkness[y] > rowDarkness[y-1] && rowDarkness[y] >= rowDarkness[y+1]) {
    peaks.push(y);
  }
}

console.log("Found peaks at Y:", peaks);
