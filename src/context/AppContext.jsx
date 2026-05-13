/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { storage } from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [history, setHistory] = useState(() => storage.get('ai-saas-history', []));

  const saveGeneration = useCallback((entry) => {
    setHistory((currentHistory) => {
      const nextHistory = [entry, ...currentHistory].slice(0, 24);
      storage.set('ai-saas-history', nextHistory);
      return nextHistory;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    storage.set('ai-saas-history', []);
    toast.success('History cleared.');
  }, []);

  const value = useMemo(
    () => ({
      history,
      saveGeneration,
      clearHistory,
    }),
    [history, saveGeneration, clearHistory],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
