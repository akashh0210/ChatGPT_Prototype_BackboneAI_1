import React from 'react';

interface ChatAreaProps {
  children?: React.ReactNode;
}

export default function ChatArea({ children }: ChatAreaProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-bg-primary text-text-primary custom-scrollbar">
      <div className="max-w-3xl mx-auto w-full px-4 md:px-6 py-6 h-full flex flex-col justify-between">
        {children}
      </div>
    </main>
  );
}
