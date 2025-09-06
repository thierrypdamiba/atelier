import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const categoryGradients = {
    'sneakers': 'from-blue-500/20 to-cyan-500/20',
    'streetwear': 'from-purple-500/20 to-pink-500/20',
    'accessories': 'from-orange-500/20 to-red-500/20',
    'labubu': 'from-green-500/20 to-emerald-500/20'
  };

  const categoryBorders = {
    'sneakers': 'border-blue-500/30 hover:border-cyan-400',
    'streetwear': 'border-purple-500/30 hover:border-pink-400',
    'accessories': 'border-orange-500/30 hover:border-red-400',
    'labubu': 'border-green-500/30 hover:border-emerald-400'
  };

  const gradientClass = categoryGradients[product.category as keyof typeof categoryGradients] || 'from-gray-500/20 to-gray-600/20';
  const borderClass = categoryBorders[product.category as keyof typeof categoryBorders] || 'border-gray-500/30 hover:border-gray-400';

  return (
    <div 
      onClick={() => onSelectProduct(product)}
      className="group relative cursor-pointer transform transition-all duration-500 hover:scale-105 animate-fade-in-up"
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 -z-10`}></div>
      
      {/* Main card */}
      <div className={`relative bg-white/5 backdrop-blur-sm border ${borderClass} rounded-2xl overflow-hidden transition-all duration-500 hover:bg-white/10 hover:shadow-2xl`}>
        {/* Image container */}
        <div className="aspect-square bg-gradient-to-br from-white/5 to-transparent p-6 relative overflow-hidden">
          <img
            src={product.category === 'labubu' ? `${product.imageUrl}?v=2` : product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
            width={600}
            height={600}
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-2">
          <div className="flex items-center justify-between">
            <p className={`text-sm font-semibold bg-gradient-to-r ${
              product.category === 'sneakers' ? 'from-blue-400 to-cyan-400' :
              product.category === 'streetwear' ? 'from-purple-400 to-pink-400' :
              product.category === 'accessories' ? 'from-orange-400 to-red-400' :
              'from-green-400 to-emerald-400'
            } bg-clip-text text-transparent`}>
              {product.brand}
            </p>
            
            {/* Generate button */}
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <div className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${
                product.category === 'sneakers' ? 'from-blue-500 to-cyan-500' :
                product.category === 'streetwear' ? 'from-purple-500 to-pink-500' :
                product.category === 'accessories' ? 'from-orange-500 to-red-500' :
                'from-green-500 to-emerald-500'
              } text-white shadow-lg`}>
                Generate ✨
              </div>
            </div>
          </div>
          
          <h3 className="text-base font-bold text-white leading-tight line-clamp-2 group-hover:text-gray-100 transition-colors duration-300">
            {product.name}
          </h3>
          
        </div>
        
        {/* Bottom gradient line */}
        <div className={`h-1 bg-gradient-to-r ${
          product.category === 'sneakers' ? 'from-blue-500 to-cyan-500' :
          product.category === 'streetwear' ? 'from-purple-500 to-pink-500' :
          product.category === 'accessories' ? 'from-orange-500 to-red-500' :
          'from-green-500 to-emerald-500'
        } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      </div>
    </div>
  );
};

export default ProductCard;
