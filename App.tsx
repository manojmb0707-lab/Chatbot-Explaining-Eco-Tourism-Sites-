
import React, { useState, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { Message } from './types';
import { initChat, sendMessageToBot } from './services/geminiService';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import HomeScreen from './components/HomeScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<'home' | 'chat'>('home');
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleStartChat = useCallback(() => {
    try {
      const chatInstance = initChat();
      setChat(chatInstance);
      setMessages([
        {
          id: 'init-message',
          text: '🌿 Hello! I am your guide to Karnataka\'s beautiful eco-tourism sites. How can I help you explore today?',
          sender: 'bot',
        },
      ]);
      setScreen('chat');
    } catch (error) {
      console.error("Initialization failed:", error);
      alert("Failed to initialize chat. Please check your connection and API key configuration.");
    }
  }, []);

  const handleSendMessage = async (userMessage: string) => {
    if (!chat) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: userMessage,
      sender: 'user',
    };

    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setIsLoading(true);

    try {
      const botResponseText = await sendMessageToBot(chat, userMessage);
      const newBotMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: 'bot',
      };
      setMessages((prevMessages) => [...prevMessages, newBotMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting right now. Please try again later.",
        sender: 'bot',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (screen === 'home') {
    return <HomeScreen onStartChat={handleStartChat} />;
  }

  return (
    <div className="flex flex-col h-screen bg-green-100 font-sans">
      <Header />
      <ChatWindow messages={messages} isLoading={isLoading} />
      <div className="sticky bottom-0">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default App;
