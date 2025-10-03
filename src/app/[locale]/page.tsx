'use client';

import { getStats, getAllMembers } from '@/lib/data';
import { Users, Building2, TrendingUp, Star, Zap, Target, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useLocale } from 'next-intl';
import AppShell from '@/components/ui/AppShell';
import MainNavigation from '@/components/ui/MainNavigation';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';
import Feed from '@/components/ui/Feed';
import ProfileCard from '@/components/ui/ProfileCard';
import ActionButton from '@/components/ui/ActionButton';
import SearchInput from '@/components/ui/SearchInput';
import { useToast } from '@/components/ui/Toast';

// Mock data for the feed - in a real app this would come from an API
const mockFeedItems = [
  {
    id: '1',
    type: 'opportunity' as const,
    content: (
      <div className="space-y-3">
        <h3 className="font-semibold text-lg text-gray-900">Digital Marketing Partnership Opportunity</h3>
        <p className="text-gray-700">Growing e-commerce business seeking strategic marketing partnership. Looking for complementary services to expand market reach and customer acquisition.</p>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span className="flex items-center space-x-1">
            <Target className="h-4 w-4" />
            <span>High Priority</span>
          </span>
          <span className="flex items-center space-x-1">
            <TrendingUp className="h-4 w-4" />
            <span>$50K potential value</span>
          </span>
        </div>
      </div>
    ),
    author: {
      id: 'user1',
      name: 'Sarah Cohen',
      avatar: undefined
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    interactions: {
      interested: 5,
      shared: 2,
      saved: 8
    },
    metadata: {
      category: 'Marketing',
      location: 'Tel Aviv',
      urgency: 'high',
      budget: 50000
    }
  },
  {
    id: '2',
    type: 'connection' as const,
    content: (
      <div className="space-y-3">
        <h3 className="font-semibold text-lg text-gray-900">New Member Introduction</h3>
        <p className="text-gray-700">Welcome David Levy to our Tel Aviv chapter! David is a cybersecurity consultant with 8+ years of experience. He&apos;s looking to connect with tech startups and established businesses in need of security solutions.</p>
      </div>
    ),
    author: {
      id: 'user2',
      name: 'Chapter Leadership',
      avatar: undefined
    },
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    interactions: {
      interested: 12,
      shared: 3
    }
  }
];

export default function HomePage() {
  const stats = getStats();
  const featuredMembers = getAllMembers()
    .filter(member => member.business_description && member.company_logo_url)
    .slice(0, 3)
    .map(member => ({
      id: member.encryptedMemberId,
      name: member.name || 'Unknown',
      businessName: member.company || 'Unknown Company',
      avatar: member.profile_photo_url,
      coverImage: undefined,
      headline: member.business_description?.substring(0, 100) + '...' || 'Business professional',
      location: member.city || 'Israel',
      verified: true,
      trustScore: Math.floor(Math.random() * 20) + 80, // Mock trust score
      memberSince: '2023-01-01',
      stats: {
        connections: Math.floor(Math.random() * 50) + 20,
        referrals: Math.floor(Math.random() * 10) + 1,
        rating: Math.floor(Math.random() * 10) + 40
      }
    }));

  const locale = useLocale();
  const { success, info } = useToast();

  // Mock interaction handlers
  const handleConnect = (userId: string) => {
    success('Connection Request Sent', `Your connection request has been sent to ${userId}`);
  };

  const handleMessage = (userId: string) => {
    info('Opening Chat', `Starting conversation with ${userId}`);
  };

  const handleLearnMore = () => {
    info('Learn More', 'Redirecting to detailed information about Nexus...');
  };

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      info('Search', `Searching for: ${query}`);
      // In a real app, this would navigate to search results
      window.location.href = `/${locale}/members?q=${encodeURIComponent(query)}`;
    }
  };

  return (
    <AppShell navigation={<MainNavigation />}>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-6 py-8">
          <div className="space-y-4">
            <h1 className="nexus-text-display text-gray-900">
              Welcome to Nexus
            </h1>
            <p className="nexus-text-h3 text-gray-600 max-w-3xl mx-auto">
              The next-generation business networking platform. Discover opportunities, build meaningful relationships, and create measurable value together.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <SearchInput
              value={searchQuery}
              placeholder="Search for professionals, companies, or services..."
              onChange={handleSearchChange}
              onSearch={handleSearch}
              suggestions={[
                { id: '1', label: 'Marketing Consultant', category: 'Services' },
                { id: '2', label: 'Tel Aviv', category: 'Location' },
                { id: '3', label: 'Real Estate', category: 'Industry' },
                { id: '4', label: 'Lawyer', category: 'Profession' }
              ]}
              recentSearches={['web designer', 'accountant', 'marketing']}
              filters={[
                { id: 'verified', label: 'Verified Only', active: false, count: 245 },
                { id: 'available', label: 'Available Now', active: false, count: 89 },
                { id: 'local', label: 'Local', active: true, count: 156 }
              ]}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ActionButton
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-5 w-5" />}
              iconPosition="right"
              onClick={() => window.location.href = `/${locale}/members`}
            >
              Start Networking
            </ActionButton>
            <ActionButton
              variant="secondary"
              size="lg"
              onClick={handleLearnMore}
            >
              Learn More
            </ActionButton>
          </div>
        </div>

        {/* Stats Dashboard */}
        <Container>
          <div className="nexus-card-elevated p-8">
            <h2 className="nexus-text-h2 text-gray-900 mb-6 text-center">Network Overview</h2>
            <Grid columns={{ sm: 2, lg: 4 }} gap="md">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="nexus-text-h1 text-gray-900">{stats.totalMembers.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Members</div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-3">
                  <Building2 className="h-6 w-6 text-green-600" />
                </div>
                <div className="nexus-text-h1 text-gray-900">{stats.totalChapters}</div>
                <div className="text-sm text-gray-600">Active Chapters</div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div className="nexus-text-h1 text-gray-900">{stats.membersWithPhone}</div>
                <div className="text-sm text-gray-600">Connected Members</div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-3">
                  <Star className="h-6 w-6 text-orange-600" />
                </div>
                <div className="nexus-text-h1 text-gray-900">4.8</div>
                <div className="text-sm text-gray-600">Avg. Rating</div>
              </div>
            </Grid>
          </div>
        </Container>

        {/* Quick Actions */}
        <Container>
          <h2 className="nexus-text-h2 text-gray-900 mb-6 text-center">What would you like to do?</h2>
          <Grid columns={{ sm: 1, md: 2, lg: 3 }} gap="lg">
            <Link href={`/${locale}/members`} className="nexus-card-interactive group">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-4 group-hover:bg-blue-200 transition-colors duration-200">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Find Connections</h3>
                <p className="text-gray-600 mb-4">Discover business professionals and build your network</p>
                <span className="text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-200">
                  Explore Network →
                </span>
              </div>
            </Link>

            <Link href={`/${locale}/chapters`} className="nexus-card-interactive group">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-xl mb-4 group-hover:bg-green-200 transition-colors duration-200">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">View Opportunities</h3>
                <p className="text-gray-600 mb-4">Browse business opportunities and partnerships</p>
                <span className="text-green-600 font-medium group-hover:text-green-700 transition-colors duration-200">
                  Find Opportunities →
                </span>
              </div>
            </Link>

            <Link href={`/${locale}/analytics`} className="nexus-card-interactive group">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-xl mb-4 group-hover:bg-purple-200 transition-colors duration-200">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Track Performance</h3>
                <p className="text-gray-600 mb-4">Monitor your networking success and ROI</p>
                <span className="text-purple-600 font-medium group-hover:text-purple-700 transition-colors duration-200">
                  View Analytics →
                </span>
              </div>
            </Link>
          </Grid>
        </Container>

        {/* Discovery Feed */}
        <Container>
          <div className="flex items-center justify-between mb-6">
            <h2 className="nexus-text-h2 text-gray-900">Latest Activity</h2>
            <Link href={`/${locale}/feed`} className="text-blue-600 hover:text-blue-700 font-medium">
              View all →
            </Link>
          </div>
          <Feed items={mockFeedItems} />
        </Container>

        {/* Featured Members */}
        {featuredMembers.length > 0 && (
          <Container>
            <div className="flex items-center justify-between mb-6">
              <h2 className="nexus-text-h2 text-gray-900">Featured Members</h2>
              <Link href={`/${locale}/members`} className="text-blue-600 hover:text-blue-700 font-medium">
                View all →
              </Link>
            </div>
            <Grid columns={{ sm: 1, md: 2, lg: 3 }} gap="lg">
              {featuredMembers.map((member) => (
                <ProfileCard
                  key={member.id}
                  profile={member}
                  variant="compact"
                  onConnect={() => handleConnect(member.name)}
                  onMessage={() => handleMessage(member.name)}
                />
              ))}
            </Grid>
          </Container>
        )}
      </div>
    </AppShell>
  );
}