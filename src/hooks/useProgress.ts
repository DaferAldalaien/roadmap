import { useEffect, useState } from 'react';

const KEY = 'routemaps-progress';

export function useProgress() {
  const [done, setDone] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(done));
  }, [done]);

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]));

  const isDone = (id: string) => done.includes(id);

  return { done, toggle, isDone };
}
