import React, { useState, useEffect } from 'react';
import * as Icons from 'react-bootstrap-icons';

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  // Disable body scrolling when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  // Handle scroll spy for active link
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'service', 'project', 'reviews'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  const handleLinkClick = (e, linkId) => {
    e.preventDefault();
    const element = document.getElementById(linkId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveLink(linkId);
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'service', label: 'Services' },
    { id: 'project', label: 'Projects' },
    { id: 'reviews', label: 'Reviews' },
  ];

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md text-black border-b border-indigo-200 px-6 md:px-16 lg:px-24 w-full fixed top-0 left-0 z-50 shadow-lg">
        <div className="container mt-2 py-4 flex justify-between items-center">
          {/* Logo Section */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, 'home')}
            className="text-2xl font-bold flex items-center group cursor-pointer"
          >
            <span className="text-indigo-600 text-4xl font-serif group-hover:scale-110 transition-transform duration-300">27+</span>
            <span className="ml-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Almas Tech</span>
          </a>

          {/* Navigation Links for Desktop */}
          <div className="hidden md:flex space-x-8 font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative transition-colors duration-300 hover:text-indigo-600 ${
                  activeLink === link.id ? 'text-indigo-600' : 'text-gray-700'
                }`}
              >
                {link.label}
                {activeLink === link.id && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600 rounded-full animate-pulse" />
                )}
              </a>
            ))}
          </div>

          {/* Contact for Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#footer"
              onClick={(e) => handleLinkClick(e, 'footer')}
              className="font-bold text-white px-6 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-xl"
            >
              Contact
            </a>
          </div>

          {/* Hamburger Icon for Mobile */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu} 
              aria-expanded={isMenuOpen} 
              aria-label="Toggle Navigation" 
              className="text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 rounded-lg p-1"
            >
              {isMenuOpen ? <Icons.X size={30} /> : <Icons.List size={30} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40 animate-fadeIn"
              onClick={toggleMenu}
            />
            <div className="fixed top-0 right-0 w-3/4 max-w-sm bg-white shadow-2xl z-50 h-full p-6 overflow-y-auto animate-slideIn">
              <div className="flex flex-col space-y-6">
                <div className="text-2xl font-bold flex items-center pb-4 border-b border-gray-200">
                  <span className="text-indigo-600 text-4xl font-serif">27+</span>
                  <span className="ml-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Almas Tech</span>
                </div>
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`block py-3 text-center font-bold rounded-lg transition-all duration-300 ${
                      activeLink === link.id 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#footer"
                  onClick={(e) => handleLinkClick(e, 'footer')}
                  className="mt-4 mx-auto font-bold text-white px-6 py-3 w-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 text-center shadow-md"
                >
                  Contact
                </a>
              </div>
            </div>
          </>
        )}
      </nav>
      {/* Add padding to prevent content from hiding under fixed nav */}
      <div className="h-20" />
    </>
  );
};

export default Nav;