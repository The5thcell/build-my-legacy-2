import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import LifeLessonsArchive from "pages/life-lessons-archive";
import CelestialDashboard from "pages/celestial-dashboard";
import InteractiveFamilyTree from "pages/interactive-family-tree";
import MemoryCreationStudio from "pages/memory-creation-studio";
import TimeCapsuleVault from "pages/time-capsule-vault";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<CelestialDashboard />} />
        <Route path="/life-lessons-archive" element={<LifeLessonsArchive />} />
        <Route path="/celestial-dashboard" element={<CelestialDashboard />} />
        <Route path="/interactive-family-tree" element={<InteractiveFamilyTree />} />
        <Route path="/memory-creation-studio" element={<MemoryCreationStudio />} />
        <Route path="/time-capsule-vault" element={<TimeCapsuleVault />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;