'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { UserPlus, MessageCircle, Check, X, Clock } from 'lucide-react';
import ActionButton from './ActionButton';

type ConnectionStatus = 'none' | 'pending' | 'connected' | 'declined';

interface ConnectButtonProps {
  connectionStatus: ConnectionStatus;
  userId: string;
  variant?: 'button' | 'icon' | 'text';
  size?: 'sm' | 'md' | 'lg';
  showMessage?: boolean;
  onConnect?: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
  onMessage?: () => void;
  className?: string;
}

export default function ConnectButton({
  connectionStatus,
  variant = 'button',
  size = 'md',
  showMessage = true,
  onConnect,
  onAccept,
  onDecline,
  onMessage,
  className
}: ConnectButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleAction = async (action: () => void) => {
    setIsLoading(true);
    try {
      await action();
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusConfig = () => {
    switch (connectionStatus) {
      case 'none':
        return {
          label: 'Connect',
          icon: <UserPlus className="h-4 w-4" />,
          variant: 'primary' as const,
          onClick: () => handleAction(onConnect || (() => {}))
        };
      case 'pending':
        return {
          label: 'Pending',
          icon: <Clock className="h-4 w-4" />,
          variant: 'secondary' as const,
          disabled: true
        };
      case 'connected':
        return {
          label: 'Connected',
          icon: <Check className="h-4 w-4" />,
          variant: 'secondary' as const,
          disabled: false
        };
      case 'declined':
        return {
          label: 'Connect',
          icon: <UserPlus className="h-4 w-4" />,
          variant: 'primary' as const,
          onClick: () => handleAction(onConnect || (() => {}))
        };
      default:
        return {
          label: 'Connect',
          icon: <UserPlus className="h-4 w-4" />,
          variant: 'primary' as const,
          onClick: () => handleAction(onConnect || (() => {}))
        };
    }
  };

  const config = getStatusConfig();

  if (variant === 'icon') {
    return (
      <button
        className={cn(
          "p-2 rounded-lg transition-colors duration-200",
          connectionStatus === 'connected'
            ? "text-green-600 hover:bg-green-50"
            : connectionStatus === 'pending'
            ? "text-gray-400 cursor-not-allowed"
            : "text-blue-600 hover:bg-blue-50",
          className
        )}
        onClick={config.onClick}
        disabled={config.disabled || isLoading}
        title={config.label}
      >
        {isLoading ? (
          <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
        ) : (
          config.icon
        )}
      </button>
    );
  }

  if (variant === 'text') {
    return (
      <button
        className={cn(
          "text-sm font-medium transition-colors duration-200",
          connectionStatus === 'connected'
            ? "text-green-600 hover:text-green-700"
            : connectionStatus === 'pending'
            ? "text-gray-400 cursor-not-allowed"
            : "text-blue-600 hover:text-blue-700",
          className
        )}
        onClick={config.onClick}
        disabled={config.disabled || isLoading}
      >
        {isLoading ? (
          <div className="animate-spin h-3 w-3 border-2 border-current border-t-transparent rounded-full mr-1" />
        ) : (
          config.icon
        )}
        <span className="ml-1">{config.label}</span>
      </button>
    );
  }

  // Default button variant
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <ActionButton
        variant={config.variant}
        size={size}
        loading={isLoading}
        disabled={config.disabled}
        onClick={config.onClick}
        icon={config.icon}
        iconPosition="left"
      >
        {config.label}
      </ActionButton>

      {/* Message button for connected users */}
      {showMessage && connectionStatus === 'connected' && onMessage && (
        <ActionButton
          variant="secondary"
          size={size}
          onClick={() => handleAction(onMessage)}
          icon={<MessageCircle className="h-4 w-4" />}
          iconPosition="left"
        >
          Message
        </ActionButton>
      )}

      {/* Accept/Decline buttons for pending incoming requests */}
      {connectionStatus === 'pending' && onAccept && onDecline && (
        <div className="flex items-center space-x-1">
          <button
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
            onClick={() => handleAction(onAccept)}
            title="Accept connection"
          >
            <Check className="h-4 w-4" />
          </button>
          <button
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
            onClick={() => handleAction(onDecline)}
            title="Decline connection"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
