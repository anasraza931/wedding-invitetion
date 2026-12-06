"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckIcon, CloseIcon, SparkIcon } from "./Icons";

type ToastTone = "success" | "info" | "error";
type Toast = { id: number; message: string; tone: ToastTone };

type ToastApi = {
  show: (message: string, tone?: ToastTone) => void;
};

const ToastContext = createContext<ToastApi>({ show: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  const remove = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (message: string, tone: ToastTone = "success") => {
      counter.current += 1;
      const id = counter.current;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => remove(id), 3200);
    },
    [remove],
  );

  const api = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="anim-toast pointer-events-auto flex max-w-[92vw] items-center gap-2.5 rounded-full border border-gold-500/50 bg-wine-800/95 px-4 py-2.5 text-[13px] text-gold-200 shadow-luxe backdrop-blur"
          >
            {t.tone === "success" ? (
              <CheckIcon className="size-4 text-gold-400" />
            ) : t.tone === "error" ? (
              <CloseIcon className="size-4 text-wine-300" />
            ) : (
              <SparkIcon className="size-4 text-gold-400" />
            )}
            <span className="leading-snug">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
