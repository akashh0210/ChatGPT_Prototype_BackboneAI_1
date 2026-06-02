import React from 'react';

export default function LoadingDots() {
  return (
    <div className="flex items-center space-x-1.5 py-3 px-1 select-none">
      <span className="text-xs text-text-secondary mr-2">Backbone pipeline initializing</span>
      <div className="w-2 h-2 bg-backbone-green rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-backbone-green rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-backbone-green rounded-full animate-bounce"></div>
    </div>
  );
}
