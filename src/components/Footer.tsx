import { Mail, Phone, Facebook, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gradient-to-br from-[#001a5c] to-[#003087] text-white pt-12 pb-6" // ✅ réduit le padding
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8"> {/* ✅ réduit gap et margin */}
          {/* Bloc logo et description */}
          <div>
            <img
              src="/ADI.jpg"
              alt="ADI Academy Chad"
              className="h-16 w-auto mb-4 bg-white p-2 rounded-lg" // ✅ réduit taille logo
            />
            <h3 className="text-xl font-bold mb-3 text-[#f9a825]">ADI Academy Chad</h3>
            <p className="text-base mb-2">Audace - Innovation - Excellence</p>
            <p className="text-white/90 text-sm">
              LE SAVOIR AU SERVICE DE VOTRE CONFORT DIGITAL
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#f9a825]">Liens Rapides</h3>
            <ul className="space-y-2">
              {[
                { label: 'Accueil', id: 'accueil' },
                { label: 'À propos', id: 'about' },
                { label: 'Formations', id: 'formations' },
                { label: 'Activités', id: 'activities' },
                { label: 'Distinctions', id: 'distinctions' },
                { label: 'Partenaires', id: 'partners' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-white/90 hover:text-[#f9a825] transition-colors text-base"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Réseaux sociaux */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#f9a825]">Contact</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Mail size={20} className="text-[#f9a825]" />
                <div className="text-sm">
                  <a href="mailto:info@adiacademy.com" className="hover:text-[#f9a825] transition-colors">
                    info@adiacademy.com
                  </a>
                  <br />
                  <a href="mailto:contact@adiacademy.com" className="hover:text-[#f9a825] transition-colors">
                    contact@adiacademy.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={20} className="text-[#f9a825]" />
                <a href="tel:+23569290771" className="hover:text-[#f9a825] transition-colors text-sm">
                  +235 69 29 07 71
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={20} className="text-[#f9a825]" />
                <div className="text-sm">
                  <span className="text-white/80">WhatsApp:</span>
                  <br />
                  <a href="https://wa.me/23594579194" className="hover:text-[#f9a825] transition-colors">
                    +235 94 57 91 94
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="font-semibold mb-2 text-sm">Suivez-nous</h4>
                <div className="flex gap-3">
                  <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#f9a825] transition-colors">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#f9a825] transition-colors">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#f9a825] transition-colors">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div className="border-t border-white/20 pt-4">
          <p className="text-center text-white/80 text-sm">
            &copy; {new Date().getFullYear()} ADI Academy Chad. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
