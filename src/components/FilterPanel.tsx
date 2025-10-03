'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface FilterPanelProps {
  professions: string[];
  chapters: string[];
  cities: string[];
  areas: string[];
  selectedProfession: string;
  selectedChapter: string;
  selectedCity: string;
  selectedArea: string;
  onProfessionChange: (profession: string) => void;
  onChapterChange: (chapter: string) => void;
  onCityChange: (city: string) => void;
  onAreaChange: (area: string) => void;
  onClearFilters: () => void;
}

export default function FilterPanel({
  professions,
  chapters,
  cities,
  areas,
  selectedProfession,
  selectedChapter,
  selectedCity,
  selectedArea,
  onProfessionChange,
  onChapterChange,
  onCityChange,
  onAreaChange,
  onClearFilters,
}: FilterPanelProps) {
  const t = useTranslations('Members');
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-blue-800">פילטרים</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          {isExpanded ? 'סגור' : 'פתח'} פילטרים
        </button>
      </div>
      
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label htmlFor="profession-filter" className="block text-gray-700 text-sm font-bold mb-2">
              {t('profession')}
            </label>
            <select
              id="profession-filter"
              value={selectedProfession}
              onChange={(e) => onProfessionChange(e.target.value)}
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filterByProfession')}</option>
              {professions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="chapter-filter" className="block text-gray-700 text-sm font-bold mb-2">
              {t('chapter')}
            </label>
            <select
              id="chapter-filter"
              value={selectedChapter}
              onChange={(e) => onChapterChange(e.target.value)}
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filterByChapter')}</option>
              {chapters.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="city-filter" className="block text-gray-700 text-sm font-bold mb-2">
              {t('city')}
            </label>
            <select
              id="city-filter"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filterByCity')}</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="area-filter" className="block text-gray-700 text-sm font-bold mb-2">
              {t('area')}
            </label>
            <select
              id="area-filter"
              value={selectedArea}
              onChange={(e) => onAreaChange(e.target.value)}
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filterByArea')}</option>
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
      
      <button
        onClick={onClearFilters}
        className="w-full bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors duration-200"
      >
        {t('clearFilters')}
      </button>
    </div>
  );
}