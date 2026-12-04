import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useRoute } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ReportProblem from "./pages/ReportProblem";
import ExplorePage from "./pages/ExplorePage";
import ProblemsPage, { ProblemDetailPage } from "./pages/ProblemsPage";
import ChallengeMap from "./pages/ChallengeMap";
import DashboardPage from "./pages/DashboardPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import { ProjectsPage, NotificationsPage } from "./pages/WorkspacePages";
import { SearchPage, AboutPage, HelpPage, CertificateVerifyPage, RecognitionPage } from "./pages/UtilityPages";
import { SiteLayout } from "./components/SiteLayout";
import { SamadhanAssistant } from "./components/SamadhanAssistant";
import AdminPage from "./pages/AdminPage";
import { LanguageProvider } from "./contexts/LanguageContext";
import ProjectReportPage from "./pages/ProjectReportPage";

function ProblemRoute() {
  const [, params] = useRoute("/problems/:id");
  const id = Number(params?.id);
  return Number.isFinite(id) ? <ProblemDetailPage id={id} /> : <NotFound />;
}

function Router() {
  return <SiteLayout><Switch>
    <Route path="/" component={Home} />
    <Route path="/report" component={ReportProblem} />
    <Route path="/problems" component={ProblemsPage} />
    <Route path="/problems/:id" component={ProblemRoute} />
    <Route path="/schemes"><ExplorePage mode="schemes" /></Route>
    <Route path="/solutions"><ExplorePage mode="solutions" /></Route>
    <Route path="/institutions"><ExplorePage mode="institutions" /></Route>
    <Route path="/startups"><ExplorePage mode="startups" /></Route>
    <Route path="/map" component={ChallengeMap} />
    <Route path="/dashboard" component={DashboardPage} />
    <Route path="/my-dashboard" component={UserDashboardPage} />
    <Route path="/impact" component={DashboardPage} />
    <Route path="/projects/:id/report" component={ProjectReportPage} />
    <Route path="/projects" component={ProjectsPage} />
    <Route path="/notifications" component={NotificationsPage} />
    <Route path="/recognition" component={RecognitionPage} />
    <Route path="/certificates/verify" component={CertificateVerifyPage} />
    <Route path="/admin" component={AdminPage} />
    <Route path="/search" component={SearchPage} />
    <Route path="/about" component={AboutPage} />
    <Route path="/help" component={HelpPage} />
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch></SiteLayout>;
}

function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><LanguageProvider><TooltipProvider><Toaster /><Router /><SamadhanAssistant /></TooltipProvider></LanguageProvider></ThemeProvider></ErrorBoundary>;
}

export default App;
