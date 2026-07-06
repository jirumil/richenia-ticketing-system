import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import ClientPortal from "./pages/ClientPortal";
import AdminDashboard from "./pages/AdminDashboard";
import AnalyticsReports from "./pages/AnalyticsReports";
import KnowledgeBase from "./pages/KnowledgeBase";
import SystemSettings from "./pages/SystemSettings";

const RoleGate = () => {
  const { user } = useAuth();
  return user?.role === "admin" ? <AdminDashboard /> : <ClientPortal />;
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "var(--toast-bg, #ffffff)",
                color: "var(--toast-fg, #18181b)",
                border: "1px solid #e4e4e7",
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: 500,
                padding: "12px 16px",
                boxShadow: "0 8px 24px -8px rgba(0,0,0,0.15)",
              },
              success: {
                iconTheme: { primary: "#059669", secondary: "#ffffff" },
              },
              error: {
                iconTheme: { primary: "#dc2626", secondary: "#ffffff" },
              },
            }}
          />
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* Root route — content switches by role, access is open to all authenticated users */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout>
                    <RoleGate />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Admin-exclusive route — client direct URL access triggers redirect + toast */}
            <Route
              path="/analytics"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Layout>
                    <AnalyticsReports />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Shared routes — any authenticated role */}
            <Route
              path="/knowledge-base"
              element={
                <ProtectedRoute>
                  <Layout>
                    <KnowledgeBase />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Layout>
                    <SystemSettings />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;