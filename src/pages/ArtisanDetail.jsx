import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArtisanById } from '../services/artisanService';

const ArtisanDetail = () => {
  // BLOC 1 : Récupérer l'artisan grâce à son id dans l'URL (/artisan/:id)
  const { id } = useParams();
  const artisan = getArtisanById(id);

  // Mémoire du formulaire de contact
  const [nom, setNom] = useState('');
  const [objet, setObjet] = useState('');
  const [message, setMessage] = useState('');
  const [envoye, setEnvoye] = useState(false);

  // Si l'id n'existe pas dans datas.json
  if (!artisan) {
    return (
      <div className="text-center my-5">
        <h2>Artisan introuvable</h2>
        <Link to="/" className="btn btn-aura mt-3">Retour à l'accueil</Link>
      </div>
    );
  }

  // Fonction pour les étoiles
  const renderStars = (note) => {
    const roundedNote = Math.round(Number(note));
    return '★'.repeat(roundedNote) + '☆'.repeat(5 - roundedNote);
  };

  // BLOC 2 : Action quand on clique sur "Envoyer"
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    setEnvoye(true);    // Affiche le message vert de confirmation
    setNom('');         // Vide les champs
    setObjet('');
    setMessage('');
  };

  // BLOC 3 : Affichage des 2 colonnes (comme sur ta maquette Figma)
  return (
    <div>
      <div className="row g-4">
        
        {/* COLONNE GAUCHE : Identité + À propos */}
        <div className="col-12 col-lg-6">
          <div className="p-4 rounded-3 shadow-sm mb-4" style={{ backgroundColor: 'var(--bleu-clair)' }}>
            <h1 className="h2 fw-bold mb-2" style={{ color: 'var(--bleu-fonce)' }}>
              {artisan.name}
            </h1>
            <p className="mb-2 fw-medium" style={{ color: 'var(--bleu-principal)' }}>
              <span aria-hidden="true">{renderStars(artisan.note)}</span>{' '}
              <span>({artisan.note}/5)</span>
            </p>
            <p className="mb-1 fw-medium">{artisan.specialty}</p>
            <p className="mb-2">{artisan.location}</p>
            {artisan.website && (
              <a href={artisan.website} target="_blank" rel="noreferrer" style={{ color: 'var(--bleu-principal)' }}>
                {artisan.website}
              </a>
            )}
          </div>

          <div className="p-4 rounded-3 shadow-sm" style={{ backgroundColor: 'var(--bleu-clair)' }}>
            <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bleu-fonce)' }}>
              À propos
            </h2>
            <p className="mb-0">{artisan.about}</p>
          </div>
        </div>

        {/* COLONNE DROITE : Formulaire de contact */}
        <div className="col-12 col-lg-6">
          <div className="p-4 rounded-3 shadow-sm h-100" style={{ backgroundColor: 'var(--bleu-clair)' }}>
            <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bleu-fonce)' }}>
              Contacter {artisan.name}
            </h2>

            {envoye && (
              <div className="alert text-white fw-medium" style={{ backgroundColor: 'var(--accent-green, #82b864)' }}>
                Votre message a bien été envoyé ! L'artisan vous répondra sous 48h.
              </div>
            )}

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div className="maxLength=100">
                <label htmlFor="nom" className="form-label fw-medium">Nom</label>
                <input
                  id="nom"
                  type="text"
                  className="form-control"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                />
              </div>

              <div className="maxLength=100">
                <label htmlFor="objet" className="form-label fw-medium">Objet</label>
                <input
                  id="objet"
                  type="text"
                  className="form-control"
                  required
                  value={objet}
                  onChange={(e) => setObjet(e.target.value)}
                />
              </div>

              <div className="maxLength=1000">
                <label htmlFor="message" className="form-label fw-medium">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  className="form-control"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn text-white rounded-3 align-self-end px-4"
                style={{ backgroundColor: 'var(--bleu-principal)' }}
              >
                Envoyer
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ArtisanDetail;
