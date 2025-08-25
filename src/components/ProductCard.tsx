import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getThemeColor = (theme: string) => {
    switch (theme) {
      case 'central-perk': return 'bg-friends-yellow';
      case 'lobster': return 'bg-friends-red';
      case 'pivot': return 'bg-friends-blue';
      case 'smelly-cat': return 'bg-friends-green';
      case 'how-you-doin': return 'bg-friends-purple';
      default: return 'bg-friends-orange';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-64 object-cover"
        />
        <div className={`absolute top-4 right-4 ${getThemeColor(product.friendsTheme)} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
          {product.friendsTheme.replace('-', ' ').toUpperCase()}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-friends-purple mb-2">{product.title}</h3>
        <p className="text-gray-600 mb-4">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-friends-orange">${product.price}</span>
          <button className="bg-friends-purple text-white px-6 py-2 rounded-lg hover:bg-friends-red transition-colors duration-300 font-semibold">
            Add to Cart
          </button>
        </div>
        
        <div className="mt-4 text-sm text-gray-500">
          Category: {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;