import { useState } from "react";
import { Users, Target, ShieldCheck, HelpCircle } from "lucide-react";

export default function About() {
  // état pour suivre quel rectangle est actif
  const [activeCard, setActiveCard] = useState<string | null>(null);

  // fonction pour gérer le clic
  const handleClick = (id: string) => {
    setActiveCard(activeCard === id ? null : id);
  };

  // style dynamique pour les cartes
  const getCardClass = (id: string) => {
    const base =
      "rounded-xl shadow-lg p-8 flex flex-col items-center text-center cursor-pointer transition-all duration-700 border-4"; // ✅ ajout border
    const active =
      "bg-gradient-to-r from-[#001a5c] via-[#003080] to-[#0050a5] text-white border-yellow-400 animate-pulse"; // ✅ contour jaune animé
    const inactive =
      "bg-[#f9f9f9] text-gray-700 border-blue-400 animate-pulse"; // ✅ contour bleu animé
    return `${base} ${activeCard === id ? active : inactive}`;
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-[#001a5c] mb-12 text-center">
          À propos de nous
        </h2>

        {/* Grille deux colonnes */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Qui sommes-nous */}
          <div
            className={getCardClass("qui")}
            onClick={() => handleClick("qui")}
          >
            <Users size={48} className="text-[#f9a825] mb-4" />
            <h3 className="text-2xl font-bold mb-4">Qui sommes-nous ?</h3>
            <p className="text-lg leading-relaxed text-justify">
              ADI Academy Chad est une EdTech tchadienne spécialisée dans le numérique et l'audiovisuel.
              Nous œuvrons pour l'insertion professionnelle des jeunes à travers des formations pratiques,
              accessibles et innovantes.
            </p>
          </div>

          {/* Notre Mission */}
          <div
            className={getCardClass("mission")}
            onClick={() => handleClick("mission")}
          >
            <Target size={48} className="text-[#f9a825] mb-4" />
            <h3 className="text-2xl font-bold mb-4">Notre Mission</h3>
            <p className="text-lg leading-relaxed text-justify">
              Former et accompagner les jeunes dans l’acquisition de compétences pratiques et innovantes
              dans les métiers du numérique et de l’audiovisuel, afin de favoriser leur insertion
              professionnelle et leur contribution au développement du Tchad.
            </p>
          </div>

          {/* Notre Engagement */}
          <div
            className={getCardClass("engagement")}
            onClick={() => handleClick("engagement")}
          >
            <ShieldCheck size={48} className="text-[#f9a825] mb-4" />
            <h3 className="text-2xl font-bold mb-4">Notre Engagement</h3>
            <p className="text-lg leading-relaxed text-justify">
              Nous nous engageons à offrir des formations de qualité, accessibles à tous, et à promouvoir
              l’innovation et l’excellence digitale pour construire une jeunesse compétente et autonome.
            </p>
          </div>

          {/* Pourquoi nous */}
          <div
            className={getCardClass("pourquoi")}
            onClick={() => handleClick("pourquoi")}
          >
            <HelpCircle size={48} className="text-[#f9a825] mb-4" />
            <h3 className="text-2xl font-bold mb-4">Pourquoi nous ?</h3>
            <p className="text-lg leading-relaxed text-justify">
              Parce que nous croyons en la capacité des jeunes à transformer le Tchad grâce au numérique.
              ADI Academy Chad se positionne comme un acteur majeur de la transformation digitale, en
              rapprochant la technologie de la jeunesse et en favorisant leur créativité et leur insertion
              professionnelle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
