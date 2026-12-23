import React, { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import properties from './data/properties';
import {
  TrustBar,
  Header,
  Footer,
  CompareFloat,
  MobileBottomNav,
  Toast,
} from './components/Layout';
import Home from './pages/Home';
import Listing from './pages/Listing';
import Detail from './pages/Detail';
import {
  About,
  Agents,
  Services,
  Contact,
  ListProperty,
  Saved,
  Compare,
  CalculatorPage,
  FAQ,
  Legal,
} from './pages/StaticPages';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search]);
  return null;
}

export default function App() {
  const loc = useLocation();

  useEffect(() => {
    const path = loc.pathname;
    const isDetail = path.startsWith('/property/');
    const property = isDetail ? properties.find((x) => x.id === path.split('/').pop()) : null;

    const titles = {
      '/': 'ESTATELY India — Signature Real Estate & Advisory',
      '/properties': 'Explore Properties — ESTATELY India',
      '/about': 'About Us — ESTATELY India',
      '/agents': 'Advisory Team — ESTATELY India',
      '/services': 'Advisory Services — ESTATELY India',
      '/contact': 'Contact Advisory — ESTATELY India',
      '/list-property': 'List Your Property — ESTATELY India',
      '/saved': 'Shortlisted Properties — ESTATELY India',
      '/compare': 'Compare Properties — ESTATELY India',
      '/calculator': 'Home Loan & EMI Planner — ESTATELY India',
      '/faq': 'FAQs — ESTATELY India',
      '/privacy': 'Privacy Policy — ESTATELY India',
      '/terms': 'Terms & RERA — ESTATELY India',
    };

    document.title = property
      ? `${property.title} (${property.city}) — ESTATELY India`
      : titles[path] || 'ESTATELY India — Signature Real Estate';
  }, [loc.pathname]);

  return (
    <>
      <ScrollToTop />
      <TrustBar />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Listing />} />
        <Route path="/property/:id" element={<Detail />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/about" element={<About />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/list-property" element={<ListProperty />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Legal />} />
        <Route path="/terms" element={<Legal terms />} />
        <Route
          path="*"
          element={
            <main className="page">
              <h1>Page not found</h1>
              <Link to="/" className="darkBtn" style={{ marginTop: 16 }}>
                Return home
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />
      <CompareFloat />
      <MobileBottomNav />
      <Toast />
    </>
  );
}
