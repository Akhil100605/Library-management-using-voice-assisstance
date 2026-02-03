import React from 'react';
import { Book } from '../types';
import { ArrowLeft } from 'lucide-react';

interface BookDetailsProps {
  book: Book;
  onBack: () => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book, onBack }) => {
  return (
    <div className="bg-[#121212] text-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
      <button 
        onClick={onBack}
        className="mb-4 flex items-center text-[#BB86FC] hover:text-[#03DAC6] transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-1" />
        Back to results
      </button>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <div className="rounded-lg overflow-hidden shadow-md">
            <img 
              src={book.coverUrl} 
              alt={`Cover of ${book.title}`} 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
        
        <div className="md:w-2/3">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{book.title}</h1>
          <p className="text-xl text-gray-300 mb-4">by {book.author}</p>
          
          <div className="mb-4">
            <span className="inline-block bg-[#BB86FC] text-white px-3 py-1 rounded-full text-sm">
              {book.genre}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-400">ISBN</p>
              <p>{book.isbn}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Publication Date</p>
              <p>{new Date(book.publicationDate).toLocaleDateString()}</p>
            </div>
          </div>
          
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-gray-300 leading-relaxed">
            {book.description}
          </p>
          
          <div className="mt-6 flex gap-3">
            <button className="bg-[#03DAC6] text-[#121212] px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
              Borrow
            </button>
            <button className="border border-[#BB86FC] text-[#BB86FC] px-4 py-2 rounded-lg font-medium hover:bg-[#BB86FC] hover:bg-opacity-10 transition-colors">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;