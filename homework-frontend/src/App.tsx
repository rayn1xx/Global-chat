import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import ChatPage from './pages/ChatPage';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { logout, selectIsAuthed, selectUsername } from './features/auth/authSlice';

export default function App() {
  const isAuthed = useAppSelector(selectIsAuthed);
  const username = useAppSelector(selectUsername);
  const dispatch = useAppDispatch();

  return (
    <BrowserRouter>
      <header style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>
        <div style={{ marginLeft: 'auto' }}>
          {isAuthed ? (
            <>
              <span style={{ marginRight: 8 }}>👤 {username}</span>
              <button onClick={() => dispatch(logout())}>Выйти</button>
            </>
          ) : (
            <Link to="/auth">Войти</Link>
          )}
        </div>
      </header>

      <main style={{ height: 'calc(100vh - 58px)' }}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/chat" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
