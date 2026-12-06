import { Route, Routes } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ScrollToTop from "./components/ScrollToTop";
import { AppProvider } from "./lib/store";
import Home from "./pages/Home";
import Analyze from "./pages/Analyze";
import Verdict from "./pages/Verdict";
import Studio from "./pages/Studio";
import ProfilePage from "./pages/Profile";
import Library from "./pages/Library";
import Method from "./pages/Method";
import Why from "./pages/Why";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <div className="app">
        <SiteHeader />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyze/:id" element={<Analyze />} />
            <Route path="/verdict/:id" element={<Verdict />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/library" element={<Library />} />
            <Route path="/method" element={<Method />} />
            <Route path="/why" element={<Why />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </AppProvider>
  );
}
