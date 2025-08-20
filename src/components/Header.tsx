import React, { useState } from 'react';
import { Menu, X, Phone, Mail, ShoppingCart, Settings } from 'lucide-react';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onAdminClick: () => void;
}

export default function Header({ cartItemCount, onCartClick, onAdminClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="nav-futuristic shadow-2xl relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="futuristic-title text-3xl animate-float">
              ParkingColumns.com
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium tracking-wide hover:transform hover:scale-105">
              Home
            </a>
            <a href="#shop" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium tracking-wide hover:transform hover:scale-105">
              Shop
            </a>
            <a href="#about" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium tracking-wide hover:transform hover:scale-105">
              About
            </a>
            <a href="#return-policy" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium tracking-wide hover:transform hover:scale-105">
              Return Policy
            </a>
            <a href="#contact" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium tracking-wide hover:transform hover:scale-105">
              Contact
            </a>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-6 text-sm text-gray-300">
            <div className="flex items-center">
              <Phone className="h-4 w-4 mr-1 text-yellow-400" />
              <span>1-800-PARKING</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-4 w-4 mr-1 text-yellow-400" />
              <span>info@parkingcolumns.com</span>
            </div>
            
            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-300 hover:text-yellow-400 hover:bg-yellow-400 hover:bg-opacity-10 transition-all duration-300 border border-transparent hover:border-yellow-400"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs font-bold h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>
            
            {/* Admin Button */}
            <button
              onClick={onAdminClick}
              className="p-2 text-gray-300 hover:text-yellow-400 hover:bg-yellow-400 hover:bg-opacity-10 transition-all duration-300 border border-transparent hover:border-yellow-400"
              title="Admin Panel"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-yellow-400 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-yellow-400 border-opacity-30 bg-black bg-opacity-50 backdrop-blur-lg">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-white hover:text-yellow-400 transition-colors font-medium">
                Home
              </a>
              <a href="#shop" className="text-white hover:text-yellow-400 transition-colors font-medium">
                Shop
              </a>
              <a href="#about" className="text-white hover:text-yellow-400 transition-colors font-medium">
                About
              </a>
              <a href="#return-policy" className="text-white hover:text-yellow-400 transition-colors font-medium">
                Return Policy
              </a>
              <a href="#contact" className="text-white hover:text-yellow-400 transition-colors font-medium">
                Contact
              </a>
              <button
                onClick={onCartClick}
                className="text-left text-white hover:text-yellow-400 transition-colors flex items-center font-medium"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart ({cartItemCount})
              </button>
              <button
                onClick={onAdminClick}
                className="text-left text-white hover:text-yellow-400 transition-colors flex items-center font-medium"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin Panel
              </button>
            </nav>
            <div className="mt-4 pt-4 border-t border-yellow-400 border-opacity-30 text-sm text-gray-300">
              <div className="flex items-center mb-2">
                <Phone className="h-4 w-4 mr-1 text-yellow-400" />
                <span>1-800-PARKING</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-1 text-yellow-400" />
                <span>info@parkingcolumns.com</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}