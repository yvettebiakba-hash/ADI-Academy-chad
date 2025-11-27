import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Carousel from './components/Carousel';
import Stats from './components/Stats';
import About from './components/About';
import Formations from './components/Formations';
import Activities from './components/Activities';
import Distinctions from './components/Distinctions';
import Partners from './components/Partners';
import Footer from './components/Footer';



interface Slide {
  id: string;
  slide_number: number;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
}

interface Stat {
  id: string;
  label: string;
  value: string;
  order_position: number;
}

function App() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);

  useEffect(() => {
    const defaultSlides: Slide[] = [
      {
        id: '1',
        slide_number: 1,
        title: 'ADI Academy chad',
        subtitle: 'Audace - Innovation - Excellence',
        description: '',
        image_url: '/36.jpg'
      },
      {
        id: '2',
        slide_number: 2,
        title: 'LE SAVOIR AU  SERVICE DE VOTRE CONFORT DIGITAL',
        subtitle: '',
        description: 'Nous sommes une EdTech spécialisée dans l\'innovation et l\'accompagnement des jeunes vers l\'excellence digitale.',
        image_url: '/33.jpg'
      },
      {
        id: '3',
        slide_number: 3,
        title: 'Formation et Innovation',
        subtitle: '',
        description: 'Nous formons les jeunes aux métiers du numérique et de l\'audiovisuel pour favoriser leur insertion professionnelle et stimuler leur créativité.',
        image_url: '/12.jpg'
      },
      {
        id: '4',
        slide_number: 4,
        title: 'Ensemble, Bâtissons l\'Avenir',
        subtitle: '',
        description: 'ADI Academy Chad : Ensemble, bâtissons une jeunesse numérique, compétente et innovante.',
        image_url: '/7.jpg'
      },
      {
        id: '5',
        slide_number: 5,
        title: 'Rejoignez l\'Élan Digital',
        subtitle: '',
        description: 'Participez à nos formations et devenez acteur du changement technologique au Tchad.',
        image_url: 'public/35.jpg'
      },
      {
        id: '6',
        slide_number: 6,
        title: 'Au service de tous ',
        subtitle: '',
        description: 'Votre confort avec ADI Academy chad.',
        image_url: 'public/38.jpg'
      }
    ];

    const defaultStats: Stat[] = [
      { id: '1', label: 'Années d\'expérience', value: '2+', order_position: 1 },
      { id: '2', label: 'Jeunes formés', value: '600+', order_position: 2 },
      { id: '3', label: 'Femmes formées', value: '294', order_position: 3 },
      { id: '4', label: 'Hommes formés', value: '306', order_position: 4 },
      { id: '5', label: 'Insertion professionnelle', value: '10%', order_position: 5 },
      { id: '6', label: 'Partenaires', value: '15+', order_position: 6 }
    ];

    setSlides(defaultSlides);
    setStats(defaultStats);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <div id="accueil">
        <Carousel slides={slides} />
      </div>
      <Stats stats={stats} />
      <About />
      <Formations />
      <Activities />
      <Distinctions />
      <Partners />
      <Footer />
    </div>
    
  );
}

export default App;
