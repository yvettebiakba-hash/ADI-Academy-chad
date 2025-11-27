import { useEffect, useState } from "react";

export default function Partners() {
  const partners = [
    "/a.jpg", "/b.jpg", "/c.jpg", "/d.jpg", "/de.jpg",
    "/f.jpg", "/g.jpg", "/h.jpg", "/i.jpg",
    "/m.jpg", "/p.jpg", "/q.jpg", "/r.jpg", "/s.jpg",
    "/t.jpg", "/te.jpg", "/v.jpg", "/x.jpg",
  ];

  // Animation mot à mot
  const title = "Nos Partenaires";
  const description =
    "ADI Academy Chad collabore avec plus de 20 partenaires institutionnels, associatifs et techniques pour renforcer la formation et l'insertion des jeunes.";

  const [titleWords, setTitleWords] = useState([]);
  const [descWords, setDescWords] = useState([]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < title.split(" ").length) {
        setTitleWords((prev) => [...prev, title.split(" ")[i]]);
      } else {
        clearInterval(interval);
      }
      i++;
    }, 300);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < description.split(" ").length) {
        setDescWords((prev) => [...prev, description.split(" ")[i]]);
      } else {
        clearInterval(interval);
      }
      i++;
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="partners" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        {/* Titre animé */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#001a5c] mb-4">
          {titleWords.join(" ")}
        </h2>

        {/* Texte animé */}
        <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto">
          {descWords.join(" ")}
        </p>

        {/* Bande défilante */}
        <div className="overflow-hidden relative w-full">
          <div className="flex animate-scroll">
            {partners.concat(partners).map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-40 h-24 mx-4 bg-white rounded-lg shadow-md flex items-center justify-center"
              >
                <img
                  src={partner}
                  alt={`Partenaire ${index + 1}`}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Section Devenez Partenaire */}
        <div className="mt-12 p-6 bg-gradient-to-r from-[#001a5c] to-[#003087] rounded-xl text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Devenez Partenaire</h3>
          <p className="text-lg mb-6">
            Rejoignez-nous dans notre mission d'accompagner la jeunesse tchadienne vers l'excellence digitale
          </p>
          <a
            href="/partnership-form"   // redirection vers la nouvelle page
            className="inline-block bg-[#f9a825] text-white px-8 py-3 rounded-full hover:bg-[#e69500] transition-colors font-semibold"
          >
            Nous Contacter
          </a>
        </div>
      </div>

      {/* Animation CSS */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          display: flex;
          width: calc(200%);
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
