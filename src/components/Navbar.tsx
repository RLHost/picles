import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const navLinks = [
    { name: 'Início', id: 'inicio' },
    { name: 'O Problema', id: 'problema' },
    { name: 'Sobre Nós', id: 'sobre' },
    { name: 'Cardápio', id: 'cardapio' },
    { name: 'Depoimentos', id: 'depoimentos' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}
    >
      {/* Top Bar for Desktop */}
      <div className={`hidden md:flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-medium mb-2 transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden opacity-0 mb-0' : 'text-white opacity-90'}`}>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><MapPin size={14} /> Cotia, SP</span>
          <span className="flex items-center gap-1"><Clock size={14} /> Ter-Sex: 12h-15h | Sáb-Dom: 12h-16h</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#inicio"
            onClick={(e) => scrollToSection(e, 'inicio')}
            className="flex flex-col items-center"
          >
            <span className={`font-serif text-3xl font-bold leading-none ${isScrolled ? 'text-brand-green' : 'text-white'}`}>
              Picles
            </span>
            <span className={`text-[0.65rem] tracking-[0.3em] font-sans uppercase mt-1 ${isScrolled ? 'text-brand-gray' : 'text-gray-200'}`}>
              Restaurante
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`text-sm font-medium hover:text-brand-green transition-colors ${isScrolled ? 'text-brand-dark' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://linktr.ee/Piclesrestaurante"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-900 transition-all transform hover:scale-105 shadow-lg"
            >
              Fazer Reserva
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden p-2 ${isScrolled ? 'text-brand-dark' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="block px-3 py-3 text-base font-medium text-brand-dark hover:bg-brand-light rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/5511973645364?text=Olá,%20gostaria%20de%20fazer%20uma%20reserva!"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full text-center bg-brand-green text-white px-6 py-3 rounded-full text-base font-semibold"
              >
                Reservar Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}