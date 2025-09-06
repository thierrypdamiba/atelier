import React, { useState } from 'react';
import type { Product } from '../types';
import { generatePrototypeImages, generateImageVariants, editImageWithText } from '../services/geminiService';
import { libraryService } from '../services/libraryService';
import ImageGallery from './ImageGallery';
import Loader from './Loader';
import EditModal from './EditModal';
import { ArrowLeftIcon, SparklesIcon, XMarkIcon } from './Icon';

interface ImageGeneratorProps {
  product: Product;
  onBack: () => void;
  initialContext?: string;
}

interface ColorInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ColorInput: React.FC<ColorInputProps> = ({ id, label, value, onChange }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">
      {label}
    </label>
    <div className="flex items-center border border-gray-600 bg-gray-700 rounded-md overflow-hidden h-10">
      <input
        id={id}
        type="color"
        value={value}
        onChange={onChange}
        className="w-10 h-12 p-0 border-none bg-transparent cursor-pointer"
        title={`Select ${label} color`}
      />
      <span className="px-3 font-mono text-xs text-gray-300 uppercase">{value}</span>
    </div>
  </div>
);

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ product, onBack, initialContext }) => {
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logo, setLogo] = useState<{ base64: string; mimeType: string } | null>(null);
  const [primaryColor, setPrimaryColor] = useState('#0a0a0a');
  const [secondaryColor, setSecondaryColor] = useState('#f5f5f5');
  const [accentColor, setAccentColor] = useState('#9333ea');
  const [customInstructions, setCustomInstructions] = useState('');

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [imageToEdit, setImageToEdit] = useState<string | null>(null);

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        setError('Invalid file type. Please upload a PNG, JPG, or WEBP image.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          setLogo({ base64: base64String, mimeType: file.type });
          setError(null);
        }
      };
      reader.onerror = () => {
        setError('Failed to read the logo file.');
      };
      reader.readAsDataURL(file);
    }
    event.target.value = '';
  };

  const handleRemoveLogo = () => {
    setLogo(null);
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setImages([]);
    try {
      const colors = { primary: primaryColor, secondary: secondaryColor, accent: accentColor };
      const getSeedImage = async (): Promise<{ base64: string; mimeType: string } | null> => {
        try {
          const response = await fetch(product.imageUrl, { cache: 'no-store' });
          if (!response.ok) return null;
          const blob = await response.blob();
          const dataUrl: string = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
          const base64 = dataUrl.split(',')[1];
          return { base64, mimeType: blob.type || 'image/png' };
        } catch (error) {
          console.error('Error fetching seed image:', error);
          return null;
        }
      };

      const seedImage = await getSeedImage();
      const generatedImages = await generatePrototypeImages(
        product,
        logo,
        colors,
        customInstructions,
        initialContext,
        seedImage
      );
      
      // Save generated images to library
      libraryService.saveMultipleItems(
        generatedImages,
        product,
        colors,
        'original',
        {
          logo,
          customInstructions,
          initialContext
        }
      );
      
      setImages(generatedImages);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateVariants = async (base64Data: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const generatedImages = await generateImageVariants(base64Data);
      
      // Save variant images to library
      const colors = { primary: primaryColor, secondary: secondaryColor, accent: accentColor };
      libraryService.saveMultipleItems(
        generatedImages,
        product,
        colors,
        'variant',
        {
          logo,
          customInstructions,
          initialContext
        }
      );
      
      setImages(generatedImages);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenEditModal = (base64Data: string) => {
    setImageToEdit(base64Data);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setImageToEdit(null);
  };

  const handleEditTextSubmit = async (instruction: string) => {
    if (!imageToEdit) return;
    handleCloseEditModal();
    setIsLoading(true);
    setError(null);
    try {
      const generatedImages = await editImageWithText(imageToEdit, instruction);
      
      // Save edited images to library
      const colors = { primary: primaryColor, secondary: secondaryColor, accent: accentColor };
      libraryService.saveMultipleItems(
        generatedImages,
        product,
        colors,
        'edited',
        {
          logo,
          customInstructions,
          initialContext,
          editInstruction: instruction
        }
      );
      
      setImages(generatedImages);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold mb-8 transition-colors"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Products
      </button>

      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3 flex-shrink-0">
          <img src={product.imageUrl} alt={product.name} className="rounded-lg object-contain bg-white w-full" />
          <div className="mt-4 text-center md:text-left">
            <p className="font-bold text-purple-400">{product.brand}</p>
            <h2 className="text-2xl font-bold text-white mt-1">{product.name}</h2>
            {initialContext && (
                <div className="mt-2 text-sm text-gray-400">
                    Vibe: <span className="font-semibold text-gray-300">{initialContext}</span>
                </div>
            )}
          </div>
        </div>
        <div className="md:w-2/3 flex flex-col">
            <div className="flex-grow space-y-6">
                <div>
                    <h3 className="text-xl font-bold text-white">Generate Prototypes</h3>
                    <p className="text-gray-400 mt-1">
                        Use AI to generate new design concepts inspired by this product.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold text-white">Add a Custom Logo (Optional)</h4>
                    <div className="mt-2 flex items-center gap-4">
                        <label htmlFor="logo-upload" className="cursor-pointer bg-gray-700 text-white font-semibold py-2 px-4 rounded-md transition-colors hover:bg-gray-600">
                            Upload Logo
                        </label>
                        <input id="logo-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleLogoUpload} />
                        {logo && (
                            <div className="relative">
                                <img src={`data:${logo.mimeType};base64,${logo.base64}`} alt="Logo preview" className="h-12 w-12 object-contain bg-white/10 rounded-md p-1" />
                                <button onClick={handleRemoveLogo} aria-label="Remove logo" className="absolute -top-2 -right-2 bg-red-600 rounded-full p-0.5 text-white hover:bg-red-500 transition-colors">
                                    <XMarkIcon className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold text-white">Customize Color Palette</h4>
                     <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <ColorInput id="primary-color" label="Primary" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
                        <ColorInput id="secondary-color" label="Secondary" value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)} />
                        <ColorInput id="accent-color" label="Accent" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold text-white">Describe Custom Changes (Optional)</h4>
                    <textarea
                        value={customInstructions}
                        onChange={(e) => setCustomInstructions(e.target.value)}
                        placeholder="e.g., 'Make the logo embroidered', 'add a distressed, vintage texture', 'use graffiti-style lettering for any text elements'"
                        className="mt-2 w-full h-24 p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                        aria-label="Custom design instructions"
                    ></textarea>
                </div>
            </div>
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full mt-8 bg-purple-600 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 ease-in-out hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
          >
            {isLoading ? (
              'Generating...'
            ) : (
                <>
                <SparklesIcon className="w-6 h-6"/>
                Generate with AI
                </>
            )}
          </button>
        </div>
      </div>
        
      {isLoading && <Loader />}
      {error && <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">{error}</div>}
      {!isLoading && images.length > 0 && (
        <ImageGallery
          images={images}
          onGenerateVariants={handleGenerateVariants}
          onEditText={handleOpenEditModal}
        />
      )}
      {isEditModalOpen && imageToEdit && (
        <EditModal
          isOpen={isEditModalOpen}
          onClose={handleCloseEditModal}
          onSubmit={handleEditTextSubmit}
          imageSrc={imageToEdit}
        />
      )}
    </div>
  );
};

export default ImageGenerator;