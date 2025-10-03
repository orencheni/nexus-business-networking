'use client';

import { ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  onClose?: () => void;
}

interface ToastData extends ToastProps {
  id: string;
  createdAt: number;
}

const toastIcons: Record<ToastType, ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-green-500" />,
  error: <XCircle className="h-5 w-5 text-red-500" />,
  warning: <AlertCircle className="h-5 w-5 text-yellow-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />
};

const toastStyles: Record<ToastType, string> = {
  success: 'bg-green-50 border-green-200',
  error: 'bg-red-50 border-red-200',
  warning: 'bg-yellow-50 border-yellow-200',
  info: 'bg-blue-50 border-blue-200'
};

// Global toast manager
class ToastManager {
  private static instance: ToastManager;
  private listeners: Set<(toasts: ToastData[]) => void> = new Set();
  private toasts: ToastData[] = [];
  private idCounter = 0;

  static getInstance(): ToastManager {
    if (!ToastManager.instance) {
      ToastManager.instance = new ToastManager();
    }
    return ToastManager.instance;
  }

  subscribe(listener: (toasts: ToastData[]) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  show(toast: Omit<ToastData, 'id' | 'createdAt'>): string {
    const id = `toast-${++this.idCounter}`;
    const toastData: ToastData = {
      ...toast,
      id,
      createdAt: Date.now()
    };

    this.toasts.push(toastData);
    this.notify();

    // Auto remove after duration
    if (toast.duration !== 0) {
      setTimeout(() => {
        this.remove(id);
      }, toast.duration || 5000);
    }

    return id;
  }

  remove(id: string): void {
    this.toasts = this.toasts.filter(toast => toast.id !== id);
    this.notify();
  }

  clear(): void {
    this.toasts = [];
    this.notify();
  }

  private notify(): void {
    this.listeners.forEach(listener => listener([...this.toasts]));
  }
}

const toastManager = ToastManager.getInstance();

export function toast(props: Omit<ToastProps, 'onClose'>): string {
  return toastManager.show(props);
}

export function dismissToast(id: string): void {
  toastManager.remove(id);
}

export function clearToasts(): void {
  toastManager.clear();
}

// Toast Component
function ToastItem({ toast: toastData }: { toast: ToastData }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, (toastData.duration || 5000) - 300);

    return () => clearTimeout(timer);
  }, [toastData.duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      toastManager.remove(toastData.id);
    }, 300);
  };

  return (
    <div
      className={cn(
        'flex items-start space-x-3 p-4 rounded-lg border shadow-lg transition-all duration-300',
        toastStyles[toastData.type],
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      )}
      role="alert"
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        {toastIcons[toastData.type]}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-gray-900">
          {toastData.title}
        </h4>
        {toastData.message && (
          <p className="text-sm text-gray-700 mt-1">
            {toastData.message}
          </p>
        )}
        {toastData.action && (
          <button
            onClick={toastData.action.onClick}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 mt-2 transition-colors duration-200"
          >
            {toastData.action.label}
          </button>
        )}
      </div>

      {/* Close button */}
      <button
        onClick={handleClose}
        className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 rounded-lg hover:bg-black/5"
        aria-label="Close toast"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

// Toast Container Component
export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    const unsubscribe = toastManager.subscribe(setToasts);
    return unsubscribe;
  }, []);

  if (toasts.length === 0) return null;

  return createPortal(
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>,
    document.body
  );
}

// Hook for using toasts in components
export function useToast() {
  return {
    success: (title: string, message?: string, options?: Partial<Omit<ToastProps, 'type' | 'title' | 'message'>>) =>
      toast({ ...options, type: 'success', title, message }),
    error: (title: string, message?: string, options?: Partial<Omit<ToastProps, 'type' | 'title' | 'message'>>) =>
      toast({ ...options, type: 'error', title, message }),
    warning: (title: string, message?: string, options?: Partial<Omit<ToastProps, 'type' | 'title' | 'message'>>) =>
      toast({ ...options, type: 'warning', title, message }),
    info: (title: string, message?: string, options?: Partial<Omit<ToastProps, 'type' | 'title' | 'message'>>) =>
      toast({ ...options, type: 'info', title, message }),
    dismiss: (id: string) => toastManager.remove(id),
    clear: () => toastManager.clear()
  };
}
