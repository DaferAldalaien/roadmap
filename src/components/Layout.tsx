import { useState } from 'react';
import { Route, Menu, X, Star, Globe } from 'lucide-react';

const links = [
  { label: 'Home', href: '#/' },
  { label: 'Roadmaps', href: '#roadmaps' },
  { label: 'Frontend Beginner', href: '#/frontend-beginner' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-ink-950">
      <header className="sticky top-0 z-40 border-b border-ink-800 bg-ink-950/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-ink-950">
              <Route className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="text-lg font-bold text-white">
              Route<span className="text-accent">Maps</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#/frontend-beginner"
              className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-ink-950 transition-all hover:brightness-110 sm:flex"
            >
              <Star className="h-4 w-4" />
              Start learning
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="rounded-lg border border-ink-700 p-2 text-slate-300 md:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-ink-800 bg-ink-900 px-6 py-4 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-ink-800 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink-800 bg-ink-900/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-ink-950">
                <Route className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span className="font-bold text-white">RouteMaps</span>
            </div>
            <p className="text-xs text-slate-500">
              Free educational roadmaps — every topic explained in Arabic. مستوحى من فكرة roadmap.sh
            </p>
            <span className="flex items-center gap-2 text-xs text-slate-500">
              <Globe className="h-4 w-4" />
              English · Arabic
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
