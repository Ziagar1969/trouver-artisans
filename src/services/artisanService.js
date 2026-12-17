import artisansData from '../data/datas.json';

// 1. Récupérer tous les artisans
export const getAllArtisans = () => {
  return artisansData;
};

// 2. Récupérer les 3 artisans du mois (ceux qui ont top === true)
export const getTopArtisans = () => {
  const topList = artisansData.filter((artisan) => {
    return artisan.top === true;
  });
  return topList.slice(0, 3);
};

// 3. Filtrer par catégorie (ex: "Bâtiment", "Services", "Fabrication", "Alimentation")
export const getArtisansByCategory = (categorieChoisie) => {
  return artisansData.filter((artisan) => {
    return artisan.category.toLowerCase() === categorieChoisie.toLowerCase();
  });
};

// 4. Trouver un seul artisan par son id (pour la fiche détaillée)
export const getArtisanById = (id) => {
  return artisansData.find((artisan) => {
    return artisan.id === id;
  });
};

// 5. Rechercher par nom, spécialité ou ville
export const searchArtisans = (termeRecherche) => {
  const motCle = termeRecherche.trim().toLowerCase();
  if (!motCle) return artisansData;

  return artisansData.filter((artisan) => {
    return (
      artisan.name.toLowerCase().includes(motCle) ||
      artisan.specialty.toLowerCase().includes(motCle) ||
      artisan.location.toLowerCase().includes(motCle)
    );
  });
};
