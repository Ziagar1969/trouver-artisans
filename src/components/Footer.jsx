import '../styles/custom.css';
import { Link } from "react-router-dom"; 

const Footer = () => {
    return (
       <footer className="py-5 mt-5 text-white" style={{ backgroundColor: "var(--bleu-fonce)"}}>
       <div className="container-fluid px-4 px-lg-5">

        <div className="row gy-4 text-center text-md-start align-items-center">

        {/* Colonne 1 : Le Logo */}
          <div className="col-12 col-md-4">
            <Link to="/public/Logo.png">
              <img className="bg-white rounded-3 p-2" 
                src="/Logo.png" 
                 
                alt="Trouve ton artisan - Région Auvergne-Rhône-Alpes" 
                style={{ maxWidth: '180px', backgroundColor: "white", padding: "8px 12px" }} 
              />
            </Link>
          </div>

                    {/* Colonne 2 : Les 4 liens des pages légales */}
          <div className="col-12 col-md-4">
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/mentions-legales" className="text-white text-decoration-none">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/données-personnelles" className="text-white text-decoration-none">Données personnelles</Link>
              </li>
              <li>
                <Link to="/Accessibilite" className="text-white text-decoration-none">Accessibilité</Link>
              </li>
              <li>
                <Link to="/cookies" className="text-white text-decoration-none">Cookies</Link>
              </li>
            
            </ul>
          </div> {/* Div qui entoure la ul 'Mentions Légales' */}

                    {/* Colonne 3 : L'adresse de Lyon */}
          <div className="col-12 col-md-4 text-md-end">
            <p className="mb-1 fw-bold">Lyon</p>
            <address className="mb-0 small fst-normal">
              101 cours Charlemagne<br />
              CS 20033<br />
              69269 LYON CEDEX 02<br />
              France<br />
              <a href="tel:+33426734000" className="text-white text-decoration-none">
                +33 (0)4 26 73 40 00
              </a>
            </address>
          </div> {/* Fin colonne adresse */}





        </div> {/* Fin row */}
        </div> {/* Fin container */}

       </footer>
    )
}; 
export default Footer;