import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer'
import Accueil from './pages/Accueil';
import ArtisansList from './pages/ArtisansList';

function App() {
  return (
    <BrowserRouter>
<Header/>

      <main className="container my-5" style={{ minHeight: '60vh' }}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/artisans" element={<ArtisansList />} />
          <Route path="/artisan/:id" element={<h1>Fiche artisan (en cours)</h1>} />
          <Route path="/mentions-legales" element={<h1>Mentions légales</h1>} />
          <Route path="/donnees-personnelles" element={<h1>Données personnelles</h1>} />
          <Route path="/accessibilite" element={<h1>Accessibilité</h1>} />
          <Route path="/cookies" element={<h1>Cookies</h1>} />
          <Route path="*" element={<h1>404 - Page introuvable</h1>} />
                  </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
