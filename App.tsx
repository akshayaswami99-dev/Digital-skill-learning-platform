
import React, { useState, useCallback, useEffect } from 'react';
import { Message, Role } from './types';
import { getChatResponse } from './services/geminiService';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: Role.MODEL,
      content: "Hello! I'm SkillPathGPT, your expert AI learning assistant. I'm here to help you find the perfect skill-based courses to achieve your career goals. To start, could you tell me a bit about what you'd like to learn or what career path you're interested in?",
      id: `initial-${Date.now()}`
    }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSendMessage = useCallback(async (userInput: string) => {
    if (!userInput.trim()) return;

    const userMessage: Message = {
      role: Role.USER,
      content: userInput,
      id: `user-${Date.now()}`
    };
    
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setIsLoading(true);

    const modelMessageId = `model-${Date.now()}`;
    // Add a placeholder for the model's response
    setMessages(prevMessages => [...prevMessages, { role: Role.MODEL, content: '', id: modelMessageId }]);

    try {
      const stream = getChatResponse(userInput);
      let fullResponse = '';
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prevMessages =>
          prevMessages.map(msg =>
            msg.id === modelMessageId ? { ...msg, content: fullResponse } : msg
          )
        );
      }
    } catch (error) {
      console.error("Error getting response from Gemini:", error);
      const errorMessage = "I'm sorry, but I'm having trouble connecting right now. Please try again later.";
      setMessages(prevMessages =>
        prevMessages.map(msg =>
          msg.id === modelMessageId ? { ...msg, content: errorMessage } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header />
      <ChatInterface
        messages={messages}
        isLoading={isLoading}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default App;
