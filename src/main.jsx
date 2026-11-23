import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import Header from './components/Header';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './components/store';
import Footer from './components/Footer';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store} >
    <BrowserRouter>
      <Header/>

      <Footer/>
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
