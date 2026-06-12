const { RANKS, getRankTierOverlay, getRank } = require('./dist-ts/ranks.js');
const overlay = getRankTierOverlay({ xp: 350, level: 8 });
console.log(overlay.shapes);
