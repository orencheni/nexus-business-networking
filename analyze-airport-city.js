const fs = require('fs');
const path = require('path');

console.log('🔍 איירפורט סיטי Chapter Analysis');
console.log('=' * 50);

// Load the specific chapter data
const chapterData = JSON.parse(fs.readFileSync('./src/data/chapter_05_איירפורט_סיטי.json', 'utf8'));
const members = chapterData.members;

console.log(`📄 Chapter: ${chapterData.chapter_name}`);
console.log(`📊 Total members: ${members.length}`);
console.log(`📍 Location: ${chapterData.location}`);
console.log(`🕐 Meeting: ${chapterData.meeting_date}`);
console.log(`🏠 Address: ${chapterData.address}`);

// Analyze each field
const fieldsToAnalyze = [
  'name', 'company', 'profession', 'phone', 'phone_office', 'phone_direct',
  'email', 'address', 'full_address', 'business_description', 
  'profile_photo_url', 'company_logo_url', 'sendmessage_userId', 'role', 'member_type'
];

console.log('\n📈 Field Analysis:');
console.log('=' * 50);

fieldsToAnalyze.forEach(field => {
  const emptyCount = members.filter(member => {
    const value = member[field];
    return !value || (typeof value === 'string' && value.trim() === '');
  }).length;
  
  const filledCount = members.length - emptyCount;
  const filledPercentage = Math.round((filledCount / members.length) * 100);
  const emptyPercentage = 100 - filledPercentage;
  
  const status = filledPercentage >= 80 ? '✅' : filledPercentage >= 50 ? '⚠️' : '❌';
  
  console.log(`${status} ${field.padEnd(20)}: ${filledCount.toString().padStart(2)}/${members.length} (${filledPercentage}% filled)`);
});

// Detailed analysis of specific issues
console.log('\n🔍 Detailed Analysis:');
console.log('=' * 50);

// Check for members with missing names
const membersWithoutNames = members.filter(m => !m.name || m.name.trim() === '');
console.log(`\n👤 Members without names: ${membersWithoutNames.length}`);
if (membersWithoutNames.length > 0) {
  console.log('   Sample entries:');
  membersWithoutNames.slice(0, 3).forEach((member, i) => {
    console.log(`   ${i+1}. Role: ${member.role}, Company: ${member.company || 'N/A'}, Phone: ${member.phone || 'N/A'}`);
  });
}

// Check business descriptions
const membersWithDescriptions = members.filter(m => m.business_description && m.business_description.trim() !== '');
console.log(`\n📝 Business descriptions: ${membersWithDescriptions.length}/${members.length} (${Math.round((membersWithDescriptions.length/members.length)*100)}%)`);

if (membersWithDescriptions.length > 0) {
  console.log('   Sample descriptions:');
  membersWithDescriptions.slice(0, 2).forEach((member, i) => {
    const desc = member.business_description.substring(0, 100) + '...';
    console.log(`   ${i+1}. ${member.name}: ${desc}`);
  });
}

// Check company logos
const membersWithLogos = members.filter(m => m.company_logo_url && m.company_logo_url.trim() !== '');
console.log(`\n🏢 Company logos: ${membersWithLogos.length}/${members.length} (${Math.round((membersWithLogos.length/members.length)*100)}%)`);

// Check phone numbers
const membersWithPhones = members.filter(m => m.phone && m.phone.trim() !== '');
console.log(`\n📞 Phone numbers: ${membersWithPhones.length}/${members.length} (${Math.round((membersWithPhones.length/members.length)*100)}%)`);

// Check sendmessage IDs
const membersWithMessageIds = members.filter(m => m.sendmessage_userId && m.sendmessage_userId.trim() !== '');
console.log(`\n💬 Message IDs: ${membersWithMessageIds.length}/${members.length} (${Math.round((membersWithMessageIds.length/members.length)*100)}%)`);

// Check for leadership vs regular members
const leadershipMembers = members.filter(m => m.member_type === 'leadership');
const regularMembers = members.filter(m => m.member_type !== 'leadership');
console.log(`\n👥 Member types:`);
console.log(`   Leadership: ${leadershipMembers.length}`);
console.log(`   Regular: ${regularMembers.length}`);

