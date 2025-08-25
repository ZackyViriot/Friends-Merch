import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-friends-purple text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold font-friends mb-4">F•R•I•E•N•D•S</h3>
            <p className="text-friends-yellow">
              Official merchandise store bringing you the best of Central Perk and beyond!
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-friends-yellow transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-friends-yellow transition-colors">Products</a></li>
              <li><a href="#about" className="hover:text-friends-yellow transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-friends-yellow transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><a href="#tshirts" className="hover:text-friends-yellow transition-colors">T-Shirts</a></li>
              <li><a href="#hoodies" className="hover:text-friends-yellow transition-colors">Hoodies</a></li>
              <li><a href="#mugs" className="hover:text-friends-yellow transition-colors">Mugs</a></li>
              <li><a href="#posters" className="hover:text-friends-yellow transition-colors">Posters</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-2xl hover:text-friends-yellow transition-colors">📘</a>
              <a href="#" className="text-2xl hover:text-friends-yellow transition-colors">📷</a>
              <a href="#" className="text-2xl hover:text-friends-yellow transition-colors">🐦</a>
            </div>
            <p className="mt-4 text-sm">
              "I'll be there for you, 'cause you're there for me too"
            </p>
          </div>
        </div>
        
        <div className="border-t border-friends-yellow mt-8 pt-8 text-center">
          <p>&copy; 2024 Friends Merchandise Store. All rights reserved.</p>
          <p className="mt-2 text-friends-yellow">
            Could this BE any more awesome?
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;