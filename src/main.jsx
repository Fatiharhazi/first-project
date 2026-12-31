import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './styles/index.css'
import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import {store} from './Redux/Store';
import Footer from './components/Footer';
import Femme from './components/Femme';
import Homme from './components/Homme';
import Hoodies from './components/Hoodies';
import T_shirts from './components/T-shirts';
import Accueil from './components/Accueil';
import Soldes from './components/Soldes';
import Search from './components/Search';
import Panier from './components/Panier';
import ProduitCommonder from './components/ProduitCommonder';
import Admin from './components/Admin';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store} >
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/Femme"  element={<Femme />} />
          <Route path="/Homme"   element={<Homme />} />
          <Route path='/Hoodies' element={<Hoodies />}/>
          <Route path='/T-Shirts'  element={ <T_shirts/>}/>
          <Route path='/' element={<Accueil/>}/>
          <Route path='/soldes' element={<Soldes />} />
          <Route path='/search' element={<Search />} />
          <Route path='/Panier' element={<Panier />} />
          <Route path='/produitCommonder/:id' element={<ProduitCommonder/>}/>
          <Route path='/Admin'  element={<Admin/>}/>
      </Routes>
        <Footer />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