// Analyze leadership data quality
console.log(`\n🎯 Leadership data quality:`);
const leadershipWithNames = leadershipMembers.filter(m => m.name && m.name.trim() !== '');
const leadershipWithCompanies = leadershipMembers.filter(m => m.company && m.company.trim() !== '');
const leadershipWithPhones = leadershipMembers.filter(m => m.phone && m.phone.trim() !== '');

console.log(`   Names: ${leadershipWithNames.length}/${leadershipMembers.length} (${Math.round((leadershipWithNames.length/leadershipMembers.length)*100)}%)`);
console.log(`   Companies: ${leadershipWithCompanies.length}/${leadershipMembers.length} (${Math.round((leadershipWithCompanies.length/leadershipMembers.length)*100)}%)`);
console.log(`   Phones: ${leadershipWithPhones.length}/${leadershipMembers.length} (${Math.round((leadershipWithPhones.length/leadershipMembers.length)*100)}%)`);

// Check for data extraction issues
console.log(`\n🔧 Data Extraction Issues:`);
console.log('=' * 50);

// Check if email field is consistently empty
const emailEmpty = members.filter(m => !m.email || m.email.trim() === '').length;
if (emailEmpty === members.length) {
  console.log('❌ Email field: 100% empty - this suggests email extraction is not working');
}

// Check if address fields are empty
const addressEmpty = members.filter(m => !m.address || m.address.trim() === '').length;
const fullAddressEmpty = members.filter(m => !m.full_address || m.full_address.trim() === '').length;

if (addressEmpty === members.length) {
  console.log('❌ Address field: 100% empty - address extraction not working');
}

if (fullAddressEmpty === members.length) {
  console.log('❌ Full address field: 100% empty - full address extraction not working');
}

// Check profile photos
const photoEmpty = members.filter(m => !m.profile_photo_url || m.profile_photo_url.trim() === '').length;
if (photoEmpty === members.length) {
  console.log('❌ Profile photos: 100% empty - profile photo extraction not working');
}

// Check for partial data
const partialDataMembers = members.filter(m => {
  const hasName = m.name && m.name.trim() !== '';
  const hasCompany = m.company && m.company.trim() !== '';
  const hasPhone = m.phone && m.phone.trim() !== '';
  const hasProfession = m.profession && m.profession.trim() !== '';
  
  return hasName && hasCompany && hasPhone && hasProfession;
});

console.log(`\n✅ Complete profiles: ${partialDataMembers.length}/${members.length} (${Math.round((partialDataMembers.length/members.length)*100)}%)`);

// Recommendations
console.log(`\n💡 Recommendations:`);
console.log('=' * 50);

if (emailEmpty === members.length) {
  console.log('• Fix email extraction - emails may be in member detail pages');
}

if (addressEmpty === members.length && fullAddressEmpty === members.length) {
  console.log('• Fix address extraction - addresses should be available in member detail pages');
}

if (photoEmpty === members.length) {
  console.log('• Implement profile photo extraction from member detail pages');
}

const incompleteProfiles = members.length - partialDataMembers.length;
if (incompleteProfiles > 0) {
  console.log(`• ${incompleteProfiles} members have incomplete basic information (name, company, phone, profession)`);
}

// Check for specific extraction patterns
console.log(`\n🔍 Extraction Pattern Analysis:`);
console.log('=' * 50);

// Check if business descriptions are being extracted
const descLengths = membersWithDescriptions.map(m => m.business_description.length);
const avgDescLength = descLengths.length > 0 ? Math.round(descLengths.reduce((a, b) => a + b, 0) / descLengths.length) : 0;
console.log(`📝 Average business description length: ${avgDescLength} characters`);

// Check company logo URLs
const logoUrls = membersWithLogos.map(m => m.company_logo_url);
const hasValidLogos = logoUrls.filter(url => url.startsWith('/web/open/appsCmsImageDownload')).length;
console.log(`🏢 Valid logo URLs: ${hasValidLogos}/${membersWithLogos.length}`);

console.log('\n✅ Analysis complete!');

