import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Home    from './pages/Home';
import Courses from './pages/Courses';
import About   from './pages/About';
import Contact from './pages/Contact';
import Login   from './pages/Login';
import './styles/global.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home    />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about"   element={<About   />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login"   element={<Login   />} />
        <Route path="*" element={
          <main style={{ textAlign:'center', padding:'6rem 1rem', minHeight:'60vh' }}>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'4rem', color:'var(--color-primary)' }}>404</h1>
            <p style={{ color:'var(--color-text-muted)', fontSize:'1.1rem', margin:'1rem 0 2rem' }}>
              Page not found.
            </p>
            <a href="/" className="btn btn-primary">Go Home</a>
          </main>
        } />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
