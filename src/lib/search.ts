import Fuse from 'fuse.js';
import { Member, SearchFilters, SortOption } from './types';

const fuseOptions = {
  keys: [
    { name: 'name', weight: 0.3 },
    { name: 'company', weight: 0.25 },
    { name: 'profession', weight: 0.2 },
    { name: 'business_description', weight: 0.15 },
    { name: 'chapter_name', weight: 0.1 }
  ],
  threshold: 0.4,
  includeScore: true,
  minMatchCharLength: 2
};

export function createSearchIndex(members: Member[]) {
  return new Fuse(members, fuseOptions);
}

export function searchMembers(members: Member[], query: string): Member[] {
  if (!query.trim()) return members;
  
  const fuse = createSearchIndex(members);
  const results = fuse.search(query);
  return results.map(result => result.item);
}

export function filterMembers(members: Member[], filters: SearchFilters): Member[] {
  return members.filter(member => {
    if (filters.profession && member.profession !== filters.profession) {
      return false;
    }
    
    if (filters.chapter && member.chapter !== filters.chapter) {
      return false;
    }
    
    if (filters.hasPhone && !member.phone) {
      return false;
    }
    
    if (filters.hasDescription && !member.business_description) {
      return false;
    }
    
    return true;
  });
}

export function sortMembers(members: Member[], sortOption: SortOption): Member[] {
  return [...members].sort((a, b) => {
    const aValue = a[sortOption.field] || '';
    const bValue = b[sortOption.field] || '';

    // Handle numeric sorting for number fields
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortOption.direction === 'asc' ? aValue - bValue : bValue - aValue;
    }

    // Convert to strings for comparison
    const aStr = String(aValue);
    const bStr = String(bValue);

    if (sortOption.direction === 'asc') {
      return aStr.localeCompare(bStr, 'he', { numeric: true });
    } else {
      return bStr.localeCompare(aStr, 'he', { numeric: true });
    }
  });
}

export function getSearchSuggestions(members: Member[], query: string): string[] {
  if (!query.trim()) return [];
  
  const suggestions = new Set<string>();
  
  members.forEach(member => {
    if (member.name.toLowerCase().includes(query.toLowerCase())) {
      suggestions.add(member.name);
    }
    if (member.company.toLowerCase().includes(query.toLowerCase())) {
      suggestions.add(member.company);
    }
    if (member.profession.toLowerCase().includes(query.toLowerCase())) {
      suggestions.add(member.profession);
    }
  });
  
  return Array.from(suggestions).slice(0, 5);
}

