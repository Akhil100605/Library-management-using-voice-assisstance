import { VoiceCommand } from '../types';
import { books, genres } from '../data/mockBooks';

// Helper function to find the best matching book title
function findBestMatchingBook(text: string): string | null {
  const words = text.toLowerCase().split(' ');
  
  // Try to find exact matches first
  const exactMatch = books.find(book => 
    text.toLowerCase().includes(book.title.toLowerCase())
  );
  if (exactMatch) return exactMatch.title;
  
  // Try to find partial matches
  for (const book of books) {
    const titleWords = book.title.toLowerCase().split(' ');
    const matchCount = titleWords.filter(word => words.includes(word)).length;
    if (matchCount >= Math.min(2, titleWords.length)) {
      return book.title;
    }
  }
  
  return null;
}

// Helper function to find the best matching genre
function findBestMatchingGenre(text: string): string | null {
  const normalizedText = text.toLowerCase();
  
  // Try exact matches first
  const exactMatch = genres.find(genre => 
    normalizedText.includes(genre.toLowerCase())
  );
  if (exactMatch) return exactMatch;
  
  // Try partial matches
  for (const genre of genres) {
    const genreWords = genre.toLowerCase().split(' ');
    if (genreWords.some(word => normalizedText.includes(word))) {
      return genre;
    }
  }
  
  return null;
}

const COMMAND_PATTERNS = [
  // Original patterns with enhanced flexibility
  {
    regex: /.*(?:search|find|look for|show me).*(?:book|title)?.*?(["'][\w\s]+["']|\b[\w\s]+\b)(?:\s+by\s+(.+))?/i,
    action: 'searchBook',
    paramMap: (matches: RegExpMatchArray, fullText: string) => {
      const bookTitle = findBestMatchingBook(matches[1]) || matches[1].replace(/["']/g, '');
      return {
        title: bookTitle,
        author: matches[2] || ''
      };
    }
  },
  {
    regex: /.*(?:by|written by|author).*?([\w\s]+)/i,
    action: 'searchAuthor',
    paramMap: (matches: RegExpMatchArray) => ({ author: matches[1].trim() })
  },
  {
    regex: /.*(?:category|genre|type).*?([\w\s]+)/i,
    action: 'browseCategory',
    paramMap: (matches: RegExpMatchArray, fullText: string) => {
      const genre = findBestMatchingGenre(fullText) || matches[1].trim();
      return { genre };
    }
  },
  {
    regex: /.*(?:recommend|suggestion).*?/i,
    action: 'getRecommendations',
    paramMap: () => ({})
  },
  {
    regex: /.*(?:detail|about|tell me about).*?([\w\s]+)/i,
    action: 'getBookDetails',
    paramMap: (matches: RegExpMatchArray, fullText: string) => {
      const bookTitle = findBestMatchingBook(fullText) || matches[1].trim();
      return { title: bookTitle };
    }
  },
  {
    regex: /.*(?:profile|account|my info).*?/i,
    action: 'showProfile',
    paramMap: () => ({})
  },
  {
    regex: /.*(?:help|assist|guide).*?/i,
    action: 'showHelp',
    paramMap: () => ({})
  }
];

export function processCommand(transcript: string): VoiceCommand | null {
  const cleanedTranscript = transcript.trim();
  
  // Try to match against known patterns
  for (const pattern of COMMAND_PATTERNS) {
    const matches = cleanedTranscript.match(pattern.regex);
    if (matches) {
      return {
        command: matches[0],
        action: pattern.action,
        params: pattern.paramMap(matches, cleanedTranscript)
      };
    }
  }
  
  // If no pattern matches but contains book or genre information,
  // try to extract it for a generic search
  const bookTitle = findBestMatchingBook(cleanedTranscript);
  if (bookTitle) {
    return {
      command: cleanedTranscript,
      action: 'searchBook',
      params: { title: bookTitle }
    };
  }
  
  const genre = findBestMatchingGenre(cleanedTranscript);
  if (genre) {
    return {
      command: cleanedTranscript,
      action: 'browseCategory',
      params: { genre }
    };
  }
  
  return null;
}

export function getCommandFeedback(command: VoiceCommand | undefined): string {
  if (!command) return "Command not recognized. Please try again.";
  
  switch (command.action) {
    case 'searchBook':
      return `Searching for book: ${command.params?.title}${command.params?.author ? ` by ${command.params.author}` : ''}`;
    
    case 'searchAuthor':
      return `Finding books by author: ${command.params?.author}`;
    
    case 'browseCategory':
      return `Browsing books in category: ${command.params?.genre}`;
    
    case 'getRecommendations':
      return 'Getting book recommendations based on your preferences';
    
    case 'getBookDetails':
      return `Showing details for: ${command.params?.title}`;
    
    case 'showProfile':
      return 'Opening your profile';
    
    case 'showHelp':
      return 'Showing help information';
    
    default:
      return "Processing your command...";
  }
}