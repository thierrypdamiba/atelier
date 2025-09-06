import React, { useState } from 'react';
import { PhotoIcon, PencilSquareIcon, EyeIcon } from './Icon';
import ImageViewerModal from './ImageViewerModal';

interface ImageGalleryProps {
  images: string[];
  onGenerateVariants: (base64Data: string) => void;
  onEditText: (base64Data: string) => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onGenerateVariants, onEditText }) => {
  const [viewerImage, setViewerImage] = useState<string | null>(null);

  const handleViewImage = (image: string) => {
    setViewerImage(image);
  };

  const handleCloseViewer = () => {
    setViewerImage(null);
  };

  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-white text-center">Generated Prototypes</h2>
      <p className="text-gray-400 text-center mt-2">Hover over an image to view, make variations or edit with text.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 animate-fade-in">
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700"
          >
            <img
              src={image}
              alt={`Generated prototype ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 gap-3">
              <button
                onClick={() => handleViewImage(image)}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-all transform hover:scale-105"
                aria-label="View this image"
              >
                <EyeIcon className="w-5 h-5" />
                View Image
              </button>
              <button
                onClick={() => onGenerateVariants(image)}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-md transition-all transform hover:scale-105"
                aria-label="Make variants of this image"
              >
                <PhotoIcon className="w-5 h-5" />
                Make Variants
              </button>
              <button
                onClick={() => onEditText(image)}
                className="w-full flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-md transition-all transform hover:scale-105"
                aria-label="Edit this image with text"
              >
                <PencilSquareIcon className="w-5 h-5" />
                Edit with Text
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Image Viewer Modal */}
      <ImageViewerModal
        isOpen={viewerImage !== null}
        onClose={handleCloseViewer}
        imageSrc={viewerImage || ''}
        imageAlt="Generated prototype"
      />
    </div>
  );
};

export default ImageGallery;