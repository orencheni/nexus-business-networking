export interface Member {
  encryptedMemberId: string;
  name: string;
  company: string;
  profession: string;
  field?: string; // BNI field category (e.g., "שירותים אישיים")
  phone: string;
  phone_office?: string;
  phone_direct?: string;
  email?: string; // This will be derived from sendmessage_userId or similar
  address?: string;
  business_description?: string;
  profile_photo_url?: string;
  company_logo_url?: string;
  chapter: string;
  chapter_id: string;
  sendmessage_userId?: string;
  member_type?: 'leadership' | 'table';
  // New fields for enhanced data
  city?: string;
  area?: string;
  memberLink?: string;
  role?: string;
  // Geocoding
  lat?: number;
  lng?: number;
  geo_precision?: string;
}

export interface Chapter {
  chapter_id: string;
  chapter_name: string;
  member_count: number;
  meeting_day: string;
  meeting_time: string;
  meeting_location: string;
  address: string;
  members: Member[];
  // Enhanced chapter information
  meeting_date?: string;
  location?: string;
  // Chapter-level geocoding (fallback when member lat/lng missing)
  chapterLat?: number;
  chapterLng?: number;
}

export interface AnalyticsData {
  totalMembers: number;
  totalChapters: number;
  avgChapterSize: number;
  membersWithPhone: number;
  membersWithDescription: number;
  membersWithLogo: number;
  membersWithCity: number;
  membersWithArea: number;
  chapterSizeDistribution: { range: string; count: number }[];
  topProfessions: { profession: string; count: number; percentage: number }[];
  topCities: { city: string; count: number; percentage: number }[];
  topAreas: { area: string; count: number; percentage: number }[];
  largestChapters: { chapter_name: string; member_count: number }[];
  smallestChapters: { chapter_name: string; member_count: number }[];
  mostConnectedChapters: { chapter_name: string; descriptionCoverage: number }[];
}

export interface SearchFilters {
  profession?: string;
  chapter?: string;
  hasPhone?: boolean;
  hasDescription?: boolean;
}

export interface SortOption {
  field: keyof Member;
  direction: 'asc' | 'desc';
}