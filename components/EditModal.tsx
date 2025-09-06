import React, { useState, useEffect, useRef } from 'react';
import { XMarkIcon, SparklesIcon } from './Icon';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (instruction: string) => void;
  imageSrc: string;
}

const EditModal: React.FC<EditModalProps> = ({ isOpen, onClose, onSubmit, imageSrc }) => {
  const [instruction, setInstruction] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
          textareaRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = 'auto';
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(instruction);
  };
  
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-gray-800 border border-gray-700 rounded-xl w-full max-w-2xl mx-auto shadow-2xl transform transition-transform duration-300 scale-95 animate-modal-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 id="edit-modal-title" className="text-xl font-bold text-white">Edit with Text</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close edit modal"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4">
                    <h3 className="font-semibold text-white">Describe your changes:</h3>
                     <textarea
                        ref={textareaRef}
                        value={instruction}
                        onChange={(e) => setInstruction(e.target.value)}
                        placeholder="e.g., 'Change the material to denim', 'add a small, embroidered logo on the sleeve', 'make the colors more vibrant'"
                        className="w-full h-48 p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors resize-none"
                        aria-label="Custom design instructions"
                        required
                    ></textarea>
                </div>
                <div className="flex items-center justify-center">
                    <img src={imageSrc} alt="Image to edit" className="rounded-lg max-h-64 object-contain bg-gray-900" />
                </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-700 bg-gray-800/50 flex justify-end gap-4">
                 <button
                    type="button"
                    onClick={onClose}
                    className="py-2 px-4 bg-gray-600 text-white font-semibold rounded-md transition-colors hover:bg-gray-500"
                >
                    Cancel
                </button>
                 <button
                    type="submit"
                    className="py-2 px-4 bg-purple-600 text-white font-bold rounded-md flex items-center justify-center gap-2 transition-colors hover:bg-purple-700"
                >
                    <SparklesIcon className="w-5 h-5"/>
                    Generate
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;