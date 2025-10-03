/* eslint-disable @typescript-eslint/no-explicit-any */
import { Member, Chapter } from './types';

import { RAW_CHAPTERS } from './data-files';

const rawChapterData = RAW_CHAPTERS as any[];

// Transform raw data to match Chapter interface (including geocoding fields)
const chapterData: Chapter[] = rawChapterData.map((chapter: any) => ({
  chapter_id: chapter.chapter_id,
  chapter_name: chapter.chapter_name,
  member_count: chapter.member_count,
  meeting_day: chapter.meeting_date || 'יום חמישי',
  meeting_time: '8:00',
  meeting_location: chapter.location || 'מרכז צעירים מטרו',
  address: chapter.address || 'נרקיס 4שוהם',
  chapterLat: (chapter as any).chapterLat,
  chapterLng: (chapter as any).chapterLng,
  members: (chapter.members as any[]).map((member: any) => ({
    encryptedMemberId: member.encryptedMemberId,
    name: member.name,
    company: member.company,
    profession: member.profession,
    field: (member as any).field,
    phone: member.phone,
    phone_office: (member as any).phone_office,
    phone_direct: (member as any).phone_direct,
    email: (member as any).email,
    address: (member as any).address,
    business_description: (member as any).business_description,
    profile_photo_url: (member as any).profile_photo_url,
    company_logo_url: (member as any).company_logo_url,
    chapter: member.chapter_name,
    chapter_id: member.chapter_id,
    sendmessage_userId: (member as any).sendmessage_userId,
    member_type: member.member_type as 'leadership' | 'table' | undefined,
    city: (member as any).city,
    area: (member as any).area,
    memberLink: (member as any).memberLink,
    role: member.role,
    lat: (member as any).lat,
    lng: (member as any).lng,
    geo_precision: (member as any).geo_precision
  }))
}));

export function getAllChapters(): Chapter[] {
  return chapterData;
}

export function getAllMembers(): Member[] {
  const chapters = getAllChapters();
  const allMembers: Member[] = [];
  
  chapters.forEach(chapter => {
    allMembers.push(...chapter.members);
  });
  
  return allMembers;
}

export function getMemberById(encryptedMemberId: string): Member | undefined {
  const members = getAllMembers();
  return members.find(member => member.encryptedMemberId === encryptedMemberId);
}

export function getChapterById(chapterId: string): Chapter | undefined {
  const chapters = getAllChapters();
  return chapters.find(chapter => chapter.chapter_id === chapterId);
}

export function getChapterByName(chapterName: string): Chapter | undefined {
  const chapters = getAllChapters();
  return chapters.find(chapter => chapter.chapter_name === chapterName);
}

export function getMembersByChapter(chapterId: string): Member[] {
  const chapter = getChapterById(chapterId);
  return chapter?.members || [];
}

export function getUniqueProfessions(): string[] {
  const members = getAllMembers();
  const professions = members
    .map(m => m.profession)
    .filter(p => p && p.trim())
    .filter((p, index, arr) => arr.indexOf(p) === index)
    .sort();
  
  return professions;
}

export function getUniqueChapters(): string[] {
  const chapters = getAllChapters();
  return chapters.map(c => c.chapter_name).sort();
}

export function getStats() {
  const members = getAllMembers();
  const chapters = getAllChapters();
  
  return {
    totalMembers: members.length,
    totalChapters: chapters.length,
    membersWithPhone: members.filter(m => m.phone).length,
    membersWithDescription: members.filter(m => m.business_description).length,
    membersWithLogo: members.filter(m => m.company_logo_url).length,
    averageChapterSize: Math.round(members.length / chapters.length)
  };
}