import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-friends-yellow shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold font-friends text-friends-purple">
              F•R•I•E•N•D•S
            </h1>
            <p className="text-friends-orange text-lg">Official Merchandise Store</p>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-friends-purple hover:text-friends-red transition-colors duration-300 font-semibold">
              Home
            </a>
            <a href="#products" className="text-friends-purple hover:text-friends-red transition-colors duration-300 font-semibold">
              Products
            </a>
            <a href="#about" className="text-friends-purple hover:text-friends-red transition-colors duration-300 font-semibold">
              About
            </a>
            <a href="#contact" className="text-friends-purple hover:text-friends-red transition-colors duration-300 font-semibold">
              Contact
            </a>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="bg-friends-purple text-white px-4 py-2 rounded-lg hover:bg-friends-red transition-colors duration-300">
              Cart (0)
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;