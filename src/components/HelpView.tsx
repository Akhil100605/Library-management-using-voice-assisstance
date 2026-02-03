import React from 'react';
import { Mic } from 'lucide-react';

const HelpView: React.FC = () => {
  const exampleCommands = [
    {
      command: "Search for The Great Gatsby",
      description: "Searches for books with a specific title"
    },
    {
      command: "Find books by J.R.R. Tolkien",
      description: "Searches for books by a specific author"
    },
    {
      command: "Browse category Fantasy",
      description: "Shows all books in a specific genre"
    },
    {
      command: "Show recommendations",
      description: "Displays personalized book recommendations"
    },
    {
      command: "Get book details for Dune",
      description: "Shows detailed information about a specific book"
    },
    {
      command: "Show my profile",
      description: "Opens your user profile"
    },
    {
      command: "Help",
      description: "Displays this help information"
    }
  ];

  return (
    <div className="bg-[#121212] text-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">Voice Commands Help</h1>
      
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-[#BB86FC]">How to Use Voice Commands</h2>
        <div className="bg-[#1E1E1E] p-4 rounded-lg">
          <ol className="list-decimal pl-5 space-y-3">
            <li>Click the microphone button <Mic className="w-4 h-4 inline-block text-[#BB86FC] mx-1" /> at the bottom right of the screen</li>
            <li>Wait for the "Listening..." indicator (the microphone will pulse)</li>
            <li>Speak your command clearly</li>
            <li>The system will process your command and perform the corresponding action</li>
          </ol>
        </div>
      </div>
      
      <div>
        <h2 className="text-xl font-semibold mb-4 text-[#BB86FC]">Available Voice Commands</h2>
        <div className="grid gap-4">
          {exampleCommands.map((item, index) => (
            <div key={index} className="bg-[#1E1E1E] p-4 rounded-lg">
              <p className="font-bold text-[#03DAC6]">"{item.command}"</p>
              <p className="text-gray-300 text-sm mt-1">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 bg-[#2C2C2C] p-4 rounded-lg border-l-4 border-[#BB86FC]">
          <h3 className="font-semibold mb-2">Tips for Better Recognition</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>Speak clearly and at a moderate pace</li>
            <li>Reduce background noise when possible</li>
            <li>Try rephrasing if a command isn't recognized</li>
            <li>You can use slightly different wording than the examples shown</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HelpView;