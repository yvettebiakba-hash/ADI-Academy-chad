import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App.tsx';
import PartnershipForm from './components/PartnershipForm.tsx'; // <-- nouveau composant
import Galerie from './components/Galerie.tsx'; // <-- ta galerie
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Page d’accueil */}
        <Route path="/" element={<App />} />

        {/* Page du formulaire de partenariat */}
        <Route path="/partnership-form" element={<PartnershipForm />} />

        {/* Page galerie */}
        <Route path="/galerie" element={<Galerie />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
