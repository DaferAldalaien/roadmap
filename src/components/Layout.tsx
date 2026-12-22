import { useState } from 'react';
import { Menu, X, Zap, Globe } from 'lucide-react';

const links = [
  { label: 'Home', href: '#/' },
  { label: 'Roadmaps', href: '#roadmaps' },
  { label: 'Frontend', href: '#/frontend-beginner' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-ink-950 text-neutral-100">
      <header className="sticky top-0 z-40 border-b border-ink-700/80 bg-ink-950/90 backdrop-blur-lg">
        {/* Crisp top brand accent bar */}
        <div className="h-[3px] w-full bg-accent" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#/" className="flex items-center gap-3 group">
            <img
              src="/zilab27-icon.png"
              alt="ZiLab27"
              className="h-9 w-9 rounded-lg shadow-md ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-black italic tracking-tight text-white">
                ZiLab<span className="text-accent">27</span>
              </span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                ZUJ Innovation Lab
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#/frontend-beginner"
              className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-white shadow-[0_6px_20px_-6px_rgba(230,46,45,0.65)] transition-all hover:bg-accent-hover sm:flex"
            >
              <Zap className="h-4 w-4 fill-current" />
              Start learning
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="rounded-lg border border-ink-700 bg-ink-850 p-2 text-neutral-300 transition-colors hover:border-accent/50 hover:text-white md:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-ink-700 bg-ink-900 px-6 py-4 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:bg-ink-800 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#/frontend-beginner"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
            >
              <Zap className="h-4 w-4 fill-current" />
              Start learning
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink-700/80 bg-ink-900">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <img
                src="/zilab27-icon.png"
                alt="ZiLab27"
                className="h-8 w-8 rounded-md ring-1 ring-white/10"
              />
              <div className="leading-none">
                <div className="text-sm font-black italic tracking-tight text-white">
                  ZiLab<span className="text-accent">27</span>
                </div>
                <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-neutral-500">
                  ZUJ Innovation Lab
                </div>
              </div>
            </div>
            <p className="text-center text-xs text-neutral-500">
              Free educational roadmaps — every topic explained in Arabic.{' '}
              <span className="font-ar" dir="rtl">
                خرائط تعلّم عربية من مختبر الابتكار
              </span>
            </p>
            <span className="flex items-center gap-2 text-xs text-neutral-500">
              <Globe className="h-4 w-4 text-accent" />
              English · Arabic
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
