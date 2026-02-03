import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Home from './views/Home';
import UserProfile from './components/UserProfile';
import HelpView from './components/HelpView';
import VoiceListener from './components/VoiceListener';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [searchQuery, setSearchQuery] = useState<{ action: string; params?: Record<string, string> }>();
  
  // Handle voice commands
  const handleCommand = useCallback((action: string, params?: Record<string, string>) => {
    // Handle navigation commands
    if (action === 'showProfile') {
      setCurrentView('profile');
      return;
    } else if (action === 'showHelp') {
      setCurrentView('help');
      return;
    }
    
    // For search-related commands, navigate to home and set the search query
    setCurrentView('home');
    setSearchQuery({ action, params });
  }, []);
  
  // Render the current view
  const renderCurrentView = () => {
    switch (currentView) {
      case 'profile':
        return <UserProfile />;
      case 'help':
        return <HelpView />;
      case 'home':
      default:
        return <Home searchQuery={searchQuery} />;
    }
  };
  
  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Header onNavigate={setCurrentView} currentView={currentView} />
      
      <main className="container mx-auto px-4 py-6">
        {renderCurrentView()}
      </main>
      
      <VoiceListener onCommand={handleCommand} />
    </div>
  );
}

export default App;