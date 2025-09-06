import React from 'react';
import type { Category } from '../types';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategory: Category | null;
  onSelectCategory: (category: Category) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  const categoryColors = {
    'sneakers': 'from-blue-500 to-cyan-500',
    'streetwear': 'from-purple-500 to-pink-500',
    'accessories': 'from-orange-500 to-red-500',
    'labubu': 'from-green-500 to-emerald-500'
  };

  const categoryEmojis = {
    'sneakers': '👟',
    'streetwear': '👕',
    'accessories': '🎒',
    'labubu': '🧸'
  };

  return (
    <div className="flex flex-col items-center animate-fade-in">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {categories.map((category, index) => {
          const isSelected = selectedCategory?.id === category.id;
          const colorClass = categoryColors[category.id as keyof typeof categoryColors] || 'from-gray-500 to-gray-600';
          const emoji = categoryEmojis[category.id as keyof typeof categoryEmojis] || '✨';
          
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category)}
              className={`group relative p-8 rounded-2xl transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none animate-fade-in-up ${
                isSelected 
                  ? 'bg-gradient-to-br ' + colorClass + ' text-white shadow-2xl scale-105' 
                  : 'bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background glow effect */}
              {isSelected && (
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colorClass} opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-300`}></div>
              )}
              
              {/* Content */}
              <div className="relative z-10 text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {emoji}
                </div>
                <h3 className="text-xl font-bold mb-2 capitalize">
                  {category.name}
                </h3>
                <p className={`text-sm opacity-80 ${isSelected ? 'text-white/90' : 'text-gray-400'}`}>
                  {category.id === 'sneakers' && 'Iconic footwear designs'}
                  {category.id === 'streetwear' && 'Urban fashion essentials'}
                  {category.id === 'accessories' && 'Style-defining pieces'}
                  {category.id === 'labubu' && 'Collectible characters'}
                </p>
              </div>
              
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-current" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySelector;
