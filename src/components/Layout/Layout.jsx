import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import Footer from '../Footer/Footer';
import ErrorBoundary from '../common/ErrorBoundary';
import Loader from '../common/Loader';
import './Layout.css';

/**
 * Каркас сторінки: шапка і хлібні крихти нерухомі,
 * прокручується лише блок контенту.
 */
export default function Layout() {
  const contentRef = useRef(null);
  const { pathname } = useLocation();

  // При переході на нову сторінку повертаємось на початок контенту.
  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <header className="layout__header">
        <Header />
      </header>
      <Breadcrumbs />
      <main className="layout__content" ref={contentRef}>
        <div className="layout__page">
          <ErrorBoundary key={pathname}>
            <Suspense fallback={<Loader />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </div>
        <Footer />
      </main>
    </div>
  );
}
