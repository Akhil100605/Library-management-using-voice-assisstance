import React from 'react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  return (
    <div 
      className="bg-[#1E1E1E] rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl transform hover:scale-[1.02] cursor-pointer"
      onClick={() => onClick(book)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={book.coverUrl} 
          alt={`Cover of ${book.title}`} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
          <span className="text-xs font-medium text-white px-2 py-1 rounded bg-[#BB86FC] bg-opacity-80">
            {book.genre}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{book.title}</h3>
        <p className="text-sm text-gray-300 mb-2">{book.author}</p>
        <p className="text-xs text-gray-400">ISBN: {book.isbn}</p>
        <p className="text-xs text-gray-400">Published: {new Date(book.publicationDate).getFullYear()}</p>
      </div>
    </div>
  );
};

export default BookCard;