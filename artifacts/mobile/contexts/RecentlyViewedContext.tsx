import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Product, PRODUCTS } from "@/data/mockData";

interface RecentlyViewedContextType {
  items: Product[];
  addView: (productId: string) => void;
  clear: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | null>(null);

const MAX_ITEMS = 20;
const STORAGE_KEY = "@recently_viewed";

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) {
        try {
          setIds(JSON.parse(stored));
        } catch {}
      }
    });
  }, []);

  const persist = (newIds: string[]) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newIds));
  };

  const addView = (productId: string) => {
    setIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      const next = [productId, ...filtered].slice(0, MAX_ITEMS);
      persist(next);
      return next;
    });
  };

  const clear = () => {
    setIds([]);
    AsyncStorage.removeItem(STORAGE_KEY);
  };

  const items = ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);

  return (
    <RecentlyViewedContext.Provider value={{ items, addView, clear }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) throw new Error("useRecentlyViewed must be used within RecentlyViewedProvider");
  return ctx;
}
