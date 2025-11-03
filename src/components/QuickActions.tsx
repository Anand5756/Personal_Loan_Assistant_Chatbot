interface QuickActionsProps {
  actions: string[];
  onActionClick: (action: string) => void;
  disabled?: boolean;
}

export function QuickActions({ actions, onActionClick, disabled }: QuickActionsProps) {
  if (actions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => onActionClick(action)}
          disabled={disabled}
          className="px-4 py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {action}
        </button>
      ))}
    </div>
  );
}
