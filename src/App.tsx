import { BrowserRouter, Route, Routes } from "react-router-dom";
import BottomDock from "./components/BottomDock";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";

export function AppRoutes() {
  return (
    <div className="relative min-h-screen flex flex-col bg-bg text-text overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BottomDock />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
