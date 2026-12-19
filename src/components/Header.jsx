import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/artisans?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
   <header className="sticky-top py-2 mt-0 shadow-sm" style={{ backgroundColor: 'var(--bleu-clair)' }}>

      <nav className="navbar navbar-expand-lg container-fluid px-4 px-lg-5 align-items-center">

        
        {/* 1. Le Logo (renvoie vers l'accueil "/") */}
        <Link className="navbar-brand m-3 ms-0 p-0" to="/">
          <img
                     src="/Logo.png"
            alt="Trouve ton artisan - Région Auvergne-Rhône-Alpes"
            style={{ width: '180px', height: 'auto',}}
          />
        </Link>


        {/* 2. Bouton Menu Burger (visible uniquement sur Tablette & Mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Ouvrir le menu de navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 3. Contenu repliable : 4 catégories + Barre de recherche */}
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto mb-3 mb-lg-0 me-lg-4 gap-lg-3 fw-medium">
            <li className="nav-item">
              <Link to="/artisans?category=Bâtiment" className="nav-link" style={{ color: 'var(--bleu-fonce)' }}>
                Bâtiment
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/artisans?category=Services" className="nav-link" style={{ color: 'var(--bleu-fonce)' }}>
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/artisans?category=Fabrication" className="nav-link" style={{ color: 'var(--bleu-fonce)' }}>
                Fabrication
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/artisans?category=Alimentation" className="nav-link" style={{ color: 'var(--bleu-fonce)' }}>
                Alimentation
              </Link>
            </li>
          </ul>

          {/* 4. Barre de recherche */}
          <form className="d-flex" role="search" onSubmit={handleSearch}>
            <input
              className="form-control rounded-pill me-2"
              type="search"
              placeholder="Rechercher un artisan..."
              aria-label="Rechercher un artisan"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="btn text-white rounded-pill px-3"
              type="submit"
              style={{ backgroundColor: 'var(--bleu-principal)' }}
              aria-label="Lancer la recherche"
            >
              🔍
            </button>
          </form>
        </div>

      </nav>
    </header>
  );
};

export default Header;
