import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/providers/CartProvider';
import './index.css';

// Both routes are split so neither pays for the other: a diner scanning the
// table QR never downloads the marketing page's Three.js hero, and a visitor
// on the marketing site never downloads the ordering app.
const App = lazy(() => import('./App'));
const OrderPage = lazy(() => import('@/pages/OrderPage'));
const ScanPage = lazy(() => import('@/pages/ScanPage'));
const QrPage = lazy(() => import('@/pages/QrPage'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <CartProvider>
          <Suspense fallback={<div className="min-h-screen bg-ink" />}>
            <Routes>
              <Route path="/" element={<App />} />
              <Route path="/order" element={<OrderPage />} />
              <Route path="/scan" element={<ScanPage />} />
              {/* Owner-only sticker generator — intentionally unlinked. */}
              <Route path="/qr" element={<QrPage />} />
              {/* Unknown paths fall back to the marketing site. */}
              <Route path="*" element={<App />} />
            </Routes>
          </Suspense>
        </CartProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
