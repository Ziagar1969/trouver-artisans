import { useSearchParams } from 'react-router-dom';
import { getAllArtisans, getArtisansByCategory, searchArtisans } from '../services/artisanService';
import ArtisanCard from '../components/ArtisanCard';

const ArtisansList = () => {
    // 1. On lit l'URL grâce à useSearchParams (il renvoie un tableau, on prend le 1er élément)
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category'); // Lit ?category=...
    const search = searchParams.get('search');     // Lit ?search=...

    // 2. On choisit quelle fonction de artisanService appeler selon l'URL
    const artisans = category
        ? getArtisansByCategory(category)
        : search
            ? searchArtisans(search)
            : getAllArtisans();

              const titrePage = category
    ? `Artisans : ${category}`
    : search
      ? `Résultats pour « ${search} »`
      : 'Tous nos artisans';


    // 3. Le return renvoie uniquement le HTML à afficher à l'écran !
    return (
        <div> {/* enclosing tag */}
                <h1 className="mb-4" style={{ color: 'var(--bleu-fonce)' }}>
                    {titrePage}
                </h1>

                {artisans.length === 0 ? (
        <p className="alert alert-info">
          Aucun artisan ne correspond à votre recherche.
        </p>
                ) : (    

                <div className="row g-4">
                    {artisans.map((artisan) => (
                        <div key={artisan.id} className="col-12 col-md-6 col-lg-4">
                            <ArtisanCard artisan={artisan} />
                        </div> /* Fin key */
                    ))}
                </div> /* Fin row */

                )}
                
            </div> /* Fin enclosing tag */
                


        
    );
};

export default ArtisansList;
