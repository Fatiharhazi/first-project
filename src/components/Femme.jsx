import 'bootstrap/dist/css/bootstrap.min.css';
import { useSelector } from 'react-redux';
import Produit from './Produit';
import '../styles/produits.css';

export default function Femme() {
  const produits = useSelector((state) => state.produits.produits);
  const produitFemmeFiltered = produits.filter((p) => p.genre === 'femme');

  return (
    <section className="produits-section">
      <h2>Produits pour les femmes</h2>
      <div className="produits-grid">
        {produitFemmeFiltered.map((p) => (
          <Produit key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
