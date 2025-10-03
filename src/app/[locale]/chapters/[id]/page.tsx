import { getChapterByName } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Building2, Users, Clock, MapPin, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import MemberCard from '@/components/MemberCard';

interface ChapterPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { locale, id } = await params;
  const chapter = getChapterByName(decodeURIComponent(id));

  if (!chapter) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        href={`/${locale}/chapters`}
        className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>חזור לסניפים</span>
      </Link>

      {/* Chapter Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-start space-x-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Building2 className="h-8 w-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{chapter.chapter_name}</h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center space-x-1">
                <Users className="h-5 w-5" />
                <span>{chapter.member_count} חברים</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter Details */}
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {chapter.meeting_date && (
            <div className="flex items-center space-x-2 text-gray-600">
              <Clock className="h-5 w-5" />
              <span className="font-medium">זמן פגישה:</span>
              <span>{chapter.meeting_date}</span>
            </div>
          )}

          {chapter.location && (
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="h-5 w-5" />
              <span className="font-medium">מיקום:</span>
              <span>{chapter.location}</span>
            </div>
          )}

          {chapter.address && (
            <div className="md:col-span-2 text-gray-600">
              <span className="font-medium">כתובת:</span>
              <span className="mr-2">{chapter.address}</span>
            </div>
          )}
        </div>
      </div>

      {/* Members */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">חברי הסניף</h2>
          <div className="flex items-center space-x-2 text-gray-600">
            <Users className="h-5 w-5" />
            <span>{chapter.members.length} חברים</span>
          </div>
        </div>

        {chapter.members.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">אין חברים בסניף זה</h3>
            <p className="text-gray-600">הסניף עדיין לא הוסיף חברים</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapter.members.map((member) => (
              <MemberCard key={member.encryptedMemberId} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

