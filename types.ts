export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  pages: string[]; // Each string is the full text of a page
  coverUrl: string; // URL for the book cover image
}

export enum AIContentType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  SUMMARY = 'SUMMARY',
  PORTRAITS = 'PORTRAITS',
}

export interface GeneratedMedia {
  type: AIContentType;
  content: string; // URL or text
  loading: boolean;
  timestamp: number;
}

export interface CharacterPortrait {
  name: string;
  imageUrl: string;
}

// Helper type for the structured response of character identification
export interface CharacterData {
  name: string;
  description: string;
}