import React, { useCallback } from 'react';
import { Mic, MicOff, AlertCircle, CheckCircle } from 'lucide-react';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { getCommandFeedback } from '../services/commandProcessor';

interface VoiceListenerProps {
  onCommand: (action: string, params?: Record<string, string>) => void;
}

const VoiceListener: React.FC<VoiceListenerProps> = ({ onCommand }) => {
  const { voiceState, startListening, stopListening, resetState } = useVoiceRecognition();
  
  const handleCommandAction = useCallback(() => {
    if (voiceState.status === 'success' && voiceState.lastCommand) {
      onCommand(voiceState.lastCommand.action, voiceState.lastCommand.params);
      setTimeout(resetState, 3000); // Reset after showing success
    }
  }, [voiceState, onCommand, resetState]);
  
  // Call handler when command is successful
  React.useEffect(() => {
    if (voiceState.status === 'success') {
      handleCommandAction();
    }
  }, [voiceState.status, handleCommandAction]);

  // Get status color
  const getStatusColor = () => {
    switch (voiceState.status) {
      case 'listening': return 'bg-secondary';
      case 'processing': return 'bg-accent';
      case 'error': return 'bg-[#CF6679]';
      case 'success': return 'bg-green-500';
      default: return 'bg-gray-600';
    }
  };

  // Get icon based on status
  const StatusIcon = () => {
    switch (voiceState.status) {
      case 'listening':
        return <Mic className="w-6 h-6 text-white" />;
      case 'error':
        return <AlertCircle className="w-6 h-6 text-white" />;
      case 'success':
        return <CheckCircle className="w-6 h-6 text-white" />;
      default:
        return <MicOff className="w-6 h-6 text-white" />;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="flex flex-col items-end space-y-3">
        {/* Feedback area */}
        {(voiceState.status === 'listening' || 
          voiceState.status === 'processing' || 
          voiceState.status === 'success' || 
          voiceState.status === 'error') && (
          <div className="bg-[#1E1E1E] text-white p-3 rounded-lg shadow-lg max-w-xs">
            {voiceState.status === 'error' ? (
              <p className="text-[#CF6679]">{voiceState.error || 'Error processing command'}</p>
            ) : voiceState.status === 'success' ? (
              <p className="text-green-400">{getCommandFeedback(voiceState.lastCommand)}</p>
            ) : voiceState.status === 'listening' ? (
              <p className="text-secondary animate-pulse">Listening...</p>
            ) : (
              <p className="text-accent">Processing command...</p>
            )}
            {voiceState.transcript && (
              <p className="text-sm text-gray-400 mt-1">"{voiceState.transcript}"</p>
            )}
          </div>
        )}
        
        {/* Microphone button */}
        <button
          onClick={voiceState.status === 'listening' ? stopListening : startListening}
          className={`voice-trigger ${getStatusColor()} p-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl transform hover:scale-105`}
          aria-label={voiceState.status === 'listening' ? 'Stop listening' : 'Start voice command'}
        >
          <StatusIcon />
          
          {/* Pulse animation for listening state */}
          {voiceState.status === 'listening' && (
            <>
              <span className="absolute inset-0 rounded-full bg-secondary opacity-60 animate-ping"></span>
              <span className="absolute inset-0 rounded-full bg-secondary opacity-30 animate-pulse"></span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default VoiceListener;