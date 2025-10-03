'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  navigation?: ReactNode;
  header?: ReactNode;
  sidebar?: ReactNode;
  footer?: ReactNode;
  isLoading?: boolean;
  className?: string;
}

export default function AppShell({
  children,
  navigation,
  header,
  sidebar,
  footer,
  isLoading = false,
  className
}: AppShellProps) {
  return (
    <div className={cn("min-h-screen bg-gray-50", className)}>
      {/* Navigation */}
      {navigation && (
        <nav className="sticky top-0 z-50">
          {navigation}
        </nav>
      )}

      {/* Header */}
      {header && (
        <header className="bg-white border-b border-gray-200">
          {header}
        </header>
      )}

      <div className="flex">
        {/* Sidebar */}
        {sidebar && (
          <aside className="w-80 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] sticky top-16">
            {sidebar}
          </aside>
        )}

        {/* Main Content */}
        <main className={cn(
          "flex-1",
          sidebar && "lg:pl-0"
        )}>
          <div className="container mx-auto px-4 py-6 lg:px-8">
            {isLoading ? (
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              children
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      {footer && (
        <footer className="bg-white border-t border-gray-200 mt-auto">
          {footer}
        </footer>
      )}
    </div>
  );
}
