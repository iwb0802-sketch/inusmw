/*
 * Design Philosophy: Noir Deco Theatre
 * This application uses a black stage-like base, antique gold hierarchy, and mint brand accents
 * to make the musical wedding offer feel premium, cinematic, and reassuring.
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { Route, Router as WouterRouter, Switch } from "wouter";
import AiConsultWidget from "./components/AiConsultWidget";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router({ onReady }: { onReady?: () => void }) {
  return (
    <>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/404"} component={NotFound} />
        <Route component={NotFound} />
      </Switch>
      <ReadySignal onReady={onReady} />
    </>
  );
}

/** hydrate 가 끝나 첫 commit 이 이루어졌음을 알린다. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, []);
  return null;
}

/** 브라우저(App)와 빌드 타임 프리렌더(entry-server)가 같은 트리를 쓴다. */
export function AppTree({ ssrPath, onReady }: { ssrPath?: string; onReady?: () => void }) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <WouterRouter ssrPath={ssrPath}>
            <Toaster />
            <Router onReady={onReady} />
            <AiConsultWidget bottomOffset={88} showAfterScroll />
          </WouterRouter>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

function App({ onReady }: { onReady?: () => void }) {
  return <AppTree onReady={onReady} />;
}

export default App;
