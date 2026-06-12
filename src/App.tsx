import { Header } from "./components/Header";
import { SelectionView } from "./components/SelectionView";
import { Toaster } from "sonner";
import { EmailVerificationBanner } from "./components/EmailVerificationBanner";
import { useIsMobile } from "./hooks/useMobile";
import { MobileLayout } from "./components/mobile/MobileLayout";
import { Routes, Route } from "react-router-dom";
import { VerifyEmailRoute } from "./components/VerifyEmailRoute";

import { useAuth } from "@/lib/useAuth";
import { Loader2 } from "lucide-react";

function MainLayout() {
  const isMobile = useIsMobile();
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50/50 dark:bg-[#050608]">
        <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
      </div>
    );
  }

  if (isMobile) {
    return <MobileLayout />;
  }

  return (
    <div className="min-h-screen text-foreground font-sans relative overflow-hidden flex flex-col bg-orange-50/50 dark:bg-[#050608] transition-colors duration-500">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-orange-300/20 dark:bg-orange-600/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-blob" style={{ animationDuration: '20s' }} />
        <div className="absolute top-[10%] right-[-20%] w-[80%] h-[80%] bg-amber-300/15 dark:bg-red-700/8 rounded-full blur-[140px] mix-blend-multiply dark:mix-blend-screen animate-blob" style={{ animationDuration: '25s', animationDelay: '2s' }} />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-amber-300/15 dark:bg-amber-600/8 rounded-full blur-[130px] mix-blend-multiply dark:mix-blend-screen animate-blob" style={{ animationDuration: '22s', animationDelay: '5s' }} />
        <div className="absolute inset-0 bg-white/70 dark:bg-black/60 backdrop-blur-[60px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <EmailVerificationBanner />
        <Header />
        
        <main className="flex-1 px-4 py-8 relative overflow-x-hidden">
          <SelectionView />
        </main>

        <footer className="py-8 text-center text-sm text-muted-foreground">
          Practice daily for best results. Each exercise generates new questions automatically.
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/exercises" element={<MainLayout />} />
        <Route path="/exercises/:id" element={<MainLayout />} />
        <Route path="/lessons" element={<MainLayout />} />
        <Route path="/lessons/:id" element={<MainLayout />} />
        <Route path="/verify" element={<VerifyEmailRoute />} />
      </Routes>
      <Toaster theme="dark" position="top-center" />
    </>
  );
}

export default App;
