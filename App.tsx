// ============================================================
// App.tsx — 路由配置
// 设计风格: 日式水彩插画清新风
// ============================================================
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ProgressProvider } from "./contexts/ProgressContext";
import Home from "./pages/Home";
import ColorsShapes from "./pages/ColorsShapes";
import Numbers from "./pages/Numbers";
import WordsSongs from "./pages/WordsSongs";
import Nature from "./pages/Nature";
import Music from "./pages/Music";
import LearningStats from "./pages/LearningStats";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/colors-shapes" component={ColorsShapes} />
      <Route path="/numbers" component={Numbers} />
      <Route path="/words-songs" component={WordsSongs} />
      <Route path="/nature" component={Nature} />
      <Route path="/music" component={Music} />
      <Route path="/stats" component={LearningStats} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ProgressProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ProgressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
