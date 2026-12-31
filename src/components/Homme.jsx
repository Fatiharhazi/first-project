import 'bootstrap/dist/css/bootstrap.min.css';
import { useSelector } from 'react-redux';
import Produit from './Produit';
import '../styles/produits.css';

export default function Homme() {
  const produits = useSelector((state) => state.produits.produits);
  const produitHommeFiltered = produits.filter((p) => p.genre === 'homme');

  return (
    <section className="produits-section">
      <h2>Produits pour les hommes</h2>
      <div className="produits-grid">
        {produitHommeFiltered.map((p) => (
          <Produit key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
