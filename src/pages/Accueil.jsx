import { getTopArtisans } from '../services/artisanService';
import ArtisanCard from '../components/ArtisanCard';


const Accueil = () => {
  // On appelle ta fonction JS pour récupérer les 3 artisans du mois
  const topArtisans = getTopArtisans();

  const steps = [
    { id: 1, texte: 'Choisir la catégorie d’artisanat dans le menu.' },
    { id: 2, texte: 'Choisir un artisan.' },
    { id: 3, texte: 'Le contacter via le formulaire de contact.' },
    { id: 4, texte: 'Une réponse sera apportée sous 48h.' },
  ];

  return (
    <div>
        <section className='mb-5'>
            <h1 className="mb-4" style={{ color: 'var(--bleu-fonce)' }}>
              Comment trouver mon artisan ?
            </h1>
            <div className='row g-3'>
                {steps.map((step) => (
                    <div key={step.id} className='col-12 col-md-6 col-lg-3'>
                        <div className='h-100 p-4 rounded-3 shadow-sm' style={{ backgroundColor: "var(--bleu-clair)"}}>
                            <span className='fw-bold fs-4 d-block mb-2' style={{ color: "var(--bleu-principal)" }}>
                              {step.id}
                            </span>
                            <p className='mb-0'>{step.texte}</p>
                        </div>
                    </div>
                ))}
            </div>

        </section>

        <section>
        <h2 className="mb-4" style={{ color: 'var(--bleu-fonce)' }}>
          Les artisans du mois
        </h2>
 <div className="row g-4">
          {topArtisans.map((artisan) => (
            <div key={artisan.id} className="col-12 col-md-6 col-lg-4">
              <ArtisanCard artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </div>
    
  );
};

    export default Accueil ; 