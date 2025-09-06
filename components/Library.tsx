import React, { useState, useEffect } from 'react';
import type { LibraryItem } from '../types';
import { libraryService } from '../services/libraryService';
import { ArrowLeftIcon, XMarkIcon, EyeIcon } from './Icon';
import ImageViewerModal from './ImageViewerModal';

interface LibraryProps {
  onBack: () => void;
}

const Library: React.FC<LibraryProps> = ({ onBack }) => {
  const [libraryItems, setLibraryItems] = useState<LibraryItem[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'original' | 'variant' | 'edited'>('all');
  const [viewerImage, setViewerImage] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);

  useEffect(() => {
    loadLibraryItems();
  }, []);

  const loadLibraryItems = () => {
    const items = libraryService.getAllItems();
    setLibraryItems(items);
  };

  const filteredItems = filterType === 'all' 
    ? libraryItems 
    : libraryItems.filter(item => item.generationType === filterType);

  const handleDeleteItem = (itemId: string) => {
    if (confirm('Are you sure you want to delete this item from your library?')) {
      libraryService.deleteItem(itemId);
      loadLibraryItems();
    }
  };

  const handleClearLibrary = () => {
    if (confirm('Are you sure you want to clear your entire library? This cannot be undone.')) {
      libraryService.clearLibrary();
      loadLibraryItems();
    }
  };

  const handleViewImage = (item: LibraryItem) => {
    setSelectedItem(item);
    setViewerImage(item.imageUrl);
  };

  const handleCloseViewer = () => {
    setViewerImage(null);
    setSelectedItem(null);
  };

  const getGenerationTypeLabel = (type: string) => {
    switch (type) {
      case 'original': return 'Original';
      case 'variant': return 'Variant';
      case 'edited': return 'Edited';
      default: return type;
    }
  };

  const getGenerationTypeColor = (type: string) => {
    switch (type) {
      case 'original': return 'bg-purple-600';
      case 'variant': return 'bg-blue-600';
      case 'edited': return 'bg-green-600';
      default: return 'bg-gray-600';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          Back to Products
        </button>
        
        {libraryItems.length > 0 && (
          <button
            onClick={handleClearLibrary}
            className="text-red-400 hover:text-red-300 font-semibold transition-colors"
          >
            Clear Library
          </button>
        )}
      </div>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Your Library</h1>
        <p className="text-gray-400">
          {libraryItems.length === 0 
            ? 'No saved images yet. Generate some prototypes to build your library!' 
            : `${libraryItems.length} saved image${libraryItems.length === 1 ? '' : 's'}`
          }
        </p>
      </div>

      {libraryItems.length > 0 && (
        <>
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {[
              { key: 'all', label: 'All', count: libraryItems.length },
              { key: 'original', label: 'Original', count: libraryItems.filter(i => i.generationType === 'original').length },
              { key: 'variant', label: 'Variants', count: libraryItems.filter(i => i.generationType === 'variant').length },
              { key: 'edited', label: 'Edited', count: libraryItems.filter(i => i.generationType === 'edited').length },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilterType(key as any)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  filterType === key
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          {/* Library Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700 hover:border-purple-500 transition-colors"
              >
                {/* Image */}
                <div className="relative aspect-square bg-gray-900">
                  <img
                    src={item.imageUrl}
                    alt="Generated prototype"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleViewImage(item)}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition-colors"
                      aria-label="View image"
                    >
                      <EyeIcon className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md transition-colors"
                      aria-label="Delete item"
                    >
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Generation type badge */}
                  <div className={`absolute top-2 right-2 ${getGenerationTypeColor(item.generationType)} text-white text-xs font-semibold px-2 py-1 rounded`}>
                    {getGenerationTypeLabel(item.generationType)}
                  </div>
                </div>

                {/* Metadata */}
                <div className="p-4">
                  <div className="mb-2">
                    <p className="font-bold text-purple-400 text-sm">{item.sourceProduct.brand}</p>
                    <p className="text-white font-semibold truncate">{item.sourceProduct.name}</p>
                  </div>

                  <div className="text-xs text-gray-400 space-y-1">
                    <p>{formatDate(item.createdAt)}</p>
                    
                    {item.initialContext && (
                      <p><span className="font-semibold">Vibe:</span> {item.initialContext}</p>
                    )}
                    
                    {item.editInstruction && (
                      <p><span className="font-semibold">Edit:</span> {item.editInstruction}</p>
                    )}
                    
                    {item.customInstructions && (
                      <p><span className="font-semibold">Custom:</span> {item.customInstructions}</p>
                    )}

                    {/* Color palette */}
                    <div className="flex items-center gap-1 mt-2">
                      <span className="font-semibold">Colors:</span>
                      <div className="flex gap-1">
                        <div 
                          className="w-3 h-3 rounded-full border border-gray-600" 
                          style={{ backgroundColor: item.colors.primary }}
                          title={`Primary: ${item.colors.primary}`}
                        />
                        <div 
                          className="w-3 h-3 rounded-full border border-gray-600" 
                          style={{ backgroundColor: item.colors.secondary }}
                          title={`Secondary: ${item.colors.secondary}`}
                        />
                        <div 
                          className="w-3 h-3 rounded-full border border-gray-600" 
                          style={{ backgroundColor: item.colors.accent }}
                          title={`Accent: ${item.colors.accent}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Image Viewer Modal */}
      <ImageViewerModal
        isOpen={viewerImage !== null}
        onClose={handleCloseViewer}
        imageSrc={viewerImage || ''}
        imageAlt={selectedItem ? `${selectedItem.sourceProduct.name} prototype` : 'Generated prototype'}
      />
    </div>
  );
};

export default Library;
