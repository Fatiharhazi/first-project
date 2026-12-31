import React ,{useState}from 'react';
import { useSelector } from 'react-redux';

import '../styles/admin.css';



function Admin() {
  const commandes = useSelector((state) => state.commandes.commande);

  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (password === 'admin123') {
      setIsAdmin(true);
    } else {
      alert('Mot de passe incorrect');
    }
  };

  if (!isAdmin) {
    return (
     <form onSubmit={handleLogin} className='admin-login'>
  <h2>Admin</h2>
  <input
    type='password'
    placeholder='Sizi mot de passe'
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  <button>Dkhol</button>
</form>
    );
  };
  return (
    <div className='admin container-fluid py-4 bg-white'>
      <h2 className='text-center mb-4'>Les commandes ({commandes.length})</h2>

      {commandes.length === 0 ? (
        <p className='alert alert-info text-center mb-0'>Ma kayn hta commande</p>
      ) : (
        <div className='table-responsive shadow-sm rounded'>
          <table className='table table-bordered table-striped table-hover align-middle mb-0'>
            <thead className='table-white'>
              <tr>
                <th scope='col'>id</th>
                <th scope='col'>Nom</th>
                <th scope='col'>Phone</th>
                <th scope='col'>Ville</th>
                <th scope='col'>Adresse</th>
                <th scope='col'>Produit</th>
                <th scope='col'>Quantité</th>
                <th scope='col'>Sizes</th>
                <th scope='col'>Couleurs</th>
              </tr>
            </thead>
            <tbody>
              {commandes.map((c, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{c.Client?.nomcomplet}</td>
                  <td>{c.Client?.phone}</td>
                  <td>{c.Client?.ville}</td>
                  <td>{c.Client?.adress}</td>
                  <td>{c.produits?.map((p) => p.nom).join(', ')}</td>
                  <td>{c.Quantite}</td>
                  <td>{c.Sizechoisies?.join(', ')}</td>
                  <td>{c.couleursChoisies?.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Admin;