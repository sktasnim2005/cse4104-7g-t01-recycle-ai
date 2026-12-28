import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import {
  Dashboard, Profile, WasteClassification, ClassificationResult,
  Facilities, CollectionRequest, RequestTracking, ActivityHistory,
  AdminDashboard, UserManagement, FacilityManagement, RequestManagement
} from "./pages/AppPages";
import ProtectedRoute from "./components/ProtectedRoute";

function AdminOnly({ children }) {
  const { user } = useAuth();
  return user?.role === "admin" ? children : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/classify" element={<WasteClassification />} />
        <Route path="/classification-result" element={<ClassificationResult />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/collection-request" element={<CollectionRequest />} />
        <Route path="/tracking" element={<RequestTracking />} />
        <Route path="/activity" element={<ActivityHistory />} />
        <Route path="/admin" element={<AdminOnly><AdminDashboard /></AdminOnly>} />
        <Route path="/admin/users" element={<AdminOnly><UserManagement /></AdminOnly>} />
        <Route path="/admin/facilities" element={<AdminOnly><FacilityManagement /></AdminOnly>} />
        <Route path="/admin/requests" element={<AdminOnly><RequestManagement /></AdminOnly>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
