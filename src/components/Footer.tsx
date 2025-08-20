import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-black to-gray-900 text-white border-t border-yellow-400 border-opacity-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="futuristic-subtitle text-2xl mb-6">ParkingColumns.com</h3>
            <p className="futuristic-text mb-6 leading-relaxed">
              Your elite partner for advanced parking columns and protective barrier systems. 
              Premium engineering backed by uncompromising service excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="futuristic-subtitle text-lg mb-6">QUICK ACCESS</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Home</a></li>
              <li><a href="#products" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Products</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">About Us</a></li>
              <li><a href="#return-policy" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Return Policy</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="futuristic-subtitle text-lg mb-6">SUPPORT SERVICES</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Installation Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Warranty Information</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">Shipping & Delivery</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors font-medium tracking-wide">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="futuristic-subtitle text-lg mb-6">CONTACT MATRIX</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-yellow-400" />
                <span className="text-gray-300">1-800-PARKING</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-yellow-400" />
                <span className="text-gray-300">info@parkingcolumns.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-yellow-400" />
                <span className="text-gray-300">Nationwide Delivery</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-3 text-yellow-400" />
                <span className="text-gray-300">Mon-Fri 8AM-6PM EST</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-yellow-400 border-opacity-30 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="futuristic-text text-sm">
            © 2024 ParkingColumns.com. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors font-medium tracking-wide">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors font-medium tracking-wide">Terms of Service</a>
            <a href="#return-policy" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors font-medium tracking-wide">Return Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}