import { Switch, Route, Redirect, useLocation } from 'wouter';
import { AnimatePresence } from 'framer-motion';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/components/theme-provider';
import SideMenu from '@/components/SideMenu';
import DifficultySelection from '@/pages/DifficultySelection';
import BeginnerLevel from '@/pages/BeginnerLevel';
import AgentOrigami from '@/pages/AgentOrigami';
import IntermediateLevel from '@/pages/IntermediateLevel';
import IntermediateLevel3D from '@/pages/IntermediateLevel3D';
import AdvancedLevel from '@/pages/AdvancedLevel';
import ExpertLevel from '@/pages/ExpertLevel';
import ComponentDetail from '@/pages/ComponentDetail';
import AgentGallery from '@/pages/AgentGallery';
import CraneFolds from '@/pages/CraneFolds';
import CraneWorkshop from '@/pages/CraneWorkshop';
import AnimalSelectionPage from '@/pages/AnimalSelectionPage';
import AnimalSimulatorPage from '@/pages/AnimalSimulatorPage';
import NotFound from '@/pages/not-found';

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Switch location={location} key={location}>
        <Route path="/" component={DifficultySelection} />
        <Route path="/learn/beginner" component={BeginnerLevel} />
        <Route path="/learn/beginner/slideshow">{() => <BeginnerLevel defaultView="slideshow" />}</Route>
        <Route path="/learn/beginner/origami" component={AgentOrigami} />
        <Route path="/learn/intermediate" component={IntermediateLevel} />
        <Route path="/learn/intermediate/3d" component={IntermediateLevel3D} />
        <Route path="/learn/advanced" component={AdvancedLevel} />
        <Route path="/learn/expert" component={ExpertLevel} />
        <Route path="/component/:componentId" component={ComponentDetail} />
        <Route path="/gallery" component={AgentGallery} />
        <Route path="/learn/crane-folds" component={CraneFolds} />
        <Route path="/workshop/crane" component={CraneWorkshop} />
        <Route path="/learn/paper-simulator"><Redirect to="/learn/animals/crane" /></Route>
        <Route path="/learn/animals" component={AnimalSelectionPage} />
        <Route path="/learn/animals/:animalId" component={AnimalSimulatorPage} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <div className="flex h-screen bg-background text-foreground overflow-hidden max-w-[2560px] mx-auto">
            <SideMenu />
            <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden transition-all duration-300 ease-out pt-12 lg:pt-0">
              <Router />
            </main>
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
