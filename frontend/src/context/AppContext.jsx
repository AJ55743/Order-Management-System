import { createContext, useContext, useState, useCallback } from 'react';
const AppContext = createContext(null);
export function AppProvider({ children }) {
  const config = {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
    appName:    import.meta.env.VITE_APP_NAME    || 'OrderFlow OMS',
    version:    import.meta.env.VITE_APP_VERSION || '1.0.0',
  };
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  return (
    <AppContext.Provider value={{ config, toasts, addToast, removeToast }}>
      {children}
    </AppContext.Provider>
  );
}
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
