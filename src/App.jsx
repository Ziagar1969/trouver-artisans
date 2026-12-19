import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer'
import Accueil from './pages/Accueil';
import ArtisansList from './pages/ArtisansList';
import ArtisanDetail from './pages/ArtisanDetail';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';
function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />

        <main className="container my-5 flex-grow-1 d-lg-flex flex-lg-column justify-content-lg-center">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/artisans" element={<ArtisansList />} />
            <Route path="/artisan/:id" element={<ArtisanDetail />} />
            <Route path="/mentions-legales" element={<LegalPage />} />
            <Route path="/donnees-personnelles" element={<h1>Données personnelles</h1>} />
            <Route path="/accessibilite" element={<h1>Accessibilité</h1>} />
            <Route path="/cookies" element={<h1>Cookies</h1>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
