const fs = require('fs');

let app = fs.readFileSync('src/App.tsx', 'utf8');
if (!app.includes('EmailVerificationBanner')) {
  app = app.replace('import { Toaster } from "sonner";', 'import { Toaster } from "sonner";\nimport { EmailVerificationBanner } from "./components/EmailVerificationBanner";');
  app = app.replace('<div className="relative z-10 flex flex-col min-h-screen">', '<div className="relative z-10 flex flex-col min-h-screen">\n        <EmailVerificationBanner />');
  fs.writeFileSync('src/App.tsx', app);
}

let mobile = fs.readFileSync('src/components/mobile/MobileLayout.tsx', 'utf8');
if (!mobile.includes('EmailVerificationBanner')) {
  mobile = mobile.replace('import { Toaster } from "sonner";', 'import { Toaster } from "sonner";\nimport { EmailVerificationBanner } from "../EmailVerificationBanner";');
  mobile = mobile.replace('<div className="relative z-10 flex flex-col min-h-[100dvh]">', '<div className="relative z-10 flex flex-col min-h-[100dvh]">\n        <EmailVerificationBanner />');
  fs.writeFileSync('src/components/mobile/MobileLayout.tsx', mobile);
}

