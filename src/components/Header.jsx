import React, { useState, useEffect } from 'react';
import { TrendingDown, GitBranch, Leaf, ArrowRight, Menu, X } from 'lucide-react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-gray-900 text-2xl font-bold">
            port<span className="font-normal text-orange-600">ease</span>
          </h1>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
          <a href="#contact" className="text-gray-600 hover:text-gray-900">Contact</a>
          <button className="bg-orange-600 text-white px-5 py-2 rounded-md font-medium hover:bg-orange-700 transition-colors">
            Get Started
          </button>
        </nav>
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
}

export default Header;