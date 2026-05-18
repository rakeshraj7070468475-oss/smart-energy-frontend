import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { AlertProvider }
from "./context/AlertContext";

import DashboardLayout
from "./layouts/DashboardLayout";

import DashboardPage
from "./pages/Dashboard/DashboardPage";

import AnalyticsPage
from "./pages/Analytics/AnalyticsPage";

import FaultDetectionPage
from "./pages/FaultDetection/FaultDetectionPage";

import DeviceControlPage
from "./pages/Devices/DeviceControlPage";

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

       

        {/* LOGIN */}
        <Route
          path="/login"
          element={<LoginPage />}
        />
        
        {/* PROTECTED DASHBOARD */}
        <Route
          path="/*"
          element={
          
            <ProtectedRoute>

              <AlertProvider>

                <DashboardLayout />

              </AlertProvider>

            </ProtectedRoute>

          
          }
        >

          <Route
            index
            element={<DashboardPage />}
          />

          <Route
            path="analytics"
            element={<AnalyticsPage />}
          />

          <Route
            path="fault"
            element={<FaultDetectionPage />}
          />

          
          <Route
            path="settings"
            element={<SettingsPage />}
          />

          <Route
           path="devices"
           element={<DeviceControlPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>

  );

}

export default App;