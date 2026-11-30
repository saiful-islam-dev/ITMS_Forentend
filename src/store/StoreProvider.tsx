'use client';

import React, { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { AppStore, makeStore } from './index';
import { hydrateAuthFromStorage } from './slices/authSlice';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    storeRef.current?.dispatch(hydrateAuthFromStorage());
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
