
import React from 'react';

const BrainIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 9.5 7v0A2.5 2.5 0 0 1 7 4.5v0A2.5 2.5 0 0 1 9.5 2z" />
        <path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v0A2.5 2.5 0 0 1 14.5 7v0A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 14.5 2z" />
        <path d="M12 14.5a2.5 2.5 0 0 1 2.5 2.5v0a2.5 2.5 0 0 1-5 0v0a2.5 2.5 0 0 1 2.5-2.5z" />
        <path d="M4.5 12A2.5 2.5 0 0 1 7 14.5v0a2.5 2.5 0 0 1-5 0v0a2.5 2.5 0 0 1 2.5-2.5z" />
        <path d="M19.5 12a2.5 2.5 0 0 1 2.5 2.5v0a2.5 2.5 0 0 1-5 0v0a2.5 2.5 0 0 1 2.5-2.5z" />
        <path d="M12 4.5v5" />
        <path d="M7 4.5v5" />
        <path d="M17 4.5v5" />
        <path d="M7 14.5v2.25a.25.25 0 0 0 .25.25h9.5a.25.25 0 0 0 .25-.25V14.5" />
        <path d="M7 9.5h10" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center shrink-0">
        <BrainIcon className="h-8 w-8 text-indigo-500 mr-3" />
        <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">SkillPathGPT</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Your AI-Powered Learning Assistant</p>
        </div>
    </header>
  );
};

export default Header;
