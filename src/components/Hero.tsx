import React from 'react';
import { Shield, Truck, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-futuristic py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center relative z-10">
          <h1 className="futuristic-title text-5xl md:text-7xl mb-8 animate-fade-in-up">
            PREMIUM PARKING COLUMNS
            <br />
            <span className="text-4xl md:text-6xl">& PROTECTIVE BARRIERS</span>
          </h1>
          <p className="futuristic-text text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Advanced aluminum engineering meets cutting-edge design. Our premium parking columns deliver 
            unmatched protection with futuristic aesthetics and professional-grade durability.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <a href="#shop" className="btn-futuristic text-center transform hover:scale-105 transition-all duration-300">
              EXPLORE PRODUCTS
            </a>
            <button className="btn-futuristic-outline transform hover:scale-105 transition-all duration-300">
              REQUEST QUOTE
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20 relative z-10">
          <div className="text-center card-futuristic p-8 animate-slide-in-left">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 animate-pulse opacity-20"></div>
              <Shield className="h-12 w-12 text-yellow-400 relative z-10" />
            </div>
            <h3 className="futuristic-subtitle text-2xl mb-4">MAXIMUM PROTECTION</h3>
            <p className="futuristic-text">Military-grade aluminum construction engineered to withstand extreme impact and safeguard your valuable assets with uncompromising strength.</p>
          </div>
          <div className="text-center card-futuristic p-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 animate-pulse opacity-20"></div>
              <Truck className="h-12 w-12 text-yellow-400 relative z-10" />
            </div>
            <h3 className="futuristic-subtitle text-2xl mb-4">RAPID DEPLOYMENT</h3>
            <p className="futuristic-text">Lightning-fast nationwide shipping with precision installation services. Advanced logistics ensure your protection systems are operational in record time.</p>
          </div>
          <div className="text-center card-futuristic p-8 animate-slide-in-right">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 animate-pulse opacity-20"></div>
              <Award className="h-12 w-12 text-yellow-400 relative z-10" />
            </div>
            <h3 className="futuristic-subtitle text-2xl mb-4">ELITE GUARANTEE</h3>
            <p className="futuristic-text">Premium-grade materials backed by comprehensive warranty coverage and seamless return protocols. Excellence is our standard, satisfaction is guaranteed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}