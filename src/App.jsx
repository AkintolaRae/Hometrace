import { Routes, Route } from "react-router-dom";
import AdminSignIn from "./pages/AdminSignIn.jsx";
import AdminSignUp from "./pages/AdminUp.jsx";
import AdminDashBoard from "./pages/AdminDashBoard.jsx";
import Sidebar from "./pages/sidebar.jsx";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminSignIn />} />
      <Route path="/AdminUp" element={<AdminSignUp />} />
      <Route path="/AdminSignIn" element={<AdminSignIn />} />
      <Route
        path="/AdminDashBoard"
        element={
          <ProtectedRoute>
            <AdminDashBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/DashBoardActivity"
        element={
          <ProtectedRoute>
            <AdminDashBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/DashBoardSettings"
        element={
          <ProtectedRoute>
            <AdminDashBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/DashBoardAdvert"
        element={
          <ProtectedRoute>
            <AdminDashBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/DashBoradListings"
        element={
          <ProtectedRoute>
            <AdminDashBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/DashBoardProfile"
        element={
          <ProtectedRoute>
            <AdminDashBoard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<AdminSignIn />} />
    </Routes>
  );
}

export default App;
