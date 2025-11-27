import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#001a5c] via-[#f9a825] to-[#003087] shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img
              src="/ADI.jpg"
              alt="ADI Academy chad"
              className="h-16 w-auto rounded-md shadow-md"
            />
            <div className="hidden md:block">
              <h2 className="text-white font-bold text-xl">ADI Academy Chad</h2>
              <p className="text-[#f9a825] text-xs font-semibold">
                Audace - Innovation - Excellence
              </p>
            </div>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {[
              { label: 'Accueil', id: 'accueil' },
              { label: 'À propos', id: 'about' },
              { label: 'Formations', id: 'formations' },
              { label: 'Activités', id: 'activities' },
              { label: 'Distinctions', id: 'distinctions' },
              { label: 'Partenaires', id: 'partners' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-[#f9a825] transition-colors font-medium"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#f9a825] text-white px-6 py-2 rounded-full hover:bg-[#ffd700] transition-colors font-medium shadow-md"
            >
              Contact
            </button>
          </div>

          {/* Menu Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="lg:hidden bg-gradient-to-r from-[#001a5c] via-[#f9a825] to-[#003087] border-t border-gray-200">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {[
              { label: 'Accueil', id: 'accueil' },
              { label: 'À propos', id: 'about' },
              { label: 'Formations', id: 'formations' },
              { label: 'Activités', id: 'activities' },
              { label: 'Distinctions', id: 'distinctions' },
              { label: 'Partenaires', id: 'partners' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-[#f9a825] transition-colors font-medium text-left py-2"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#f9a825] text-white px-6 py-2 rounded-full hover:bg-[#ffd700] transition-colors font-medium shadow-md"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
