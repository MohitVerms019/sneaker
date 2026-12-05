import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Collection from './pages/Collection.jsx';
import Studio from './pages/Studio.jsx';
import MyDesigns from './pages/MyDesigns.jsx';
import DesignPreview from './pages/DesignPreview.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-neutral-400">Error 404</p>
      <h1 className="mt-4 font-display text-[clamp(3rem,9vw,7rem)] font-black uppercase leading-[0.82] tracking-[-0.05em]">
        Off the
        <br />
        track<span className="text-volt">.</span>
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-500">
        That page does not exist. Head back to the collection and pick a silhouette instead.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-ink px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-paper transition hover:bg-neutral-800"
        >
          Back home
        </Link>
        <Link
          to="/collection"
          className="rounded-full border border-black/15 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-ink"
        >
          View collection
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/studio/:sneakerId" element={<Studio />} />
          <Route path="/designs" element={<MyDesigns />} />
          <Route path="/designs/:designId" element={<DesignPreview />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
