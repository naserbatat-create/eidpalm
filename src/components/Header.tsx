"use client";

type NavItem = { label: string; href: string; highlight?: boolean };

const NAV: NavItem[] = [
  { label: "Story", href: "#story" },
  { label: "Showcase", href: "#showcase" },
  { label: "Features", href: "#features" },
  { label: "Votes", href: "#votes" },
  { label: "Preorder", href: "#preorder", highlight: true },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-surface/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="text-lg font-semibold tracking-tight">Eid Palm</div>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NAV.map((item) => {
                const cls = item.highlight
                  ? "text-gold underline decoration-gold/50 underline-offset-4"
                  : "text-foreground/80 hover:text-emerald transition-colors";
                return (
                  <li key={item.label}>
                    <a href={item.href} className={cls}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            className="inline-flex items-center justify-center rounded-xl border border-white/15 px-3 py-2 text-sm md:hidden"
            aria-label="Open menu"
            type="button"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
