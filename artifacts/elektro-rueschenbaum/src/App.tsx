import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { SharedLayout } from './components/layout/SharedLayout';
import { Home } from './pages/Home';
import { ServicesOverview } from './pages/ServicesOverview';
import { ServicesPrivate } from './pages/ServicesPrivate';
import { ServicesCommercial } from './pages/ServicesCommercial';
import { ServiceDetailPrivate, ServiceDetailCommercial } from '@/pages/ServiceDetail';
import { About } from './pages/About';
import { Careers } from './pages/Careers';
import { Ausbildung } from './pages/Ausbildung';
import { Legal } from './pages/Legal';
import { Contact } from './pages/Contact';

const queryClient = new QueryClient();

function Router() {
  return (
    <SharedLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/leistungen" component={ServicesOverview} />
        <Route path="/leistungen/privatkunden" component={ServicesPrivate} />
        <Route path="/leistungen/gewerbe" component={ServicesCommercial} />
        <Route path="/leistungen/privatkunden/:service" component={ServiceDetailPrivate} />
        <Route path="/leistungen/gewerbe/:service" component={ServiceDetailCommercial} />
        <Route path="/ueber-uns" component={About} />
        <Route path="/karriere" component={Careers} />
        <Route path="/karriere/ausbildung" component={Ausbildung} />
        <Route path="/impressum" component={Legal} />
        <Route path="/datenschutz" component={Legal} />
        <Route path="/kontakt" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </SharedLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
