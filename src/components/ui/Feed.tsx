'use client';

import { ReactNode, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronDown, Loader2 } from 'lucide-react';

interface FeedItem {
  id: string;
  type: 'opportunity' | 'connection' | 'update' | 'event';
  content: ReactNode;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  timestamp: Date;
  interactions?: {
    interested?: number;
    shared?: number;
    saved?: number;
  };
  metadata?: Record<string, unknown>;
}

interface FeedProps {
  items: FeedItem[];
  loading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  emptyState?: ReactNode;
  className?: string;
}

export default function Feed({
  items,
  loading = false,
  hasMore = false,
  onLoadMore,
  emptyState,
  className
}: FeedProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  if (items.length === 0 && !loading) {
    return emptyState || (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No items to show</h3>
        <p className="text-gray-600">Check back later for new opportunities and updates.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {items.map((item) => (
        <FeedItemCard
          key={item.id}
          item={item}
          expanded={expandedItems.has(item.id)}
          onToggleExpanded={() => toggleExpanded(item.id)}
        />
      ))}

      {/* Loading indicator */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
          <span className="ml-2 text-gray-600">Loading more...</span>
        </div>
      )}

      {/* Load more button */}
      {hasMore && !loading && onLoadMore && (
        <div className="text-center py-6">
          <button
            onClick={onLoadMore}
            className="nexus-button-secondary"
          >
            <ChevronDown className="h-4 w-4 mr-2" />
            Load More
          </button>
        </div>
      )}
    </div>
  );
}

interface FeedItemCardProps {
  item: FeedItem;
  expanded: boolean;
  onToggleExpanded: () => void;
}

function FeedItemCard({ item, expanded, onToggleExpanded }: FeedItemCardProps) {
  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getTypeColor = (type: FeedItem['type']) => {
    switch (type) {
      case 'opportunity': return 'bg-green-100 text-green-800';
      case 'connection': return 'bg-blue-100 text-blue-800';
      case 'update': return 'bg-purple-100 text-purple-800';
      case 'event': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="nexus-card-interactive max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            {item.author.avatar ? (
              <Image
                src={item.author.avatar}
                alt={item.author.name}
                width={40}
                height={40}
                className="h-full w-full object-cover rounded-full"
              />
            ) : (
              <span className="text-sm font-medium text-gray-600">
                {item.author.name.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-medium text-gray-900">{item.author.name}</span>
              <span className={cn(
                "px-2 py-1 text-xs font-medium rounded-full",
                getTypeColor(item.type)
              )}>
                {item.type}
              </span>
            </div>
            <span className="text-sm text-gray-500">{formatTimestamp(item.timestamp)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        {item.content}
      </div>

      {/* Interactions */}
      {item.interactions && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            {item.interactions.interested && (
              <span>{item.interactions.interested} interested</span>
            )}
            {item.interactions.shared && (
              <span>{item.interactions.shared} shared</span>
            )}
            {item.interactions.saved && (
              <span>{item.interactions.saved} saved</span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors duration-200 rounded-lg hover:bg-gray-50">
              👍
            </button>
            <button className="p-2 text-gray-400 hover:text-green-500 transition-colors duration-200 rounded-lg hover:bg-gray-50">
              💬
            </button>
            <button className="p-2 text-gray-400 hover:text-purple-500 transition-colors duration-200 rounded-lg hover:bg-gray-50">
              🔗
            </button>
          </div>
        </div>
      )}

      {/* Metadata */}
      {item.metadata && expanded && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <pre className="text-xs text-gray-600 whitespace-pre-wrap">
            {JSON.stringify(item.metadata, null, 2)}
          </pre>
        </div>
      )}

      {/* Expand toggle */}
      {item.metadata && (
        <button
          onClick={onToggleExpanded}
          className="mt-2 text-sm text-blue-600 hover:text-blue-700 transition-colors duration-200"
        >
          {expanded ? 'Show less' : 'Show more details'}
        </button>
      )}
    </div>
  );
}
