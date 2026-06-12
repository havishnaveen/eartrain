const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf8');

if (!app.includes('import { useIsMobile } from "./hooks/useMobile"')) {
  app = app.replace('import { Toaster } from "sonner";', 'import { Toaster } from "sonner";\nimport { useIsMobile } from "./hooks/useMobile";\nimport { MobileLayout } from "./components/mobile/MobileLayout";');
}

if (!app.includes('const isMobile = useIsMobile();')) {
  app = app.replace('function App() {', 'function App() {\n  const isMobile = useIsMobile();\n\n  if (isMobile) {\n    return <MobileLayout />;\n  }\n');
}

fs.writeFileSync('src/App.tsx', app);
