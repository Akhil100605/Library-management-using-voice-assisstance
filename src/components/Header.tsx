import React from 'react';
import { Book, User as UserIcon, Home, HelpCircle } from 'lucide-react';
import { currentUser } from '../data/mockUsers';

interface HeaderProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  return (
    <header className="bg-[#121212] text-white py-4 shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center mb-4 md:mb-0">
            <Book className="w-8 h-8 text-[#BB86FC] mr-2" />
            <h1 className="text-xl md:text-2xl font-bold">Voice Library Assistant</h1>
          </div>
          
          <nav className="flex items-center space-x-1 md:space-x-4">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 rounded-md flex items-center ${
                currentView === 'home' 
                  ? 'bg-[#BB86FC] text-white' 
                  : 'text-gray-300 hover:bg-[#2C2C2C]'
              }`}
            >
              <Home className="w-5 h-5 mr-1" />
              <span className="hidden md:inline">Home</span>
            </button>
            
            <button
              onClick={() => onNavigate('profile')}
              className={`px-3 py-2 rounded-md flex items-center ${
                currentView === 'profile' 
                  ? 'bg-[#BB86FC] text-white' 
                  : 'text-gray-300 hover:bg-[#2C2C2C]'
              }`}
            >
              <UserIcon className="w-5 h-5 mr-1" />
              <span className="hidden md:inline">{currentUser.name}</span>
            </button>
            
            <button
              onClick={() => onNavigate('help')}
              className={`px-3 py-2 rounded-md flex items-center ${
                currentView === 'help' 
                  ? 'bg-[#BB86FC] text-white' 
                  : 'text-gray-300 hover:bg-[#2C2C2C]'
              }`}
            >
              <HelpCircle className="w-5 h-5 mr-1" />
              <span className="hidden md:inline">Help</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;