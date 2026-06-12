const fs = require('fs');
let code = fs.readFileSync('src/components/ProgressTab.tsx', 'utf8');

code = code.replace(
  `// Don't show data before account creation
      if (p.date.getTime() < userCreatedAt - 86400000) continue;`,
  `// Don't show data before exact calendar day of account creation
      const accountCreateDate = new Date(userCreatedAt);
      accountCreateDate.setHours(0,0,0,0);
      const pointDate = new Date(p.date);
      pointDate.setHours(0,0,0,0);
      if (pointDate.getTime() < accountCreateDate.getTime()) continue;`
);

code = code.replace(
  `return data;`,
  `// If only 1 data point exists (e.g. account created today), AreaChart won't draw a line.
    // Duplicate it with a slightly different label so it draws a flat line across 'today'
    if (data.length === 1) {
      return [{ day: "Start", xp: data[0].xp, exercises: data[0].exercises }, data[0]];
    }
    return data;`
);

fs.writeFileSync('src/components/ProgressTab.tsx', code);
console.log("Patched Graph logic.");
