import { useState } from 'react';

export default function Formations() {
  const [activeNumeric, setActiveNumeric] = useState<number | null>(null);
  const [activeAudio, setActiveAudio] = useState<number | null>(null);

  const formationsNumeriques = [
    { title: 'Marketing Digital', image: '/OIP (6).webp' },
    { title: 'Community Management', image: '/télécharger (4).webp' },
    { title: 'Communication Digitale', image: '/télécharger (5).webp' },
    { title: 'Intelligence Artificielle', image: '/télécharger (2).webp' },
    { title: 'Informatique Bureautique', image: '/OIP (4).webp' },
    { title: 'Graphisme & Design', image: '/OIP (2).webp' },
    { title: 'Développement Web & Mobile', image: '/OIP (1).webp' },
    { title: 'Systèmes & Réseaux', image: '/OIP (7).webp' },
    { title: 'Maintenance Informatique', image: '/OIP (5).webp' },
    
  ];

  const formationsAudiovisuelles = [
    { title: 'Montage Vidéo', image: 'public/télécharger.webp' },
    { title: 'Réalisation', image: 'public/télécharger (6).webp' },
    { title: 'Photographie', image: '/OIP (5).webp' },
    { title: 'Production Audiovisuelle', image: '/OIP (9).webp' },
    { title: 'Cadrage', image: '/OIP (9).webp' },
   
  ];

  return (
    <section id="formations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#001a5c] mb-4 text-center">
          Nos Formations
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Des formations pratiques et innovantes pour développer vos compétences digitales et audiovisuelles
        </p>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Formations Numériques */}
          <div className="bg-[#001a5c] rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="p-8 text-white">
              <h3 className="text-3xl font-bold mb-4 text-center">Formations Numériques</h3>
              <p className="text-lg leading-relaxed max-w-lg mx-auto text-center mb-8">
                Nos formations numériques sont 100% pratiques et accessibles depuis un ordinateur ou un smartphone.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formationsNumeriques.map((formation, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveNumeric(index)}
                    className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer shadow transition-transform transform hover:scale-105 animate-fade-in-up`}
                    style={{
                      animationDelay: `${index * 0.2}s`,
                      animationFillMode: 'forwards',
                      backgroundColor: activeNumeric === index ? '#ffffff' : 'rgba(255,255,255,0.1)',
                      color: activeNumeric === index ? '#001a5c' : '#ffffff',
                    }}
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden shadow">
                      <img
                        src={formation.image}
                        alt={formation.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-medium">{formation.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Formations Audiovisuelles */}
          <div className="bg-[#f9a825] rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="p-8 text-white">
              <h3 className="text-3xl font-bold mb-4 text-center">Formations Audiovisuelles</h3>
              <p className="text-lg leading-relaxed max-w-lg mx-auto text-center mb-8">
                Ces formations permettent de valoriser les talents et produire des contenus créatifs.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formationsAudiovisuelles.map((formation, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveAudio(index)}
                    className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer shadow transition-transform transform hover:scale-105 animate-fade-in-up`}
                    style={{
                      animationDelay: `${index * 0.2}s`,
                      animationFillMode: 'forwards',
                      backgroundColor: activeAudio === index ? '#ffffff' : 'rgba(255,255,255,0.1)',
                      color: activeAudio === index ? '#001a5c' : '#ffffff',
                    }}
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden shadow">
                      <img
                        src={formation.image}
                        alt={formation.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-medium">{formation.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center mt-12">
  <a
    href="/galerie"
    className="inline-block bg-[#f9a825] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#ffd700] transition-colors shadow-md"
  >
    Nos Galeries Photo
  </a>
</div>

    </section>
    
  );
}
