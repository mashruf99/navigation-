import { Routes, Route, Navigate } from "react-router-dom";
import Terms from "../pages/Terms";
import Privacy from "../pages/Privacy";
import Subscription from "../pages/Subscription";


const AppRoutes = () => {
  return (
    <Routes>
      {/* Base URL redirect */}
      <Route
        path="/"
        element={<Navigate to="/unbroken/privacy" replace />}
      />

      <Route
        path="/unbroken/privacy"
        element={<Privacy/>}
      />

      <Route
        path="/unbroken/terms"
        element= {<Terms/>}
      />

      <Route
        path="/unbroken/subscription"
        element= {<Subscription/>}
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/unbroken/privacy" />}
      />
    </Routes>
  );
};

export default AppRoutes;