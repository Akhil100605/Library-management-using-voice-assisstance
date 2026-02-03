import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';
import BookDetails from '../components/BookDetails';
import BookUpload from '../components/BookUpload';
import { Book } from '../types';
import { searchBooks, getBooksByGenre, getRecommendations } from '../services/libraryService';
import { books, genres } from '../data/mockBooks';
import { currentUser } from '../data/mockUsers';
import { Upload } from 'lucide-react';

interface HomeProps {
  searchQuery?: { action: string; params?: Record<string, string> };
}

const Home: React.FC<HomeProps> = ({ searchQuery }) => {
  const [displayedBooks, setDisplayedBooks] = useState<Book[]>(books);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchTitle, setSearchTitle] = useState<string>('All Books');
  const [showUpload, setShowUpload] = useState(false);
  
  // Process search queries (from voice commands or manual search)
  useEffect(() => {
    if (searchQuery) {
      switch (searchQuery.action) {
        case 'searchBook':
          if (searchQuery.params?.title) {
            const results = searchBooks(searchQuery.params.title, 'title');
            setDisplayedBooks(results);
            setSearchTitle(`Search results for "${searchQuery.params.title}"`);
          }
          break;
          
        case 'searchAuthor':
          if (searchQuery.params?.author) {
            const results = searchBooks(searchQuery.params.author, 'author');
            setDisplayedBooks(results);
            setSearchTitle(`Books by ${searchQuery.params.author}`);
          }
          break;
          
        case 'browseCategory':
          if (searchQuery.params?.genre) {
            const results = getBooksByGenre(searchQuery.params.genre);
            setDisplayedBooks(results);
            setSearchTitle(`${searchQuery.params.genre} Books`);
          }
          break;
          
        case 'getRecommendations':
          const recommendations = getRecommendations(currentUser);
          const recommendedBooks = recommendations
            .slice(0, 8)
            .map(rec => books.find(book => book.id === rec.bookId))
            .filter((book): book is Book => !!book);
            
          setDisplayedBooks(recommendedBooks);
          setSearchTitle('Recommended for You');
          break;
          
        case 'getBookDetails':
          if (searchQuery.params?.title) {
            const book = books.find(b => 
              b.title.toLowerCase().includes(searchQuery.params?.title?.toLowerCase() || '')
            );
            if (book) {
              setSelectedBook(book);
            }
          }
          break;
          
        default:
          setDisplayedBooks(books);
          setSearchTitle('All Books');
      }
    }
  }, [searchQuery]);
  
  // Handle voice search
  const handleVoiceSearch = () => {
    const voiceButton = document.querySelector('.voice-trigger');
    if (voiceButton instanceof HTMLElement) {
      voiceButton.click();
    }
  };
  
  // Handle manual search
  const handleSearch = (query: string) => {
    const results = searchBooks(query);
    setDisplayedBooks(results);
    setSearchTitle(`Search results for "${query}"`);
  };
  
  // Handle genre selection
  const handleGenreSelect = (genre: string) => {
    const results = getBooksByGenre(genre);
    setDisplayedBooks(results);
    setSearchTitle(`${genre} Books`);
  };
  
  // Show all books
  const handleShowAll = () => {
    setDisplayedBooks(books);
    setSearchTitle('All Books');
  };
  
  // Show recommendations
  const handleShowRecommendations = () => {
    const recommendations = getRecommendations(currentUser);
    const recommendedBooks = recommendations
      .slice(0, 8)
      .map(rec => books.find(book => book.id === rec.bookId))
      .filter((book): book is Book => !!book);
      
    setDisplayedBooks(recommendedBooks);
    setSearchTitle('Recommended for You');
  };

  // Handle book upload
  const handleBookUpload = (bookData: Book) => {
    // In a real application, this would be handled by a backend service
    books.push(bookData);
    setDisplayedBooks([...books]);
    setSearchTitle('All Books');
  };
  
  if (selectedBook) {
    return <BookDetails book={selectedBook} onBack={() => setSelectedBook(null)} />;
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <SearchBar 
          onSearch={handleSearch} 
          onVoiceSearch={handleVoiceSearch}
        />
      </div>
      
      <div className="mb-6 flex flex-wrap gap-2 items-center">
        <button
          onClick={handleShowAll}
          className="bg-[#2C2C2C] text-white px-4 py-2 rounded-lg hover:bg-[#3C3C3C] transition-colors"
        >
          All Books
        </button>
        {genres.map(genre => (
          <button
            key={genre}
            onClick={() => handleGenreSelect(genre)}
            className="bg-[#2C2C2C] text-white px-4 py-2 rounded-lg hover:bg-[#3C3C3C] transition-colors"
          >
            {genre}
          </button>
        ))}
        <button
          onClick={handleShowRecommendations}
          className="bg-[#BB86FC] text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          Recommendations
        </button>
        <button
          onClick={() => setShowUpload(true)}
          className="ml-auto bg-[#03DAC6] text-black px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors flex items-center gap-2"
        >
          <Upload className="w-5 h-5" />
          Upload Book
        </button>
      </div>
      
      <h2 className="text-2xl font-bold text-white mb-6">{searchTitle}</h2>
      
      <BookGrid 
        books={displayedBooks} 
        onSelectBook={setSelectedBook} 
        emptyMessage="No books found. Try a different search term or browse by category."
      />

      {showUpload && (
        <BookUpload
          onClose={() => setShowUpload(false)}
          onUpload={handleBookUpload}
        />
      )}
    </div>
  );
};

export default Home;