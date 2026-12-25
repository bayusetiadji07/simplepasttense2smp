import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/app';

interface TopBarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  primaryLabel: string;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'landing', label: 'Beranda' },
  { route: 'dashboard', label: 'Dashboard' },
  { route: 'map', label: 'Peta' },
  { route: 'profile', label: 'Profil' },
  { route: 'report', label: 'Laporan' },
];

export function TopBar({
  currentRoute,
  onNavigate,
  primaryLabel,
  onPrimaryAction,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-[#FFFDF5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="font-display text-lg font-bold tracking-tight text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Simple Past Adventure
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const active =
              currentRoute === item.route ||
              (item.route === 'map' && currentRoute === 'level') ||
              (item.route === 'report' && (currentRoute === 'assessment' || currentRoute === 'diagnostic'));
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  active
                    ? 'text-[#1E3A8A] font-semibold'
                    : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-[#0D9488]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on <md) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#1E40AF] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            {primaryLabel}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1E3A8A] md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer (only visible when toggled) */}
      {menuOpen && (
        <nav
          className="border-b border-slate-200 bg-white px-4 py-3 shadow-md md:hidden"
          aria-label="Menu Mobile"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'bg-[#1E3A8A]/8 text-[#1E3A8A] font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onPrimaryAction();
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#1E3A8A] px-4 text-sm font-semibold text-white cursor-pointer"
            >
              {primaryLabel}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
