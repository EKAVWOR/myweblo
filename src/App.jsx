import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ChooseTemplate from "./pages/ChooseTemplate";
import EditProfile from "./pages/EditProfile";
import PortfolioPage from "./pages/PortfolioPage";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-yellow-50 to-yellow-100 px-4">
        <div className="bg-white rounded-3xl shadow-2xl px-10 py-8 flex flex-col items-center">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold">
              P
            </div>
            <span className="text-lg font-semibold text-gray-900">
              PortfolioApp
            </span>
          </div>
          <div className="h-10 w-10 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin mb-3" />
          <p className="text-sm font-medium text-gray-700">
            Getting things ready for you...
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Checking your session and loading your data.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/dashboard" /> : <Signup />}
        />

        {/* Protected Dashboard Routes */}
        {user && (
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="choose-template" element={<ChooseTemplate />} />
            <Route path="profile" element={<EditProfile />} />
          </Route>
        )}

        {/* Public Portfolio by username */}
        <Route path="/:username" element={<PortfolioPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;