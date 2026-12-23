import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import { ToastProvider } from './ui';
import Layout from './Layout';
import Login from './Login';
import Dashboard from './Dashboard';
import ProfileEditor from './ProfileEditor';
import ResourceManager from './ResourceManager';
import Messages from './Messages';
import Settings from './Settings';
import { RESOURCES } from './resources';

/** Redirects to the login page unless a verified admin session exists. */
function Guard({ children }) {
  const { status } = useAuth();
  if (status === 'checking') return <p className="grid min-h-screen place-items-center font-mono text-sm text-a1" role="status">verifying session…</p>;
  if (status !== 'in') return <Navigate to="/admin/login" replace />;
  return children;
}

export default function AdminApp() {
  // Keep the admin out of search results
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots'; m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    const prev = document.title;
    document.title = 'Admin | Command Center';
    return () => { m.remove(); document.title = prev; };
  }, []);

  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route element={<Guard><Layout /></Guard>}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<ProfileEditor />} />
            {Object.entries(RESOURCES).map(([key, config]) => (
              <Route key={key} path={key} element={<ResourceManager key={key} config={config} />} />
            ))}
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}
