'use client';

import { useState, useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { getAllMembers } from '@/lib/data';
import MemberCard from '@/components/MemberCard';
import FilterPanel from '@/components/FilterPanel';
import SearchComponent from '@/components/SearchComponent';
import { Member } from '@/lib/types';

export default function MembersPage() {
  const t = useTranslations('Members');
  const locale = useLocale();
  const isRtl = locale === 'he';

  const [enhancedSearchResults, setEnhancedSearchResults] = useState<Member[]>([]);
  const [selectedProfession, setSelectedProfession] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  // Get all data
  const allMembers = useMemo(() => getAllMembers(), []);

  // Get unique values for filters
  const professions = useMemo(() => {
    const unique = [...new Set(allMembers.map(m => m.profession).filter(Boolean))];
    return unique.sort();
  }, [allMembers]);

  const chapterNames = useMemo(() => {
    const unique = [...new Set(allMembers.map(m => m.chapter).filter(Boolean))];
    return unique.sort();
  }, [allMembers]);

  const cities = useMemo(() => {
    const unique = [...new Set(allMembers.map(m => m.city).filter(Boolean))] as string[];
    return unique.sort();
  }, [allMembers]);

  const areas = useMemo(() => {
    const unique = [...new Set(allMembers.map(m => m.area).filter(Boolean))] as string[];
    return unique.sort();
  }, [allMembers]);

  // Filter and search members
  const filteredMembers = useMemo(() => {
    // Start with enhanced search results if available, otherwise all members
    let filtered = enhancedSearchResults.length > 0 ? enhancedSearchResults : allMembers;

    // Apply filters
    if (selectedProfession) {
      filtered = filtered.filter(m => m.profession === selectedProfession);
    }
    if (selectedChapter) {
      filtered = filtered.filter(m => m.chapter === selectedChapter);
    }
    if (selectedCity) {
      filtered = filtered.filter(m => m.city === selectedCity);
    }
    if (selectedArea) {
      filtered = filtered.filter(m => m.area === selectedArea);
    }

    return filtered;
  }, [allMembers, enhancedSearchResults, selectedProfession, selectedChapter, selectedCity, selectedArea]);

  const clearFilters = () => {
    setEnhancedSearchResults([]);
    setSelectedProfession('');
    setSelectedChapter('');
    setSelectedCity('');
    setSelectedArea('');
  };

  return (
    <div className={`container mx-auto p-4 ${isRtl ? 'text-right' : 'text-left'}`}>
      <h1 className="text-4xl font-bold text-blue-800 mb-8">{t('title')}</h1>

      {/* Enhanced Search Bar */}
      <div className="mb-6">
        <SearchComponent
          onResultsChange={setEnhancedSearchResults}
          placeholder={t('searchPlaceholder') || "חפש חברים..."}
          className="max-w-md"
        />
      </div>

      {/* Filter Panel */}
      <FilterPanel
        professions={professions}
        chapters={chapterNames}
        cities={cities}
        areas={areas}
        selectedProfession={selectedProfession}
        selectedChapter={selectedChapter}
        selectedCity={selectedCity}
        selectedArea={selectedArea}
        onProfessionChange={setSelectedProfession}
        onChapterChange={setSelectedChapter}
        onCityChange={setSelectedCity}
        onAreaChange={setSelectedArea}
        onClearFilters={clearFilters}
      />

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          {filteredMembers.length === allMembers.length
            ? `מציג ${allMembers.length} חברים`
            : `מציג ${filteredMembers.length} מתוך ${allMembers.length} חברים`}
        </p>
      </div>

      {/* Members Grid */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMembers.map((member, index) => {
            const isSearchResult = enhancedSearchResults.some(result =>
              result.encryptedMemberId === member.encryptedMemberId
            );

            return (
              <MemberCard
                key={`${
                  [
                    member.encryptedMemberId,
                    member.sendmessage_userId,
                    member.chapter_id,
                    member.name,
                    member.phone || member.company
                  ]
                    .filter(Boolean)
                    .join('|')
                }|${index}`}
                member={member}
                isHighlighted={isSearchResult}
                highlightColor="#ef4444"
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{t('noMembersFound')}</p>
        </div>
      )}
    </div>
  );
}