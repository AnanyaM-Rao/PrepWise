'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Vapi from '@vapi-ai/web';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export const useVapi = () => {
  const vapiRef = useRef<Vapi | null>(null);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [transcript, setTranscript] = useState<string>('');
  const [volumeLevel, setVolumeLevel] = useState(0);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
    
    if (!publicKey) {
      console.error('Vapi public key not found');
      return;
    }

    // Initialize Vapi
    vapiRef.current = new Vapi(publicKey);

    // Call started
    vapiRef.current.on('call-start', () => {
      console.log('Call started');
      setIsSessionActive(true);
      setIsLoading(false);
    });

    // Call ended
    vapiRef.current.on('call-end', () => {
      console.log('Call ended');
      setIsSessionActive(false);
      setIsSpeaking(false);
      setIsLoading(false);
    });

    // Speech started
    vapiRef.current.on('speech-start', () => {
      console.log('Assistant started speaking');
      setIsSpeaking(true);
    });

    // Speech ended
    vapiRef.current.on('speech-end', () => {
      console.log('Assistant stopped speaking');
      setIsSpeaking(false);
    });

    // Volume level
    vapiRef.current.on('volume-level', (level: number) => {
      setVolumeLevel(level);
    });

    // Messages
    vapiRef.current.on('message', (message: any) => {
      console.log('Message:', message);

      if (message.type === 'transcript' && message.transcriptType === 'final') {
        const newMessage: Message = {
          role: message.role === 'assistant' ? 'assistant' : 'user',
          content: message.transcript,
          timestamp: new Date(),
        };
        
        setMessages((prev) => [...prev, newMessage]);
      }

      if (message.type === 'function-call') {
        console.log('Function call:', message);
      }
    });

    // Error handling
    vapiRef.current.on('error', (error: any) => {
      console.error('Vapi error:', error);
      setIsLoading(false);
      setIsSessionActive(false);
    });

    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop();
      }
    };
  }, []);

  const start = useCallback(async (assistantConfig?: any) => {
    if (!vapiRef.current) return;

    try {
      setIsLoading(true);
      
      const config = assistantConfig || {
        name: 'Interview Assistant',
        model: {
          provider: 'openai',
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: `You are a professional interviewer conducting a mock interview. Your role:

1. Ask relevant, thoughtful questions based on the candidate's responses
2. Listen actively and ask follow-up questions
3. Be professional but warm and encouraging
4. Conduct a 5-10 minute interview with 4-5 main questions
5. Ask behavioral and technical questions as appropriate
6. At the end, provide constructive feedback

Interview structure:
- Start with "Tell me about yourself"
- Ask 3-4 main questions (behavioral or technical)
- Ask 1-2 follow-up questions based on responses  
- End with "Do you have any questions for me?"
- Provide brief feedback on strengths and areas to improve

Keep responses concise and natural. Speak like a real interviewer would.`,
            },
          ],
        },
        voice: {
          provider: 'playht',
          voiceId: 'jennifer',
        },
        firstMessage: "Hello! Thanks for joining me today. I'm excited to learn more about you. Let's start with this: can you tell me a bit about yourself and what brings you here today?",
      };

      await vapiRef.current.start(config);
    } catch (error) {
      console.error('Error starting call:', error);
      setIsLoading(false);
    }
  }, []);

  const stop = useCallback(() => {
    if (vapiRef.current) {
      vapiRef.current.stop();
    }
  }, []);

  const send = useCallback((message: string) => {
    if (vapiRef.current) {
      vapiRef.current.send({
        type: 'add-message',
        message: {
          role: 'system',
          content: message,
        },
      });
    }
  }, []);

  return {
    isSessionActive,
    isLoading,
    isSpeaking,
    messages,
    volumeLevel,
    start,
    stop,
    send,
  };
};