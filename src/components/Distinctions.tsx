import { useState, useEffect } from 'react';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Distinctions() {
  const distinctions = [
    {
      title: "Prix d'Excellence",
      subtitle: "Salon International de la Diaspora Africaine",
      image: "/40 (2).jpg",
      description: `Décerné lors du Salon International de la Diaspora Africaine à AMINA BEYA HISSEIN,
      PDG de ADI Academy Chad. En reconnaissance de son engagement dans le développement du numérique et de l'audiovisuel au Tchad.`,
    },
    {
      title: "Attestation de Reconnaissance",
      subtitle: "AEPF-Tchad - Février 2025",
      image: "/44.jpg",
      description: `Remise par l'Association pour l'Éducation et la Promotion de la Femme (AEPF-Tchad).
      Pour la contribution d'ADI Academy Chad en tant que partenaire officiel de l'événement STEM POUR ELLE.`,
    },
    {
      title: "Signature de Convention",
      subtitle: "ADI Chad & ATEFE",
      image: "/45.jpg",
      description: `Signature de convention de partenariat entre ADI Chad et l'Association Tchadienne pour l'Épanouissement de la Femme et l'Enfant (ATEFE).`,
    },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(distinctions.length / itemsPerPage);

  // Animation du texte mot à mot
  const [animatedText, setAnimatedText] = useState('');
  const fullText = "Reconnaissance de notre engagement dans le développement du numérique au Tchad";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setAnimatedText(fullText.slice(0, index + 1)); // ✅ sous-chaîne correcte
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const startIndex = currentPage * itemsPerPage;
  const visibleDistinctions = distinctions.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section id="distinctions" className="py-20 bg-gradient-to-br from-[#001a5c] to-[#003087]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Distinctions
        </h2>
        <p className="text-xl text-white/90 text-center mb-16 max-w-3xl mx-auto min-h-[40px]">
          {animatedText}
          <span className="animate-pulse">|</span>
        </p>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visibleDistinctions.map((item, index) => (
              <div
                key={index}
                className="rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="relative group flex justify-center items-center bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto max-h-[220px] md:max-h-[280px] lg:max-h-[320px] object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4 text-white animate-pulse">
                    <Award size={32} className="mb-1" />
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.subtitle}</p>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <p className="text-gray-700 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Flèches navigation */}
          <button
            onClick={prevPage}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white text-[#001a5c] p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all"
            aria-label="Previous page"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextPage}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white text-[#001a5c] p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all"
            aria-label="Next page"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicateurs de page */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentPage
                    ? 'bg-[#f9a825] w-8'
                    : 'bg-gray-300 w-3 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
