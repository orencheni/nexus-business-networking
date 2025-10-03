'use client';

import { Building2, Users, TrendingUp } from 'lucide-react';

interface ChapterRanking {
  chapter_name: string;
  member_count?: number;
  descriptionCoverage?: number;
}

interface ChapterRankingsProps {
  largest: ChapterRanking[];
  smallest: ChapterRanking[];
  mostConnected: ChapterRanking[];
}

export default function ChapterRankings({ largest, smallest, mostConnected }: ChapterRankingsProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Largest Chapters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Building2 className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">הסניפים הגדולים ביותר</h3>
        </div>
        <div className="space-y-3">
          {largest.map((chapter, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{chapter.chapter_name}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-600">{chapter.member_count}</p>
                <p className="text-xs text-gray-500">חברים</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smallest Chapters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">הסניפים הקטנים ביותר</h3>
        </div>
        <div className="space-y-3">
          {smallest.map((chapter, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{chapter.chapter_name}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">{chapter.member_count}</p>
                <p className="text-xs text-gray-500">חברים</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Most Connected Chapters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">הסניפים המחוברים ביותר</h3>
        </div>
        <div className="space-y-3">
          {mostConnected.map((chapter, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{chapter.chapter_name}</p>
                <p className="text-sm text-gray-500">{chapter.descriptionCoverage}% כיסוי תיאור</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-600">{chapter.descriptionCoverage}%</p>
                <p className="text-xs text-gray-500">מחוברים</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}