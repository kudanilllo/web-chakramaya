import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Materi', href: '#materi' },
  { label: 'Jadwal', href: '#jadwal' },
  { label: 'Anggota', href: '#anggota' },
  { label: 'Galeri', href: '#galeri' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#beranda" className="flex items-center gap-3">
          <img
            src="/logo-chakramaya.png"
            alt="Logo Chakramaya"
            className="h-9 w-auto object-contain"
          />
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-wider text-chakramaya-navy">
              CHAKRAMAYA
            </span>
            <span className="block text-xs font-medium text-slate-500">
              Informatika A
            </span>
          </div>
        </a>

        <nav aria-label="Navigasi Utama" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-chakramaya-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigasi"
          className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 transition-colors hover:text-chakramaya-blue md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-chakramaya-surface hover:text-chakramaya-blue"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
