import type { LibraryItem, Product } from '../types';

const LIBRARY_STORAGE_KEY = 'streetwear-prototype-library';

export const libraryService = {
  // Save a new item to the library
  saveItem: (
    imageUrl: string,
    sourceProduct: Product,
    colors: { primary: string; secondary: string; accent: string },
    generationType: 'original' | 'variant' | 'edited',
    options: {
      logo?: { base64: string; mimeType: string };
      customInstructions?: string;
      initialContext?: string;
      editInstruction?: string;
    } = {}
  ): LibraryItem => {
    const newItem: LibraryItem = {
      id: `lib_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      imageUrl,
      sourceProduct,
      logo: options.logo,
      colors,
      customInstructions: options.customInstructions,
      initialContext: options.initialContext,
      generationType,
      editInstruction: options.editInstruction,
      createdAt: new Date(),
    };

    const existingItems = libraryService.getAllItems();
    const updatedItems = [newItem, ...existingItems]; // Add new item to the beginning
    
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedItems));
    return newItem;
  },

  // Get all library items
  getAllItems: (): LibraryItem[] => {
    try {
      const stored = localStorage.getItem(LIBRARY_STORAGE_KEY);
      if (!stored) return [];
      
      const items = JSON.parse(stored);
      // Convert date strings back to Date objects
      return items.map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt)
      }));
    } catch (error) {
      console.error('Error loading library items:', error);
      return [];
    }
  },

  // Delete an item from the library
  deleteItem: (itemId: string): void => {
    const existingItems = libraryService.getAllItems();
    const filteredItems = existingItems.filter(item => item.id !== itemId);
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(filteredItems));
  },

  // Clear all library items
  clearLibrary: (): void => {
    localStorage.removeItem(LIBRARY_STORAGE_KEY);
  },

  // Get items by generation type
  getItemsByType: (type: 'original' | 'variant' | 'edited'): LibraryItem[] => {
    return libraryService.getAllItems().filter(item => item.generationType === type);
  },

  // Get items by source product
  getItemsByProduct: (productId: string): LibraryItem[] => {
    return libraryService.getAllItems().filter(item => item.sourceProduct.id === productId);
  },

  // Save multiple items at once (for batch generation)
  saveMultipleItems: (
    imageUrls: string[],
    sourceProduct: Product,
    colors: { primary: string; secondary: string; accent: string },
    generationType: 'original' | 'variant' | 'edited',
    options: {
      logo?: { base64: string; mimeType: string };
      customInstructions?: string;
      initialContext?: string;
      editInstruction?: string;
    } = {}
  ): LibraryItem[] => {
    const newItems = imageUrls.map((imageUrl, index) => ({
      id: `lib_${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
      imageUrl,
      sourceProduct,
      logo: options.logo,
      colors,
      customInstructions: options.customInstructions,
      initialContext: options.initialContext,
      generationType,
      editInstruction: options.editInstruction,
      createdAt: new Date(),
    }));

    const existingItems = libraryService.getAllItems();
    const updatedItems = [...newItems, ...existingItems]; // Add new items to the beginning
    
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(updatedItems));
    return newItems;
  }
};
