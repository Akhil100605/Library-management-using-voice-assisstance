import React, { useState } from 'react';
import { Upload, X, Check, AlertCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { genres } from '../data/mockBooks';

interface BookUploadProps {
  onClose: () => void;
  onUpload: (bookData: any) => void;
}

const BookUpload: React.FC<BookUploadProps> = ({ onClose, onUpload }) => {
  const [file, setFile] = useState<File | null>(null);
  const [bookData, setBookData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    description: '',
    coverUrl: ''
  });
  const [error, setError] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a PDF file');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setIsUploading(true);
    try {
      // In a real application, you would upload the file to a storage service
      // and get back a URL. For now, we'll create a mock URL
      const mockFileUrl = `books/${uuidv4()}-${file.name}`;
      
      const newBook = {
        ...bookData,
        id: uuidv4(),
        publicationDate: new Date().toISOString(),
        fileUrl: mockFileUrl,
      };

      onUpload(newBook);
      onClose();
    } catch (err) {
      setError('Failed to upload book. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1E1E1E] rounded-lg p-6 w-full max-w-2xl mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Upload Book</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* File Upload Area */}
          <div className="border-2 border-dashed border-[#BB86FC] rounded-lg p-8 text-center">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              id="book-file"
            />
            <label
              htmlFor="book-file"
              className="cursor-pointer flex flex-col items-center"
            >
              <Upload className="w-12 h-12 text-[#BB86FC] mb-2" />
              <span className="text-white mb-2">
                {file ? file.name : 'Click to upload PDF'}
              </span>
              <span className="text-sm text-gray-400">
                Maximum file size: 100MB
              </span>
            </label>
          </div>

          {/* Book Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 mb-1">Title</label>
              <input
                type="text"
                value={bookData.title}
                onChange={(e) => setBookData({ ...bookData, title: e.target.value })}
                className="w-full bg-[#2C2C2C] text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#BB86FC]"
                required
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1">Author</label>
              <input
                type="text"
                value={bookData.author}
                onChange={(e) => setBookData({ ...bookData, author: e.target.value })}
                className="w-full bg-[#2C2C2C] text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#BB86FC]"
                required
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1">ISBN</label>
              <input
                type="text"
                value={bookData.isbn}
                onChange={(e) => setBookData({ ...bookData, isbn: e.target.value })}
                className="w-full bg-[#2C2C2C] text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#BB86FC]"
                required
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1">Genre</label>
              <select
                value={bookData.genre}
                onChange={(e) => setBookData({ ...bookData, genre: e.target.value })}
                className="w-full bg-[#2C2C2C] text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#BB86FC]"
                required
              >
                <option value="">Select a genre</option>
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-400 mb-1">Cover Image URL</label>
              <input
                type="url"
                value={bookData.coverUrl}
                onChange={(e) => setBookData({ ...bookData, coverUrl: e.target.value })}
                className="w-full bg-[#2C2C2C] text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#BB86FC]"
                placeholder="https://example.com/cover.jpg"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-400 mb-1">Description</label>
              <textarea
                value={bookData.description}
                onChange={(e) => setBookData({ ...bookData, description: e.target.value })}
                className="w-full bg-[#2C2C2C] text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#BB86FC] h-32"
                required
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center text-[#CF6679] space-x-2">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="px-6 py-2 rounded-lg bg-[#BB86FC] text-white hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isUploading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  <span>Upload Book</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookUpload;