import { Member } from '@/lib/types';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MapPinIcon, BuildingOffice2Icon, BriefcaseIcon } from '@heroicons/react/24/outline';

interface MemberCardProps {
  member: Member;
  isHighlighted?: boolean;
  highlightColor?: string;
}

export default function MemberCard({ member, isHighlighted = false, highlightColor = '#3b82f6' }: MemberCardProps) {
  const t = useTranslations('MemberCard');

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-200 ${
        isHighlighted ? 'ring-2' : ''
      }`}
      style={isHighlighted ? { boxShadow: `0 0 0 2px ${highlightColor}` } : undefined}
    >
      {/* Profile Photo */}
      {member.profile_photo_url && (
        <Image
          src={member.profile_photo_url}
          alt={member.name || 'Profile Photo'}
          width={100}
          height={100}
          className="rounded-full mb-4 object-cover"
        />
      )}
      
      {/* Company Logo */}
      {member.company_logo_url && (
        <div className="mb-4">
          <Image
            src={member.company_logo_url}
            alt={`${member.company} Logo`}
            width={60}
            height={60}
            className="rounded object-contain"
          />
        </div>
      )}

      {/* Member Name */}
      <h3 className="text-xl font-bold text-blue-800 mb-1">{member.name}</h3>
      
      {/* Company */}
      <p className="text-gray-700 text-lg mb-1">{member.company}</p>
      
      {/* Profession */}
      <p className="text-gray-600 text-md mb-3 flex items-center justify-center">
        <BriefcaseIcon className="h-4 w-4 mr-1" />
        {member.profession}
      </p>

      {/* Location Information */}
      {(member.city || member.area) && (
        <div className="mb-3 text-sm text-gray-500 flex items-center justify-center">
          <MapPinIcon className="h-4 w-4 mr-1" />
          {member.city && member.area ? `${member.city}, ${member.area}` : member.city || member.area}
        </div>
      )}

      {/* Chapter Information */}
      <div className="mb-1 text-sm text-blue-600 flex items-center justify-center">
        <BuildingOffice2Icon className="h-4 w-4 mr-1" />
        {member.chapter}
      </div>

      {/* Address */}
      {member.address && (
        <div className="mb-3 text-sm text-gray-500 flex items-center justify-center">
          <MapPinIcon className="h-4 w-4 mr-1" />
          <span className="whitespace-pre-line break-words">
            {member.address}
          </span>
        </div>
      )}

      {/* Business Description Preview */}
      {member.business_description && (
        <div className="mb-4 text-sm text-gray-600 max-h-20 overflow-hidden">
          <p className="line-clamp-3">{member.business_description.substring(0, 100)}...</p>
        </div>
      )}

      {/* Contact Buttons */}
      <div className="flex space-x-2 rtl:space-x-reverse mt-auto w-full">
        {member.phone && (
          <a
            href={`tel:${member.phone}`}
            className="flex-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition-colors duration-200 text-sm flex items-center justify-center"
          >
            <span className="mr-1">📞</span>
            {t('phone')}
          </a>
        )}
        {member.sendmessage_userId && (
          <a
            href={`https://bni.co.il/he/sendmessage?userId=${member.sendmessage_userId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition-colors duration-200 text-sm flex items-center justify-center"
          >
            <span className="mr-1">✉️</span>
            {t('email')}
          </a>
        )}
      </div>

      {/* Member Type Badge */}
      {member.member_type && (
        <div className="mt-2">
          <span className={`inline-block px-2 py-1 text-xs rounded-full ${
            member.member_type === 'leadership' 
              ? 'bg-yellow-100 text-yellow-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {member.member_type === 'leadership' ? 'מנהיגות' : 'חבר'}
          </span>
        </div>
      )}
    </div>
  );
}