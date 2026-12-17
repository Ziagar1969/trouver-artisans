import { Link } from 'react-router-dom';

const ArtisanCard = ({ artisan }) => {
  const renderStars = (note) => {
    const roundedNote = Math.round(Number(note));
    return '★'.repeat(roundedNote) + '☆'.repeat(5 - roundedNote);
  };

  return (
    <article className="card h-100 border-0 shadow-sm rounded-3" style={{ backgroundColor: 'var(--bleu-clair)' }}>
      <div className="card-body d-flex flex-column justify-content-between p-4">
        
        <div>
          <h3 className="h5 fw-bold mb-2" style={{ color: 'var(--bleu-fonce)' }}>
            {artisan.name}
          </h3>

          <p className="mb-2 fw-medium" style={{ color: 'var(--bleu-principal)' }}>
            <span aria-hidden="true">{renderStars(artisan.note)}</span>{' '}
            <span>({artisan.note}/5)</span>
          </p>

                    <p className="mb-1 fw-medium"><strong>{artisan.specialty}</strong>
            
          </p>

          <p className="mb-3">
            {artisan.location}
          </p>


        </div>

        <Link 
          to={`/artisan/${artisan.id}`} 
          className="btn text-white rounded-3 mt-2 align-self-start"
          style={{ backgroundColor: 'var(--bleu-principal)' }}>Voir la fiche</Link>

      </div>
    </article>
  );
};

export default ArtisanCard;
