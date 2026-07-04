import React, { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import logo from '@assets/2ea3760a-7354-42e7-81cf-b17f298aa9c1_RapidWashLogo_1783189551447.png';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 z-50" onClick={closeMenu}>
          <img src={logo} alt="Rapid Wash" className="h-10 md:h-12 object-contain" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <a href="#services" className="text-secondary hover:text-primary transition-colors">
            Services
          </a>
          <a href="#portfolio" className="text-secondary hover:text-primary transition-colors">
            Our Work
          </a>
          <a href="#reviews" className="text-secondary hover:text-primary transition-colors">
            Reviews
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:6293011813"
            className="flex items-center gap-2 text-secondary font-semibold hover:text-primary transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span>(629) 301-1813</span>
          </a>
          <a
            href="#quote"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 text-secondary p-2 -mr-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out transform ${
          mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        } md:hidden flex flex-col pt-24 px-6 pb-6 shadow-xl`}
      >
        <nav className="flex flex-col gap-6 text-xl font-medium mb-10">
          <a href="#services" className="text-secondary hover:text-primary" onClick={closeMenu}>
            Services
          </a>
          <a href="#portfolio" className="text-secondary hover:text-primary" onClick={closeMenu}>
            Our Work
          </a>
          <a href="#reviews" className="text-secondary hover:text-primary" onClick={closeMenu}>
            Reviews
          </a>
        </nav>
        
        <div className="flex flex-col gap-4 mt-auto">
          <a
            href="tel:6293011813"
            className="flex items-center justify-center gap-2 text-secondary font-bold text-lg py-4 bg-slate-100 rounded-xl"
            onClick={closeMenu}
          >
            <Phone className="w-5 h-5" />
            <span>(629) 301-1813</span>
          </a>
          <a
            href="#quote"
            className="bg-primary text-primary-foreground text-center px-6 py-4 rounded-xl font-bold text-lg"
            onClick={closeMenu}
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </header>
  );
}
