import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="py-5 text-center">
      <h1 className="display-1 fw-bold" style={{ color: 'var(--accent-red, #cd2c2e)' }}>
        404
      </h1>
      <h2 className="h3 mb-3" style={{ color: 'var(--bleu-fonce)' }}>
        Page non trouvée
      </h2>
      <p className="mb-4">
        Oups ! La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Link
        to="/"
        className="btn text-white rounded-3 px-4"
        style={{ backgroundColor: 'var(--bleu-principal)' }}
      >
        Retour à l'accueil
      </Link>
    </section>
  );
};

export default NotFound;
