import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import MarketsPage from './pages/MarketsPage';
import RegisterPage from './pages/RegisterPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import SubmitReportPage from './pages/SubmitReportPage';
import StatsPage from './pages/StatsPage';
import AdminPage from './pages/AdminPage';
import AddMarketPage from './pages/AddMarketPage';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div>
      <nav>
        <span className="brand">MarketPulse</span>
        <Link to="/">Markets</Link>
        <Link to="/stats">Price Trends</Link>
        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <Link to="/submit">Submit Price</Link>
            <Link to="/add-market">Add Market</Link>
            {user.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<MarketsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/submit" element={<ProtectedRoute><SubmitReportPage /></ProtectedRoute>} />
          <Route path="/add-market" element={<ProtectedRoute><AddMarketPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPage /></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;