/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import {ROUTE_META, type PageRoute} from '@/src/config/site';
import type {ServiceFilterGroup} from '@/src/data/services';
import {Header} from '@/src/components/Header';
import {Footer} from '@/src/components/Footer';
import {HomePage} from '@/src/pages/HomePage';
import {AboutPage} from '@/src/pages/AboutPage';
import {ServicesPage} from '@/src/pages/ServicesPage';
import {ProjectsPage} from '@/src/pages/ProjectsPage';
import {ContactPage} from '@/src/pages/ContactPage';

function parseLocation(): {route: PageRoute; params: URLSearchParams} {
  const pathname = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  const validRoutes: PageRoute[] = ['/', '/about', '/services', '/projects', '/contact'];
  const normalized = validRoutes.includes(pathname as PageRoute) ? (pathname as PageRoute) : '/';
  return {route: normalized, params};
}

export default function App() {
  const [locationState, setLocationState] = React.useState(parseLocation);

  React.useEffect(() => {
    const handlePopState = () => {
      setLocationState(parseLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  React.useEffect(() => {
    const meta = ROUTE_META[locationState.route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [locationState.route]);

  const navigate = React.useCallback((route: PageRoute, query?: string) => {
    const nextUrl = query ? `${route}?${query}` : route;
    window.history.pushState({}, '', nextUrl);
    setLocationState({
      route,
      params: new URLSearchParams(query || ''),
    });
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const initialServiceFilter = (locationState.params.get('filter') ||
    'all') as ServiceFilterGroup;
  const initialContactService = locationState.params.get('service') || undefined;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Header currentRoute={locationState.route} onNavigate={navigate} />

      <main className="flex-1">
        {locationState.route === '/' && <HomePage onNavigate={navigate} />}
        {locationState.route === '/about' && <AboutPage onNavigate={navigate} />}
        {locationState.route === '/services' && (
          <ServicesPage onNavigate={navigate} initialFilter={initialServiceFilter} />
        )}
        {locationState.route === '/projects' && <ProjectsPage onNavigate={navigate} />}
        {locationState.route === '/contact' && (
          <ContactPage initialService={initialContactService} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
