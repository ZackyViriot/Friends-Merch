import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-friends-yellow via-friends-orange to-friends-purple py-20">
      <div className="container mx-auto px-4 text-center">
        <div className="animate-slide-in">
          <h2 className="text-6xl font-bold font-friends text-white mb-6">
            Could We BE Any More Stylish?
          </h2>
          <p className="text-2xl text-white mb-8 max-w-3xl mx-auto">
            Shop authentic Friends merchandise and bring Central Perk vibes to your wardrobe!
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <button className="bg-white text-friends-purple px-8 py-4 rounded-full font-bold text-xl hover:bg-friends-yellow transition-all duration-300 transform hover:scale-105">
              Shop Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-xl hover:bg-white hover:text-friends-purple transition-all duration-300">
              View Collection
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
          <div className="animate-bounce-slow">
            <div className="bg-white rounded-full p-4 mx-auto w-20 h-20 flex items-center justify-center">
              <span className="text-2xl">☕</span>
            </div>
            <p className="text-white mt-2 font-semibold">Central Perk</p>
          </div>
          <div className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white rounded-full p-4 mx-auto w-20 h-20 flex items-center justify-center">
              <span className="text-2xl">🦞</span>
            </div>
            <p className="text-white mt-2 font-semibold">Lobster</p>
          </div>
          <div className="animate-bounce-slow" style={{ animationDelay: '0.4s' }}>
            <div className="bg-white rounded-full p-4 mx-auto w-20 h-20 flex items-center justify-center">
              <span className="text-2xl">🛋️</span>
            </div>
            <p className="text-white mt-2 font-semibold">Pivot!</p>
          </div>
          <div className="animate-bounce-slow" style={{ animationDelay: '0.6s' }}>
            <div className="bg-white rounded-full p-4 mx-auto w-20 h-20 flex items-center justify-center">
              <span className="text-2xl">🐱</span>
            </div>
            <p className="text-white mt-2 font-semibold">Smelly Cat</p>
          </div>
          <div className="animate-bounce-slow" style={{ animationDelay: '0.8s' }}>
            <div className="bg-white rounded-full p-4 mx-auto w-20 h-20 flex items-center justify-center">
              <span className="text-2xl">👋</span>
            </div>
            <p className="text-white mt-2 font-semibold">How You Doin'?</p>
          </div>
          <div className="animate-bounce-slow" style={{ animationDelay: '1s' }}>
            <div className="bg-white rounded-full p-4 mx-auto w-20 h-20 flex items-center justify-center">
              <span className="text-2xl">❤️</span>
            </div>
            <p className="text-white mt-2 font-semibold">I'll Be There</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;