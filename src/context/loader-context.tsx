"use client";

import { createContext, useContext, useState, useCallback } from "react";

interface LoaderContextValue {
  loaderDone: boolean;
  markLoaderDone: () => void;
}

const LoaderContext = createContext<LoaderContextValue>({
  loaderDone: false,
  markLoaderDone: () => {},
});

export function LoaderProvider({ children }: { children: React.ReactNode }) {
  const [loaderDone, setLoaderDone] = useState(false);

  const markLoaderDone = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <LoaderContext.Provider value={{ loaderDone, markLoaderDone }}>
      {children}
    </LoaderContext.Provider>
  );
}

export const useLoader = () => useContext(LoaderContext);
