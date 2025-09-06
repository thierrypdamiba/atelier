import React from 'react';

const Header: React.FC = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Content */}
      <header className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        {/* Logo and Title */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <div className="relative">
            <img 
              src="/logo.jpeg" 
              alt="Atelier Logo" 
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-800"
            />
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight">
            Atelier
          </h1>
        </div>

        {/* Description */}
        <p className="mt-6 max-w-3xl mx-auto text-xl sm:text-2xl text-gray-400 leading-relaxed">
          Generate AI-powered design concepts inspired by today's hottest streetwear items
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group relative px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
            <span className="flex items-center gap-2">
              🚀 Start Creating
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>
      </header>

    </section>
  );
};

export default Header;
