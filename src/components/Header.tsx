import * as React from 'react';
import {Menu, X} from 'lucide-react';
import {SITE_CONFIG, type PageRoute} from '@/src/config/site';
import {Button} from '@/src/components/ui/button';
import {cn} from '@/src/lib/utils';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: {label: string; route: PageRoute}[] = [
  {label: 'Home', route: '/'},
  {label: 'About', route: '/about'},
  {label: 'Services', route: '/services'},
  {label: 'Projects', route: '/projects'},
  {label: 'Contact', route: '/contact'},
];

export function Header({currentRoute, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
        >
          {SITE_CONFIG.shortBrand}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]',
                  isActive
                    ? 'text-[#0369A1] font-semibold'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#0369A1]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="aqua"
            size="sm"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('/contact');
            }}
            className="hidden sm:inline-flex"
          >
            Request a Service
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#0B1F3A] hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex h-11 items-center rounded-md px-3 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#F0F9FF] text-[#0369A1] font-semibold'
                    : 'text-slate-700 hover:bg-[#F7F7F5] hover:text-[#0B1F3A]'
                )}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2">
            <Button
              variant="aqua"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/contact');
              }}
            >
              Request a Service
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
