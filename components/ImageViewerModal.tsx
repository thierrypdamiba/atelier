import React from 'react';
import { XMarkIcon } from './Icon';

interface ImageViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt?: string;
}

const ImageViewerModal: React.FC<ImageViewerModalProps> = ({ 
  isOpen, 
  onClose, 
  imageSrc, 
  imageAlt = "Generated image" 
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <div className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-gray-900/90 hover:bg-red-600 text-white rounded-full p-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 hover:scale-110"
          aria-label="Close image viewer"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
        
        {/* Instructions text */}
        <div className="absolute top-4 left-4 z-10 bg-gray-900/90 text-white px-3 py-2 rounded-lg text-sm">
          Press <kbd className="bg-gray-700 px-1 rounded">ESC</kbd> or click outside to close
        </div>
        
        {/* Image */}
        <img
          src={imageSrc}
          alt={imageAlt}
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
          style={{ maxHeight: '90vh', maxWidth: '90vw' }}
        />
      </div>
    </div>
  );
};

export default ImageViewerModal;
