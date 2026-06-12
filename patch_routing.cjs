const fs = require('fs');

let code = fs.readFileSync('src/components/SelectionView.tsx', 'utf8');

if (!code.includes('useEffect')) {
  code = code.replace(
    `import { useState } from "react";`,
    `import { useState, useEffect } from "react";`
  );
}

code = code.replace(
  `  const { user, profile } = useAuth();
  const [activeStage, setActiveStage] = useState(4);`,
  `  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState(() => {
    const hash = window.location.hash.replace('#/', '').replace('#', '') || 'exercises';
    return ['exercises', 'tips', 'progress'].includes(hash) ? hash : 'exercises';
  });
  const [activeStage, setActiveStage] = useState(4);
  
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '') || 'exercises';
      if (['exercises', 'tips', 'progress'].includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  
  const handleTabChange = (val: string) => {
    window.location.hash = '/' + val;
    setActiveTab(val);
  };`
);

code = code.replace(
  `<Tabs defaultValue="exercises" className="w-full flex flex-col items-center">`,
  `<Tabs value={activeTab} onValueChange={handleTabChange} className="w-full flex flex-col items-center">`
);

fs.writeFileSync('src/components/SelectionView.tsx', code);
console.log("Patched routing in SelectionView.tsx");
