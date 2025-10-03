import Image from 'next/image';
import { MapPin, Star, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import ConnectButton from './ConnectButton';

interface Profile {
  id: string;
  name: string;
  businessName: string;
  avatar?: string;
  coverImage?: string;
  headline: string;
  location: string;
  verified: boolean;
  trustScore: number;
  memberSince: string;
  stats: {
    connections: number;
    referrals: number;
    rating: number;
  };
}

interface ProfileCardProps {
  profile: Profile;
  variant?: 'default' | 'compact' | 'featured';
  showActions?: boolean;
  showStats?: boolean;
  onConnect?: () => void;
  onMessage?: () => void;
  onViewProfile?: () => void;
  className?: string;
}

export default function ProfileCard({
  profile,
  variant = 'default',
  showActions = true,
  showStats = true,
  onConnect,
  onMessage,
  onViewProfile,
  className
}: ProfileCardProps) {
  const isCompact = variant === 'compact';
  const isFeatured = variant === 'featured';

  return (
    <div className={cn(
      "nexus-card-interactive",
      isFeatured && "ring-2 ring-blue-500",
      className
    )}>
      {/* Cover Image */}
      {profile.coverImage && !isCompact && (
        <div className="h-24 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-xl overflow-hidden">
          <Image
            src={profile.coverImage}
            alt={`${profile.businessName} cover`}
            width={400}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className={cn("p-6", isCompact && "p-4")}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
            <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover rounded-full"
                />
              ) : (
                <span className="text-lg font-semibold text-gray-600">
                  {profile.name.charAt(0)}
                </span>
              )}
            </div>
              {profile.verified && (
                <CheckCircle className="absolute -bottom-1 -right-1 h-5 w-5 text-blue-500 bg-white rounded-full" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className={cn(
                  "font-semibold text-gray-900 truncate",
                  isCompact ? "text-base" : "text-lg"
                )}>
                  {profile.name}
                </h3>
                {profile.verified && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Verified
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-600 truncate">{profile.businessName}</p>

              {!isCompact && (
                <div className="flex items-center space-x-1 mt-1">
                  <MapPin className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-500 truncate">{profile.location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Trust Score */}
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-900">{profile.trustScore}</span>
          </div>
        </div>

        {/* Headline */}
        {!isCompact && (
          <p className="text-gray-700 mb-4 line-clamp-2">{profile.headline}</p>
        )}

        {/* Stats */}
        {showStats && (
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Users className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-lg font-semibold text-gray-900">{profile.stats.connections}</div>
              <div className="text-xs text-gray-600">Connections</div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <TrendingUp className="h-4 w-4 text-green-500" />
              </div>
              <div className="text-lg font-semibold text-gray-900">{profile.stats.referrals}</div>
              <div className="text-xs text-gray-600">Referrals</div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Star className="h-4 w-4 text-yellow-500" />
              </div>
              <div className="text-lg font-semibold text-gray-900">{profile.stats.rating}</div>
              <div className="text-xs text-gray-600">Rating</div>
            </div>
          </div>
        )}

        {/* Member Since */}
        {!isCompact && (
          <div className="text-xs text-gray-500 mb-4">
            Member since {new Date(profile.memberSince).getFullYear()}
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="space-y-3">
            <ConnectButton
              connectionStatus="none"
              userId={profile.id}
              onConnect={onConnect ? () => onConnect() : undefined}
              onMessage={onMessage ? () => onMessage() : undefined}
            />

            {onViewProfile && (
              <button
                onClick={onViewProfile}
                className="w-full px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                View Full Profile
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
