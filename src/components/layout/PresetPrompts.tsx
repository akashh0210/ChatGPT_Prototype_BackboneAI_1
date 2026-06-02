import { presets } from '../../data/presets';
import type { PresetPrompt } from '../../data/presets';
import { Search, Cpu, Briefcase, TrendingUp, Loader } from 'lucide-react';

interface PresetPromptsProps {
  onPresetClick?: (preset: PresetPrompt) => void;
  activePresetId?: string | null;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function PresetPrompts({ onPresetClick, activePresetId, disabled, isLoading }: PresetPromptsProps) {
  // Map string icon names to Lucide icon components
  const renderIcon = (iconName: string, isActive: boolean = false) => {
    const baseProps = { size: 18, className: isActive ? 'text-backbone-green' : 'text-backbone-green' };
    switch (iconName) {
      case 'Search':
        return <Search {...baseProps} />;
      case 'Cpu':
        return <Cpu {...baseProps} />;
      case 'Briefcase':
        return <Briefcase {...baseProps} />;
      case 'TrendingUp':
        return <TrendingUp {...baseProps} />;
      default:
        return <Search {...baseProps} />;
    }
  };

  return (
    <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-3 my-6 mx-auto">
      {presets.map((preset) => {
        const isActive = activePresetId === preset.id;
        const isThisLoading = isActive && isLoading;
        
        return (
          <button
            key={preset.id}
            onClick={() => onPresetClick && onPresetClick(preset)}
            disabled={disabled}
            aria-label={`${preset.label}: ${preset.caption}`}
            className={`flex items-start gap-3 p-4 border rounded-xl text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-primary focus:ring-backbone-green/70 ${
              isActive
                ? 'bg-bg-tertiary border-backbone-green shadow-md'
                : 'border-border-card bg-bg-secondary/20 hover:bg-bg-secondary/60 hover:border-border-card/80 hover:shadow-sm hover:-translate-y-1'
            } ${disabled && !isActive ? 'opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-none hover:border-border-card' : ''}`}
          >
            <div className={`p-2 ${isThisLoading ? 'bg-backbone-green/5' : 'bg-backbone-green/10'} rounded-lg flex-shrink-0 mt-0.5 transition-colors duration-200`}>
              {isThisLoading ? (
                <Loader size={18} className="text-backbone-green animate-spin" />
              ) : (
                renderIcon(preset.icon, isActive)
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-text-primary truncate">{preset.label}</h4>
              <p className="text-xs text-text-secondary mt-1">{preset.caption}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

