import { useState, useEffect, useCallback, useRef } from 'react';
import { VoiceState, VoiceCommand } from '../types';
import { processCommand } from '../services/commandProcessor';

// Interface for the Web Speech API's SpeechRecognition
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onerror: (event: any) => void;
  onresult: (event: any) => void;
  onend: () => void;
}

// Declaration for the global SpeechRecognition constructor
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

export const useVoiceRecognition = () => {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    status: 'inactive',
  });
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const timeoutRef = useRef<number | null>(null);

  // Initialize speech recognition
  const initRecognition = useCallback(() => {
    // Check browser support
    if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      setVoiceState({
        status: 'error',
        error: 'Speech recognition not supported in this browser.'
      });
      return null;
    }

    // Create instance
    const SpeechRecognitionConstructor = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognitionConstructor();
    
    // Configure
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    // Event handlers
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      
      setVoiceState(prev => ({
        ...prev,
        status: 'processing',
        transcript,
        confidence
      }));
      
      // Process the command
      const command = processCommand(transcript);
      if (command) {
        setVoiceState(prev => ({
          ...prev,
          status: 'success',
          lastCommand: command
        }));
      } else {
        setVoiceState(prev => ({
          ...prev,
          status: 'error',
          error: 'Command not recognized'
        }));
      }
    };
    
    recognition.onerror = (event) => {
      setVoiceState({
        status: 'error',
        error: `Speech recognition error: ${event.error}`
      });
    };
    
    recognition.onend = () => {
      // Only set to inactive if we're not in an error or success state
      setVoiceState(prev => 
        prev.status !== 'error' && prev.status !== 'success' 
          ? { status: 'inactive' } 
          : prev
      );
      
      // Clear timeout if it exists
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
    
    return recognition;
  }, []);

  // Start listening
  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      recognitionRef.current = initRecognition();
    }
    
    if (recognitionRef.current) {
      setVoiceState({ status: 'listening' });
      recognitionRef.current.start();
      
      // Set timeout for 5 seconds
      timeoutRef.current = window.setTimeout(() => {
        if (recognitionRef.current && voiceState.status === 'listening') {
          recognitionRef.current.stop();
          setVoiceState({
            status: 'error',
            error: 'Listening timeout. Please try again.'
          });
        }
      }, 5000);
    }
  }, [initRecognition, voiceState.status]);

  // Stop listening
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Reset state
  const resetState = useCallback(() => {
    setVoiceState({ status: 'inactive' });
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    voiceState,
    startListening,
    stopListening,
    resetState
  };
};