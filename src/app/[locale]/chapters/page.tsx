import { getAllChapters } from '@/lib/data';
import { Building2, Users, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function ChaptersPage() {
  const locale = useLocale(); 
  const chapters = getAllChapters();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">סניפי BNI</h1>
        <p className="text-gray-600">צפה בכל הסניפים והחברים שלהם</p>
      </div>

      {/* Chapters Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chapters.map((chapter) => (
          <div key={chapter.chapter_id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6">
            <div className="space-y-4">
              {/* Chapter Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{chapter.chapter_name}</h3>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Users className="h-4 w-4" />
                      <span>{chapter.member_count} חברים</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Meeting Info */}
              {chapter.meeting_date && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{chapter.meeting_date}</span>
                </div>
              )}

              {/* Location */}
              {chapter.location && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{chapter.location}</span>
                </div>
              )}

              {/* Address */}
              {chapter.address && (
                <div className="text-sm text-gray-500">
                  {chapter.address}
                </div>
              )}

              {/* View Members Button */}
              <Link
                href={`/${locale}/chapters/${encodeURIComponent(chapter.chapter_name)}`}
                className="block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                צפה בחברים
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-blue-50 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          סיכום הסניפים
        </h3>
        <p className="text-blue-700">
          {chapters.length} סניפים עם {chapters.reduce((sum, ch) => sum + ch.member_count, 0)} חברים בסך הכל
        </p>
      </div>
    </div>
  );
}

