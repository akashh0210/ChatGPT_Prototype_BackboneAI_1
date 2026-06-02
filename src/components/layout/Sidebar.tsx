import React from 'react';
import { Plus, MessageSquare } from 'lucide-react';

interface SidebarProps {
  onNewChat?: () => void;
}

export default function Sidebar({ onNewChat }: SidebarProps) {
  const decorativeChats = [
    'Remote work research',
    'Pricing analysis',
    'Resume feedback'
  ];

  return (
    <div className="w-[260px] bg-bg-secondary text-text-primary h-full flex flex-col justify-between flex-shrink-0 select-none">
      <div className="p-3 flex-1 flex flex-col min-h-0">
        {/* New Chat Button */}
        <button 
          onClick={onNewChat}
          className="flex items-center justify-between w-full border border-border-card hover:bg-bg-tertiary text-text-primary px-3 py-2.5 rounded-lg text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-backbone-green/50"
        >
          <span className="font-medium">New chat</span>
          <Plus size={16} />
        </button>

        {/* Recent Section */}
        <div className="mt-6 flex-1 overflow-y-auto">
          <h3 className="px-2 text-xs font-semibold text-text-muted tracking-wider uppercase mb-2">
            Recent
          </h3>
          <nav className="space-y-0.5">
            {decorativeChats.map((title, idx) => (
              <button
                key={idx}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-bg-tertiary/60 hover:text-text-primary transition-colors text-left truncate group focus:outline-none focus:ring-2 focus:ring-backbone-green/50"
              >
                <MessageSquare size={16} className="text-text-muted group-hover:text-text-secondary flex-shrink-0" />
                <span className="truncate">{title}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* User Section at Bottom */}
      <div className="p-3 border-t border-border-subtle flex items-center gap-3 bg-bg-secondary hover:bg-bg-tertiary/40 transition-colors cursor-pointer select-none">
        <div className="w-8 h-8 rounded-full bg-backbone-green flex items-center justify-center text-white font-semibold text-sm">
          U
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">User</p>
        </div>
      </div>
    </div>
  );
}
