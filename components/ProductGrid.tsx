import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onSelectProduct }) => {
  if (products.length === 0) {
    return (
      <div className="mt-8 text-center py-16 px-6 bg-gray-800/50 border border-gray-700 rounded-lg">
        <h3 className="text-xl font-semibold text-white">No Items Found</h3>
        <p className="mt-2 text-gray-400">Try adjusting your search filter or selecting a different category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mt-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );
};

export default ProductGrid;