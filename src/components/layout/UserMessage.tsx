import React from 'react';

interface UserMessageProps {
  text: string;
}

export default function UserMessage({ text }: UserMessageProps) {
  return (
    <div className="w-full flex justify-end my-4 animate-fade-in">
      <div className="bg-bg-tertiary text-text-primary px-4 py-3 rounded-2xl max-w-[70%] border border-border-subtle shadow-sm text-sm md:text-base leading-relaxed">
        {text}
      </div>
    </div>
  );
}
