import { useState, useEffect } from "react";

interface NavItem {
  key: string;
  label: string;
  href: string;
}

interface Props {
  navItems: NavItem[];
  activeNav?: string;
}

export default function MobileMenu({ navItems, activeNav }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="relative w-10 h-10 flex items-center justify-center text-[var(--color-text-primary)]"
      >
        <span className="sr-only">메뉴</span>
        <div className="w-6 h-5 relative flex flex-col justify-between">
          <span
            className={`h-0.5 w-full bg-current transition-all duration-300 origin-center ${
              open ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`h-0.5 w-full bg-current transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-full bg-current transition-all duration-300 origin-center ${
              open ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </div>
      </button>

      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-[var(--color-surface)] border-l border-[var(--color-border)] shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="모바일 메뉴"
        aria-hidden={!open}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-12">
            <span className="font-mono text-lg text-[var(--color-text-primary)]">
              YC Works
            </span>
            <button
              type="button"
              aria-label="메뉴 닫기"
              onClick={() => setOpen(false)}
              className="w-8 h-8 flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col gap-6" aria-label="모바일 내비게이션">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`text-xl font-medium transition-colors ${
                  activeNav === item.key
                    ? "text-[var(--color-accent-cyan)]"
                    : "text-[var(--color-text-primary)] hover:text-[var(--color-accent-cyan)]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-[var(--color-border)]">
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              결과물로 증명하는<br />소프트웨어 개발
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
