import React from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';

const ProductGrid: React.FC = () => {
  const sampleProducts: Product[] = [
    {
      id: '1',
      title: 'Central Perk Coffee Mug',
      description: 'Start your morning like the gang with this iconic Central Perk mug',
      price: 19.99,
      image: 'https://via.placeholder.com/300x300/FFD700/800080?text=Central+Perk+Mug',
      category: 'mug',
      friendsTheme: 'central-perk'
    },
    {
      id: '2',
      title: '"We Were on a Break!" T-Shirt',
      description: 'Classic quote from Ross - perfect for any Friends fan',
      price: 24.99,
      image: 'https://via.placeholder.com/300x300/FF4500/FFFFFF?text=We+Were+On+Break',
      category: 'tshirt',
      friendsTheme: 'general'
    },
    {
      id: '3',
      title: 'Lobster Love Hoodie',
      description: 'You\'re my lobster - the perfect couple\'s hoodie',
      price: 49.99,
      image: 'https://via.placeholder.com/300x300/DC143C/FFFFFF?text=Lobster+Love',
      category: 'hoodie',
      friendsTheme: 'lobster'
    },
    {
      id: '4',
      title: 'Pivot! Poster',
      description: 'Relive the iconic couch moment with this hilarious poster',
      price: 15.99,
      image: 'https://via.placeholder.com/300x300/4169E1/FFFFFF?text=PIVOT!',
      category: 'poster',
      friendsTheme: 'pivot'
    },
    {
      id: '5',
      title: 'Smelly Cat T-Shirt',
      description: 'Phoebe\'s classic song on a comfortable tee',
      price: 22.99,
      image: 'https://via.placeholder.com/300x300/32CD32/FFFFFF?text=Smelly+Cat',
      category: 'tshirt',
      friendsTheme: 'smelly-cat'
    },
    {
      id: '6',
      title: 'How You Doin\'? Cap',
      description: 'Channel your inner Joey with this smooth pickup line cap',
      price: 18.99,
      image: 'https://via.placeholder.com/300x300/800080/FFD700?text=How+You+Doin?',
      category: 'accessories',
      friendsTheme: 'how-you-doin'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-friends text-friends-purple mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our collection of Friends-themed merchandise that will make you feel like part of the gang!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleProducts.map((product) => (
            <div key={product.id} className="animate-fade-in">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-friends-purple text-white px-8 py-4 rounded-full font-bold text-xl hover:bg-friends-red transition-all duration-300 transform hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;