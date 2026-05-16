import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import DashboardLayout
from "./layouts/DashboardLayout";

import DashboardPage
from "./pages/Dashboard/DashboardPage";

import AnalyticsPage
from "./pages/Analytics/AnalyticsPage";

import FaultDetectionPage
from "./pages/FaultDetection/FaultDetectionPage";

import DeviceStatusPage
from "./pages/DeviceStatus/DeviceStatusPage";

import SettingsPage
from "./pages/Settings/SettingsPage";

import LoginPage
from "./pages/Login/LoginPage";

import ProtectedRoute
from "./routes/ProtectedRoute";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/*"
          element={
            <ProtectedRoute>

              <DashboardLayout>

                <Routes>

                  <Route
                    path="/"
                    element={<DashboardPage />}
                  />

                  <Route
                    path="/analytics"
                    element={<AnalyticsPage />}
                  />

                  <Route
                    path="/fault"
                    element={<FaultDetectionPage />}
                  />

                  <Route
                    path="/devices"
                    element={<DeviceStatusPage />}
                  />

                  <Route
                    path="/settings"
                    element={<SettingsPage />}
                  />

                </Routes>

              </DashboardLayout>

            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;