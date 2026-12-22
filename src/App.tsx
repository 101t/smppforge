import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Platform from './pages/Platform';
import Solutions from './pages/Solutions';
import Security from './pages/Security';
import Compare from './pages/Compare';
import MigrateJasmin from './pages/MigrateJasmin';
import Pricing from './pages/Pricing';
import Company from './pages/Company';
import Contact from './pages/Contact';
import Slides from './pages/Slides';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import License from './pages/License';
import NotFound from './pages/NotFound';
import { headTags, NOT_FOUND, routeFor, type RouteMeta } from './seo';

/** Reuse the prerendered head on arrival, then replace its route metadata on navigation. */
function useRouteMeta(meta: RouteMeta) {
  useEffect(() => {
    if (document.head.querySelector('title')?.getAttribute('data-route-seo') === meta.path) return;

    const template = document.createElement('template');
    template.innerHTML = headTags(meta);
    document.head.querySelectorAll('[data-route-seo]').forEach(tag => tag.remove());
    document.head.append(template.content);
  }, [meta]);
}

// Adding a route? Add its metadata to ROUTES in seo.ts — the prerender script and sitemap read it from there.
export default function App() {
  const location = useLocation();
  const { pathname, hash } = location;
  const meta = routeFor(pathname);
  useRouteMeta(meta);

  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  if (meta === NOT_FOUND) return <NotFound />;

  const routeLocation = pathname === meta.path ? undefined : { ...location, pathname: meta.path };
  return (
    <Routes location={routeLocation}>
      <Route path="/" element={<Home />} />
      <Route path="/platform" element={<Platform />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/security" element={<Security />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/migrate-from-jasmin" element={<MigrateJasmin />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/company" element={<Company />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/slides/:deck" element={<Slides />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/license" element={<License />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
