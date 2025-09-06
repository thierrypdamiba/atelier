export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface LibraryItem {
  id: string;
  imageUrl: string;
  sourceProduct: Product;
  logo?: { base64: string; mimeType: string };
  colors: { primary: string; secondary: string; accent: string };
  customInstructions?: string;
  initialContext?: string;
  generationType: 'original' | 'variant' | 'edited';
  editInstruction?: string;
  createdAt: Date;
}
