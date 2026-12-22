import { useEffect } from 'react';
import { clientConfig } from './clientConfig';
import { RouterProvider, useRouter } from './lib/router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BlogsPage } from './pages/BlogsPage';
import { ContactPage } from './pages/ContactPage';
import { BookPage } from './pages/BookPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': `${clientConfig.clinicFullName} — ${clientConfig.location}`,
  '/about': `About Us | ${clientConfig.clinicFullName}`,
  '/services': `Our Dental Services | ${clientConfig.clinicFullName}`,
  '/blogs': `Dental Health Blog | ${clientConfig.clinicFullName}`,
  '/contact': `Contact Us | ${clientConfig.clinicFullName}`,
  '/book': `Book an Appointment | ${clientConfig.clinicFullName}`,
};

function AppShell() {
  const { pathname } = useRouter();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[pathname] ??
      `${clientConfig.clinicFullName} — ${clientConfig.location}`;
  }, [pathname]);

  const renderPage = () => {
    switch (pathname) {
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/blogs':
        return <BlogsPage />;
      case '/contact':
        return <ContactPage />;
      case '/book':
        return <BookPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7fafc] text-[#334155]">
      <SiteHeader />
      <main className="flex-1">{renderPage()}</main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
