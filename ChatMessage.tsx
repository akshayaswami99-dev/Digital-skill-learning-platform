
import React from 'react';
import { Message, Role } from '../types';
import { BotIcon, UserIcon } from './icons/ChatIcons';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

const TypingIndicator: React.FC = () => (
  <div className="flex items-center space-x-1">
    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
    <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
  </div>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading = false }) => {
  const isModel = message.role === Role.MODEL;

  const formattedContent = message.content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/(\d+\.\s.*)/g, '<br/>$1')
    .replace(/^- (.*)/gm, '<br/>• $1');

  return (
    <div className={`flex items-start gap-4 max-w-3xl mx-auto ${isModel ? '' : 'flex-row-reverse'}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isModel ? 'bg-indigo-500' : 'bg-blue-500'}`}>
        {isModel ? <BotIcon /> : <UserIcon />}
      </div>
      <div className={`px-5 py-3 rounded-2xl shadow-sm ${isModel ? 'bg-white dark:bg-gray-800 rounded-tl-none' : 'bg-blue-100 dark:bg-blue-900/50 text-gray-800 dark:text-gray-200 rounded-tr-none'}`}>
        {isLoading && !message.content ? (
          <TypingIndicator />
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: formattedContent || '&nbsp;' }} />
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
