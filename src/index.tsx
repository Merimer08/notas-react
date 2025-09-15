import React from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from '@/auth/AuthContext';

function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Notas</h1>
      <p>Tu app está corriendo 🎉</p>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
