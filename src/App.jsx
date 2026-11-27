import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { PageMetaProvider } from './context/PageMetaContext';
import { BookingsProvider } from './context/BookingsContext';

// Сторінки завантажуються окремими частинами, щоб перший запуск був швидшим.
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const GuidesPage = lazy(() => import('./pages/GuidesPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ExcursionsPage = lazy(() => import('./pages/ExcursionsPage'));
const ExcursionPage = lazy(() => import('./pages/ExcursionPage'));
const SchedulePage = lazy(() => import('./pages/SchedulePage'));
const MyCalendarPage = lazy(() => import('./pages/MyCalendarPage'));
const ContactsPage = lazy(() => import('./pages/ContactsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <BrowserRouter>
      <PageMetaProvider>
        <BookingsProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="about/guides" element={<GuidesPage />} />
              <Route path="gallery" element={<GalleryPage />} />
              <Route path="excursions" element={<ExcursionsPage />} />
              <Route path="excursions/:id" element={<ExcursionPage />} />
              <Route path="schedule" element={<SchedulePage />} />
              <Route path="my-calendar" element={<MyCalendarPage />} />
              <Route path="contacts" element={<ContactsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BookingsProvider>
      </PageMetaProvider>
    </BrowserRouter>
  );
}
