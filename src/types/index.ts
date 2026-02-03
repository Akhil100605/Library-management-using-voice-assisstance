export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publicationDate: string;
  coverUrl: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  preferences: {
    favoriteGenres: string[];
    readingLevel: string;
  };
  history: {
    bookId: string;
    timestamp: number;
    action: 'view' | 'borrow' | 'return';
  }[];
}

export interface VoiceCommand {
  command: string;
  action: string;
  params?: Record<string, string>;
}

export interface Recommendation {
  userId: string;
  bookId: string;
  confidenceScore: number;
  reason: string;
}

export type VoiceRecognitionStatus = 
  | 'inactive'
  | 'listening'
  | 'processing'
  | 'error'
  | 'success';
  
export interface VoiceState {
  status: VoiceRecognitionStatus;
  error?: string;
  transcript?: string;
  confidence?: number;
  lastCommand?: VoiceCommand;
}