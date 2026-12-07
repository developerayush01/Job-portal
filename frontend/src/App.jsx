import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';
import { checkAuth } from './features/auth/authSlice';
import ProtectedRoute from './components/ProtectedRoute';
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/shared/ProfilePage';
import EditProfile from './pages/shared/EditProfile';
import ChangePasswordPage from './pages/shared/ChangePasswordPage';
import JobsPage from './pages/seeker/JobsPage';
import JobDetailPage from './pages/seeker/JobDetailPage';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/my-profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="/my-profile/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
      <Route path="/my-profile/password" element={<ProtectedRoute><ChangePasswordPage /></ProtectedRoute>} />
      <Route path="/jobs" element={<ProtectedRoute><JobsPage /></ProtectedRoute>} />
      <Route path="/jobs/:id" element={<ProtectedRoute><JobDetailPage /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;