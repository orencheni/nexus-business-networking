import { useTranslations, useLocale } from 'next-intl';
import { getAllChapters, getAllMembers } from '@/lib/data';
import { getAnalyticsData } from '@/lib/analytics';
import StatsCard from '@/components/analytics/StatsCard';
import ChapterSizeChart from '@/components/analytics/ChapterSizeChart';
import ProfessionChart from '@/components/analytics/ProfessionChart';
import LocationChart from '@/components/analytics/LocationChart';
import ChapterRankings from '@/components/analytics/ChapterRankings';
import {
  UsersIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  PhoneIcon,
  DocumentTextIcon,
  PhotoIcon,
  MapPinIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline';

export default function AnalyticsPage() {
  const t = useTranslations('Analytics');
  const locale = useLocale();
  const isRtl = locale === 'he';

  const chapters = getAllChapters();
  const members = getAllMembers();
  const analytics = getAnalyticsData(chapters, members);

  return (
    <div className={`container mx-auto p-4 ${isRtl ? 'text-right' : 'text-left'}`}>
      <h1 className="text-4xl font-bold text-blue-800 mb-8">{t('title')}</h1>

      {/* Overview Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">{t('overview')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title={t('totalMembers')}
            value={analytics.totalMembers}
            icon={<UsersIcon className="h-8 w-8" />}
          />
          <StatsCard
            title={t('totalChapters')}
            value={analytics.totalChapters}
            icon={<BuildingOffice2Icon className="h-8 w-8" />}
          />
          <StatsCard
            title={t('avgChapterSize')}
            value={analytics.avgChapterSize}
            icon={<ChartBarIcon className="h-8 w-8" />}
          />
        </div>
      </section>

      {/* Data Completeness Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">{t('dataCompleteness')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title={t('membersWithPhone')}
            value={`${analytics.membersWithPhone} (${((analytics.membersWithPhone / analytics.totalMembers) * 100).toFixed(1)}%)`}
            icon={<PhoneIcon className="h-8 w-8" />}
          />
          <StatsCard
            title={t('membersWithDescription')}
            value={`${analytics.membersWithDescription} (${((analytics.membersWithDescription / analytics.totalMembers) * 100).toFixed(1)}%)`}
            icon={<DocumentTextIcon className="h-8 w-8" />}
          />
          <StatsCard
            title={t('membersWithLogo')}
            value={`${analytics.membersWithLogo} (${((analytics.membersWithLogo / analytics.totalMembers) * 100).toFixed(1)}%)`}
            icon={<PhotoIcon className="h-8 w-8" />}
          />
        </div>
      </section>

      {/* Location Data Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">מיקום ומיקום גיאוגרפי</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatsCard
            title="חברים עם עיר"
            value={`${analytics.membersWithCity} (${((analytics.membersWithCity / analytics.totalMembers) * 100).toFixed(1)}%)`}
            icon={<MapPinIcon className="h-8 w-8" />}
          />
          <StatsCard
            title="חברים עם אזור"
            value={`${analytics.membersWithArea} (${((analytics.membersWithArea / analytics.totalMembers) * 100).toFixed(1)}%)`}
            icon={<GlobeAltIcon className="h-8 w-8" />}
          />
        </div>
      </section>

      {/* Chapter Size Distribution */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">{t('chapterSizeDistribution')}</h2>
        <ChapterSizeChart data={analytics.chapterSizeDistribution} />
      </section>

      {/* Profession Analysis */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">{t('professionAnalysis')}</h2>
        <ProfessionChart data={analytics.topProfessions} />
      </section>

      {/* Location Analysis */}
      {analytics.topCities.length > 0 && (
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">ניתוח ערים</h2>
          <LocationChart data={analytics.topCities} title="10 הערים המובילות" type="city" />
        </section>
      )}

      {analytics.topAreas.length > 0 && (
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">ניתוח אזורים</h2>
          <LocationChart data={analytics.topAreas} title="10 האזורים המובילים" type="area" />
        </section>
      )}

      {/* Chapter Rankings */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">{t('chapterRankings')}</h2>
        <ChapterRankings
          largest={analytics.largestChapters}
          smallest={analytics.smallestChapters}
          mostConnected={analytics.mostConnectedChapters}
        />
      </section>
    </div>
  );
}