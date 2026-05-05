import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage    from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotesPage    from './pages/NotesPage';
import TodoPage     from './pages/TodoPage';

const isLoggedIn = () => !!localStorage.getItem('token');

function PrivateRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/notes"    element={
          <PrivateRoute><NotesPage /></PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/notes" />} />
        <Route path="/todos" element={
          <PrivateRoute><TodoPage /></PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}