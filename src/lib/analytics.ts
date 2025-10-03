import { Chapter, Member, AnalyticsData } from './types';

export function getAnalyticsData(chapters: Chapter[], allMembers: Member[]): AnalyticsData {
  const totalMembers = allMembers.length;
  const totalChapters = chapters.length;
  const avgChapterSize = totalChapters > 0 ? totalMembers / totalChapters : 0;

  const membersWithPhone = allMembers.filter(m => m.phone && m.phone.trim() !== '').length;
  const membersWithDescription = allMembers.filter(m => m.business_description && m.business_description.trim() !== '').length;
  const membersWithLogo = allMembers.filter(m => m.company_logo_url && m.company_logo_url.trim() !== '').length;
  const membersWithCity = allMembers.filter(m => m.city && m.city.trim() !== '').length;
  const membersWithArea = allMembers.filter(m => m.area && m.area.trim() !== '').length;

  // Chapter Size Distribution
  const chapterSizes = chapters.map(c => c.members.length);
  const sizeRanges = [
    { range: '1-10', count: 0 },
    { range: '11-20', count: 0 },
    { range: '21-30', count: 0 },
    { range: '31-40', count: 0 },
    { range: '41-50', count: 0 },
    { range: '51+', count: 0 },
  ];

  chapterSizes.forEach(size => {
    if (size >= 1 && size <= 10) sizeRanges[0].count++;
    else if (size >= 11 && size <= 20) sizeRanges[1].count++;
    else if (size >= 21 && size <= 30) sizeRanges[2].count++;
    else if (size >= 31 && size <= 40) sizeRanges[3].count++;
    else if (size >= 41 && size <= 50) sizeRanges[4].count++;
    else if (size >= 51) sizeRanges[5].count++;
  });

  // Profession Analysis
  const professionCounts: { [key: string]: number } = {};
  allMembers.forEach(member => {
    if (member.profession && member.profession.trim() !== '') {
      professionCounts[member.profession] = (professionCounts[member.profession] || 0) + 1;
    }
  });

  const sortedProfessions = Object.entries(professionCounts)
    .map(([profession, count]) => ({
      profession,
      count,
      percentage: (count / totalMembers) * 100,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15); // Top 15 professions

  // City Analysis
  const cityCounts: { [key: string]: number } = {};
  allMembers.forEach(member => {
    if (member.city && member.city.trim() !== '') {
      cityCounts[member.city] = (cityCounts[member.city] || 0) + 1;
    }
  });

  const sortedCities = Object.entries(cityCounts)
    .map(([city, count]) => ({
      city,
      count,
      percentage: (count / totalMembers) * 100,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Top 10 cities

  // Area Analysis
  const areaCounts: { [key: string]: number } = {};
  allMembers.forEach(member => {
    if (member.area && member.area.trim() !== '') {
      areaCounts[member.area] = (areaCounts[member.area] || 0) + 1;
    }
  });

  const sortedAreas = Object.entries(areaCounts)
    .map(([area, count]) => ({
      area,
      count,
      percentage: (count / totalMembers) * 100,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10); // Top 10 areas

  // Chapter Rankings
  const sortedChaptersByMembers = [...chapters].sort((a, b) => b.member_count - a.member_count);
  const largestChapters = sortedChaptersByMembers.slice(0, 10).map(c => ({ chapter_name: c.chapter_name, member_count: c.member_count }));
  const smallestChapters = sortedChaptersByMembers.slice(-10).map(c => ({ chapter_name: c.chapter_name, member_count: c.member_count }));

  const chaptersWithDescriptionCoverage = chapters.map(chapter => {
    const membersWithDesc = chapter.members.filter(m => m.business_description && m.business_description.trim() !== '').length;
    const coverage = chapter.members.length > 0 ? (membersWithDesc / chapter.members.length) * 100 : 0;
    return { chapter_name: chapter.chapter_name, descriptionCoverage: parseFloat(coverage.toFixed(1)) };
  }).sort((a, b) => b.descriptionCoverage - a.descriptionCoverage);

  const mostConnectedChapters = chaptersWithDescriptionCoverage.slice(0, 10);

  return {
    totalMembers,
    totalChapters,
    avgChapterSize: parseFloat(avgChapterSize.toFixed(1)),
    membersWithPhone,
    membersWithDescription,
    membersWithLogo,
    membersWithCity,
    membersWithArea,
    chapterSizeDistribution: sizeRanges,
    topProfessions: sortedProfessions,
    topCities: sortedCities,
    topAreas: sortedAreas,
    largestChapters,
    smallestChapters,
    mostConnectedChapters,
  };
}