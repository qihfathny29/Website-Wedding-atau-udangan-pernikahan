import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Acara', href: '#event' },
    { label: 'Galeri', href: '#gallery' },
    { label: 'RSVP', href: '#rsvp' },
    { label: 'Buku Tamu', href: '#guestbook' },
    { label: 'Amplop Digital', href: '#gift' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Desktop & Mobile Navigation Bar - FULL TRANSPARENT */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/20 backdrop-blur-md shadow-lg' // Scroll: hitam tipis + blur
            : 'bg-transparent' // Top: full transparent
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Title - ALWAYS WHITE */}
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-white drop-shadow-lg transition-all duration-300">
                B & S Wedding
              </h1>
            </div>

            {/* Desktop Menu - ALWAYS WHITE */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white font-medium transition-all duration-300 hover:text-amber-300 hover:scale-110 drop-shadow-lg"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Hamburger Button - ALWAYS WHITE */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown - DARK TRANSPARENT */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-96' : 'max-h-0'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2 bg-black/40 backdrop-blur-lg">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 hover:text-amber-300 rounded-lg transition-all duration-200 font-medium backdrop-blur-sm"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer untuk prevent content tertutup navbar */}
      <div className="h-16" />
    </>
  );
};

export default Navigation;