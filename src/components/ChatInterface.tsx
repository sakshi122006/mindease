import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Heart, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm here to listen and support you. How are you feeling today? 💙",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simple AI response simulation
    setTimeout(() => {
      const responses = [
        "I hear you, and I want you to know that your feelings are valid. 🌸",
        "Thank you for sharing that with me. You're being so brave. 💙",
        "Let's take a moment to breathe together. You're not alone in this. 🌟",
        "That sounds really challenging. I'm here to support you through this. 💜",
        "Your wellbeing matters. What helps you feel most calm? 🕊️",
      ];
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="card-soft max-w-2xl mx-auto h-96 flex flex-col">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/30">
        <div className="w-10 h-10 bg-primary-gradient rounded-full flex items-center justify-center animate-pulse-soft">
          <Heart className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-gradient">MindEase AI</h3>
          <p className="text-sm text-muted-foreground">Your caring companion</p>
        </div>
        <Sparkles className="w-5 h-5 text-primary ml-auto animate-float" />
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-3 rounded-3xl ${
                message.isUser
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/70 text-foreground'
              } transition-all duration-300 hover:scale-[1.02]`}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Share what's on your mind..."
          className="rounded-full border-border/50 bg-muted/30 focus:ring-primary"
        />
        <Button
          onClick={sendMessage}
          className="rounded-full w-12 h-12 p-0 bg-primary-gradient hover:scale-105 transition-transform"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};