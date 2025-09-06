import React, { useState, useMemo } from 'react';
import type { Product, Category } from './types';
import { CATEGORIES, POPULAR_ITEMS, TRENDING_ITEMS, NEWEST_ITEMS } from './constants';
import Header from './components/Header';
import CategorySelector from './components/CategorySelector';
import ProductGrid from './components/ProductGrid';
import ImageGenerator from './components/ImageGenerator';
import Library from './components/Library';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(CATEGORIES.find(cat => cat.id === 'sneakers') || null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedView, setSelectedView] = useState<'popular' | 'trending' | 'newest'>('popular');
  const [currentPage, setCurrentPage] = useState<'products' | 'generator' | 'library'>('products');

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
    setSelectedProduct(null); // Reset product when category changes
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('generator');
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setCurrentPage('products');
  };

  const handleGoToLibrary = () => {
    setCurrentPage('library');
  };

  const handleBackFromLibrary = () => {
    setCurrentPage('products');
  };

  const currentItems = selectedView === 'trending' 
    ? TRENDING_ITEMS 
    : selectedView === 'newest' 
      ? NEWEST_ITEMS 
      : POPULAR_ITEMS;

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return [];

    return currentItems.filter(item => item.category === selectedCategory.id);
  }, [selectedCategory, currentItems]);

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans">
      <div className="relative z-10">
        <Header />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <main className="-mt-16">
            {currentPage === 'library' ? (
              <Library onBack={handleBackFromLibrary} />
            ) : currentPage === 'generator' && selectedProduct ? (
              <ImageGenerator
                product={selectedProduct}
                onBack={handleBackToProducts}
                initialContext=""
              />
            ) : (
              <>
                {/* Steps Section */}
                <div className="mb-16 relative z-20">
                  <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                      {/* Step 1 */}
                      <div className="text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2 group-hover:bg-[#3b82f6] group-hover:text-white transition-all duration-300">
                          1
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#3b82f6] transition-colors duration-300">Choose Category</h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Select from sneakers, streetwear, accessories, or collectibles</p>
                      </div>

                      {/* Step 2 */}
                      <div className="text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2 group-hover:bg-[#3b82f6] group-hover:text-white transition-all duration-300">
                          2
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#3b82f6] transition-colors duration-300">Pick Item</h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Browse trending items and select one for inspiration</p>
                      </div>

                      {/* Step 3 */}
                      <div className="text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2 group-hover:bg-[#3b82f6] group-hover:text-white transition-all duration-300">
                          3
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#3b82f6] transition-colors duration-300">Generate Design</h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Let AI create unique design concepts based on your selection</p>
                      </div>

                      {/* Step 4 */}
                      <div className="text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-2 group-hover:bg-[#3b82f6] group-hover:text-white transition-all duration-300">
                          4
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#3b82f6] transition-colors duration-300">Variants & Edit</h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Create variations and refine with custom text prompts</p>
                      </div>
                    </div>
                  </div>
                </div>

                <CategorySelector
                  categories={CATEGORIES}
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                />

                {/* Library Button */}
                {currentPage === 'products' && (
                  <div className="mt-8 flex justify-center">
                    <button
                      onClick={handleGoToLibrary}
                      className="group px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transform hover:scale-105 transition-all duration-300"
                    >
                      <span className="flex items-center gap-2">
                        📚 View Library
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    </button>
                  </div>
                )}
                
                {/* Popular/Trending/New Toggle */}
                <div className="mt-12 flex justify-center">
                  <div className="inline-flex rounded-lg bg-gray-900 border border-gray-800 p-1">
                    <button
                      onClick={() => setSelectedView('popular')}
                      className={`px-6 py-3 rounded-md text-sm font-semibold transition-all duration-300 ${
                        selectedView === 'popular'
                          ? 'bg-white text-black'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      ⭐ Popular
                    </button>
                    <button
                      onClick={() => setSelectedView('trending')}
                      className={`px-6 py-3 rounded-md text-sm font-semibold transition-all duration-300 ${
                        selectedView === 'trending'
                          ? 'bg-white text-black'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      🔥 Trending
                    </button>
                    <button
                      onClick={() => setSelectedView('newest')}
                      className={`px-6 py-3 rounded-md text-sm font-semibold transition-all duration-300 ${
                        selectedView === 'newest'
                          ? 'bg-white text-black'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      🆕 New
                    </button>
                  </div>
                </div>

                {selectedCategory && (
                  <div className="mt-16">
                    <div className="text-center mb-12">
                      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                        Select Your Inspiration
                      </h2>
                      <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
                        Choose from our curated collection of <span className="font-semibold text-white">{selectedCategory.name.toLowerCase()}</span> to generate your next design masterpiece
                      </p>
                    </div>
                    
                    <ProductGrid
                      products={filteredProducts}
                      onSelectProduct={handleSelectProduct}
                    />
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;