import { useState, useEffect } from 'react';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedCategories from '@/components/FeaturedCategories';
import About from '@/components/About';
import MenuPreview from '@/components/MenuPreview';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Reservation from '@/components/Reservation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ScrollToTop from '@/components/ScrollToTop';
import MenuPage from '@/components/MenuPage';
import AboutPage from '@/components/AboutPage';
import ReservationPage from '@/components/ReservationPage';
import GalleryPage from '@/components/GalleryPage';
import ContactPage from '@/components/ContactPage';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export type Page = 'home' | 'menu' | 'about' | 'reservation' | 'gallery' | 'contact';

function HomeSections() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <About />
      <MenuPreview />
      <Gallery />
      <Reviews />
      <Reservation />
      <Contact />
    </>
  );
}

function App() {
  const [page, setPage] = useState<Page>('home');

  const goToMenu = () => {
    setPage('menu');
    window.scrollTo({ top: 0 });
  };

  const goAbout = () => {
    setPage('about');
    window.scrollTo({ top: 0 });
  };

  const goHome = () => {
    setPage('home');
    window.scrollTo({ top: 0 });
  };

  const goReserve = () => {
    setPage('reservation');
    window.scrollTo({ top: 0 });
  };

  const goGallery = () => {
    setPage('gallery');
    window.scrollTo({ top: 0 });
  };

  const goContact = () => {
    setPage('contact');
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const menuHandler = () => goToMenu();
    const aboutHandler = () => goAbout();
    const reserveHandler = () => goReserve();
    const galleryHandler = () => goGallery();
    const contactHandler = () => goContact();
    window.addEventListener('navigate-menu', menuHandler);
    window.addEventListener('navigate-about', aboutHandler);
    window.addEventListener('navigate-reservation', reserveHandler);
    window.addEventListener('navigate-gallery', galleryHandler);
    window.addEventListener('navigate-contact', contactHandler);
    return () => {
      window.removeEventListener('navigate-menu', menuHandler);
      window.removeEventListener('navigate-about', aboutHandler);
      window.removeEventListener('navigate-reservation', reserveHandler);
      window.removeEventListener('navigate-gallery', galleryHandler);
      window.removeEventListener('navigate-contact', contactHandler);
    };
  }, []);

  return (
    <>
      <Loader />
      <Navbar onNavigateMenu={goToMenu} onNavigateAbout={goAbout} onNavigateReservation={goReserve} onNavigateGallery={goGallery} onNavigateContact={goContact} onNavigateHome={goHome} currentPage={page} />

      {page === 'menu' ? (
        <MenuPage onBack={goHome} />
      ) : page === 'about' ? (
        <AboutPage onBack={goHome} onReserve={goReserve} />
      ) : page === 'reservation' ? (
        <ReservationPage onBack={goHome} />
      ) : page === 'gallery' ? (
        <GalleryPage onBack={goHome} />
      ) : page === 'contact' ? (
        <ContactPage onBack={goHome} onReserve={goReserve} />
      ) : (
        <main>
          <HomeSections />
        </main>
      )}

      {page === 'home' && <Footer />}
      <FloatingWhatsApp />
      <ScrollToTop />
    </>
  );
}

export default App;
