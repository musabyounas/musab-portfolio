import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import PublicSite from './PublicSite';

// The admin panel is a separate chunk: visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/" element={<PublicSite />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
