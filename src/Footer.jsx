import React, { useState } from 'react';
import * as Icons from 'react-bootstrap-icons';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
      // Add your newsletter subscription logic here
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#service' },
    { name: 'Projects', href: '#project' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const contactInfo = [
    { icon: <Icons.Envelope className="w-4 h-4" />, text: 'hadizahrodiah@gmail.com', href: 'mailto:hadizahrodiah@gmail.com' },
    { icon: <Icons.Telephone className="w-4 h-4" />, text: '+234 915 514 0115', href: 'tel:+2349155140115' },
    { icon: <Icons.Whatsapp className="w-4 h-4" />, text: 'WhatsApp', href: 'https://wa.me/+2349155140115' },
  ];

  const socialLinks = [
    { icon: <Icons.Linkedin className="w-5 h-5" />, href: 'https://bit.ly/4dbrkDV', label: 'LinkedIn' },
    { icon: <Icons.Facebook className="w-5 h-5" />, href: 'https://facebook.com/rodiah.hadizah', label: 'Facebook' },
    { icon: <Icons.Github className="w-5 h-5" />, href: '#', label: 'GitHub' },
    { icon: <Icons.Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300" id="footer">
      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-indigo-500 text-3xl font-serif">27+</span>
              <span className="text-white text-xl font-bold">Almas Tech</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting purposeful digital experiences with precision and intention. 
              Let's build something remarkable together.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 flex items-center gap-2 group"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(link.href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <Icons.ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-400 hover:text-indigo-400 transition-colors duration-300 group"
                  >
                    <span className="text-indigo-500 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </span>
                    <span className="text-sm">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest updates and news straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white placeholder-gray-500"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Icons.Envelope className="w-4 h-4" />
                Subscribe
              </button>
            </form>
            {isSubscribed && (
              <p className="text-green-500 text-sm mt-2 animate-fadeIn">
                ✓ Subscribed successfully!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Almas Tech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-indigo-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-indigo-400 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-indigo-400 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;