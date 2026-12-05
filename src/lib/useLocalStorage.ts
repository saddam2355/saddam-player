import { useCallback, useState } from "react";

export function useLocalStorage(key: string, initial = "") {
  const [value, setValueState] = useState(() => {
    try {
      return window.localStorage.getItem(key) ?? initial;
    } catch {
      return initial;
    }
  });

  const setValue = useCallback(
    (next: string) => {
      setValueState(next);
      try {
        if (next) window.localStorage.setItem(key, next);
        else window.localStorage.removeItem(key);
      } catch {
        // Storage can be unavailable in private mode — the UI still works.
      }
    },
    [key],
  );

  return [value, setValue] as const;
}
