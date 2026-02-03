import React from 'react';
import { Book } from '../types';
import BookCard from './BookCard';

interface BookGridProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  emptyMessage?: string;
}

const BookGrid: React.FC<BookGridProps> = ({ 
  books, 
  onSelectBook,
  emptyMessage = "No books found matching your criteria."
}) => {
  if (books.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {books.map(book => (
        <BookCard 
          key={book.id} 
          book={book} 
          onClick={onSelectBook} 
        />
      ))}
    </div>
  );
};

export default BookGrid;