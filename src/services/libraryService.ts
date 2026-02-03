import { Book, User, Recommendation } from '../types';
import { books } from '../data/mockBooks';
import { currentUser } from '../data/mockUsers';

export function searchBooks(query: string, field: 'title' | 'author' | 'isbn' = 'title'): Book[] {
  const lowerQuery = query.toLowerCase();
  return books.filter(book => book[field].toLowerCase().includes(lowerQuery));
}

export function getBooksByGenre(genre: string): Book[] {
  return books.filter(book => 
    book.genre.toLowerCase() === genre.toLowerCase()
  );
}

export function getBookDetails(id: string): Book | undefined {
  return books.find(book => book.id === id);
}

export function getBooksByAuthor(author: string): Book[] {
  return books.filter(book => 
    book.author.toLowerCase().includes(author.toLowerCase())
  );
}

export function getRecommendations(user: User = currentUser): Recommendation[] {
  // A simple recommendation algorithm based on user preferences
  const { favoriteGenres } = user.preferences;
  const recommendations: Recommendation[] = [];
  
  // Books the user hasn't interacted with
  const viewedBookIds = new Set(user.history.map(h => h.bookId));
  const unviewedBooks = books.filter(book => !viewedBookIds.has(book.id));
  
  // Books in favorite genres get higher confidence
  for (const book of unviewedBooks) {
    let confidence = 0.5; // Base confidence
    
    // Increase confidence for favorite genres
    if (favoriteGenres.includes(book.genre)) {
      confidence += 0.3;
    }
    
    // Add some randomness for variety
    confidence += Math.random() * 0.2;
    
    // Cap at 1.0
    confidence = Math.min(confidence, 1.0);
    
    recommendations.push({
      userId: user.id,
      bookId: book.id,
      confidenceScore: confidence,
      reason: favoriteGenres.includes(book.genre) 
        ? `Based on your interest in ${book.genre}`
        : 'You might enjoy exploring this'
    });
  }
  
  // Sort by confidence score
  return recommendations.sort((a, b) => b.confidenceScore - a.confidenceScore);
}