import { Routes, Route, Navigate } from "react-router-dom";
import DocumentPage from "../pages/DocumentPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Base URL redirect */}
      <Route
        path="/"
        element={<Navigate to="/unbroken/privacy/en" replace />}
      />

      {/* Language-based routes for all pages */}
      <Route
        path="/unbroken/:page/:lang"
        element={<DocumentPage />}
      />

      {/* Legacy routes - redirect to English versions */}
      <Route
        path="/unbroken/privacy"
        element={<Navigate to="/unbroken/privacy/en" replace />}
      />
      <Route
        path="/unbroken/terms"
        element={<Navigate to="/unbroken/terms/en" replace />}
      />
      <Route
        path="/unbroken/subscription"
        element={<Navigate to="/unbroken/subscription/en" replace />}
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/unbroken/privacy/en" />}
      />
    </Routes>
  );
};

export default AppRoutes;