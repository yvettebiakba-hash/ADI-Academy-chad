import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function Activities() {
  const activities = [
     {
      title: "Journée de l’Entrepreneuriat Féminin",
      description:
        "le 22 novembre 2025, Amina Beya Hissein, PDG de ADI Academy Tchad, a participé en tant que panéliste. Elle y a souligné l’importance des formations aux métiers du numérique.",
      date: "2025",
      image: "public/a5.jpg",
    },
    {
      title: "Forum des Jeunes Femmes",
      description:
        "Participation et appui logistique et technique à la mobilisation et la formation des jeunes femmes organisé par l'association Summum de l'Excellence.",
      date: "2024",
      image: "/16.jpg",
    },
    {
      title: "Conférences et Panels",
      description:
        "Contribution aux panels et conférences visant à sensibiliser la jeunesse tchadienne aux métiers du numérique.",
      date: "Avril 2024",
      image: "/IMG1.jpg",
    },
    {
      title: "Journée Internationale des Femmes et Filles de Science",
      description:
        "Partenaire officiel. Soutien actif et formation à l'utilisation des outils numériques lors de cette journée.",
      date: "Février 2025",
      image: "/46.jpg",
    },
    {
      title: "Appui aux Associations Locales",
      description:
        "ADI Academy Chad accompagne les associations locales à travers des formations professionnelles et des ateliers de partage d'expériences.",
      date: "Avril 2024",
      image: "/IMG2.jpg",
    },
    {
      title: "Formation JIF - Journée Internationale des Femmes",
      description:
        "Formation et accompagnement de plus de 100 jeunes femmes entrepreneures. Une série de formations dans le domaine du numérique pour célébrer la JIF.",
      date: "Mars 2025",
      image: "/23.jpg",
    },
    {
      title: "Exposition d'ADI Academy Chad au Forum #YouthConnekt",
      date: "du 13 au 15 octobre 2025",
      image: "public/363.jpg",
    },
    {
      title: "ADI chad soutien des initiatives concert éducatif",
      date: "2025",
      image: "public/03c.jpg",
    },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(activities.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const startIndex = currentPage * itemsPerPage;
  const visibleActivities = activities.slice(startIndex, startIndex + itemsPerPage);

  // ✅ Animation du texte d'introduction
  const [animatedText, setAnimatedText] = useState('');
  const fullText =
    "ADI Academy Chad soutient activement les initiatives locales, la mobilisation des femmes et la formation des jeunes dans le domaine du numérique.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setAnimatedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="activities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#001a5c] mb-4 text-center">
          Nos Réalisations
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto min-h-[40px]">
          {animatedText}
          <span className="animate-pulse">|</span>
        </p>

        <div className="max-w-7xl mx-auto relative">
          {/* Grille des activités visibles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {visibleActivities.map((activity, index) => (
              <div
                key={index}
                className="rounded-2xl shadow-lg overflow-hidden relative group"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay dégradé sombre pour lisibilité */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={20} />
                    <span className="text-sm font-semibold">{activity.date}</span>
                  </div>
                  <h3 className="text-xl font-bold">{activity.title}</h3>
                  <p className="text-sm mt-2">{activity.description}</p>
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
