"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { createContext, useCallback, useContext, useState } from "react";

type Toast = { id: number; text: string; bad: boolean };
const Context = createContext<(text: string, bad?: boolean) => void>(() => {});
export const useToast = () => useContext(Context);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const push = useCallback((text: string, bad = false) => {
    const id = Date.now() + Math.random();
    setItems((list) => [...list, { id, text, bad }]);
    setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), bad ? 6000 : 3000);
  }, []);

  return (
    <Context.Provider value={push}>
      {children}
      <div aria-live="polite" className="fixed bottom-4 right-4 z-[70] space-y-2">
        {items.map((t) => (
          <div key={t.id} className="flex max-w-sm animate-rise items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm text-white shadow-xl">
            {t.bad ? <XCircle className="h-4 w-4 shrink-0 text-red-400" /> : <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />}
            {t.text}
          </div>
        ))}
      </div>
    </Context.Provider>
  );
}
