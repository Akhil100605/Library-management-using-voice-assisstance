import React from 'react';
import { User } from '../types';
import { currentUser } from '../data/mockUsers';
import { books } from '../data/mockBooks';

interface UserProfileProps {
  user?: User;
}

const UserProfile: React.FC<UserProfileProps> = ({ user = currentUser }) => {
  // Get book titles from history
  const userHistory = user.history.map(record => {
    const book = books.find(b => b.id === record.bookId);
    return {
      ...record,
      bookTitle: book?.title || 'Unknown Book',
      bookAuthor: book?.author || 'Unknown Author'
    };
  });
  
  return (
    <div className="bg-[#121212] text-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <div className="bg-[#1E1E1E] p-6 rounded-lg">
            <div className="w-24 h-24 mx-auto bg-[#BB86FC] rounded-full flex items-center justify-center text-2xl font-bold">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            
            <h2 className="text-xl font-bold mt-4 text-center">{user.name}</h2>
            
            <div className="mt-6">
              <h3 className="text-sm uppercase text-gray-400 font-medium mb-2">Favorite Genres</h3>
              <div className="flex flex-wrap gap-2">
                {user.preferences.favoriteGenres.map(genre => (
                  <span 
                    key={genre} 
                    className="bg-[#2C2C2C] text-[#BB86FC] px-3 py-1 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-4">
              <h3 className="text-sm uppercase text-gray-400 font-medium mb-2">Reading Level</h3>
              <p>{user.preferences.readingLevel}</p>
            </div>
          </div>
        </div>
        
        <div className="md:w-2/3">
          <h2 className="text-2xl font-bold mb-4">Reading History</h2>
          
          {userHistory.length === 0 ? (
            <p className="text-gray-400">No reading history yet.</p>
          ) : (
            <div className="space-y-4">
              {userHistory.map((record, index) => (
                <div 
                  key={index} 
                  className="bg-[#1E1E1E] p-4 rounded-lg border-l-4 border-[#03DAC6]"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{record.bookTitle}</h3>
                      <p className="text-sm text-gray-400">{record.bookAuthor}</p>
                    </div>
                    <div className="flex items-center">
                      <span className={`text-sm px-2 py-1 rounded ${
                        record.action === 'borrow' 
                          ? 'bg-green-900 text-green-300' 
                          : record.action === 'return'
                            ? 'bg-blue-900 text-blue-300'
                            : 'bg-gray-800 text-gray-300'
                      }`}>
                        {record.action.charAt(0).toUpperCase() + record.action.slice(1)}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(record.timestamp).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-6">
            <h2 className="text-2xl font-bold mb-4">Settings</h2>
            <div className="bg-[#1E1E1E] p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <span>Notification Preferences</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:bg-[#03DAC6] peer-focus:ring-2 peer-focus:ring-[#03DAC6] peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Dark Mode</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:bg-[#03DAC6] peer-focus:ring-2 peer-focus:ring-[#03DAC6] peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;