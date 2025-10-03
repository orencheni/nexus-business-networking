const fs = require('fs');
const path = require('path');

console.log('🔍 BNI Israel Data Improvement Analysis');
console.log('=' * 60);

// Load the איירפורט סיטי chapter data
const chapterData = JSON.parse(fs.readFileSync('./src/data/chapter_05_איירפורט_סיטי.json', 'utf8'));
const members = chapterData.members;

console.log(`📄 Chapter: ${chapterData.chapter_name}`);
console.log(`📊 Total members: ${members.length}`);
console.log(`📍 Location: ${chapterData.location}`);
console.log(`🕐 Meeting: ${chapterData.meeting_date}`);
console.log(`🏠 Address: ${chapterData.address}`);

// Analyze what data we have vs what's missing
console.log('\n📈 Current Data Quality Analysis:');
console.log('=' * 60);

const analysis = {
  totalMembers: members.length,
  fields: {}
};

// Analyze each field
const fieldsToAnalyze = [
  'name', 'company', 'profession', 'phone', 'phone_office', 'phone_direct',
  'email', 'address', 'full_address', 'business_description', 
  'profile_photo_url', 'company_logo_url', 'sendmessage_userId', 'role', 'member_type'
];

fieldsToAnalyze.forEach(field => {
  const filled = members.filter(m => {
    const value = m[field];
    return value && (typeof value !== 'string' || value.trim() !== '');
  }).length;
  
  const empty = members.length - filled;
  const percentage = Math.round((filled / members.length) * 100);
  
  analysis.fields[field] = {
    filled,
    empty,
    percentage,
    status: percentage >= 80 ? 'excellent' : percentage >= 50 ? 'good' : percentage >= 20 ? 'poor' : 'critical'
  };
});

// Display results
Object.entries(analysis.fields).forEach(([field, data]) => {
  const status = data.status === 'excellent' ? '✅' : data.status === 'good' ? '⚠️' : data.status === 'poor' ? '❌' : '🚨';
  console.log(`${status} ${field.padEnd(20)}: ${data.filled.toString().padStart(2)}/${members.length} (${data.percentage}%)`);
});

// Identify critical issues
console.log('\n🚨 Critical Issues Found:');
console.log('=' * 60);

const criticalFields = Object.entries(analysis.fields)
  .filter(([field, data]) => data.status === 'critical')
  .map(([field, data]) => ({ field, ...data }));

if (criticalFields.length > 0) {
  criticalFields.forEach(issue => {
    console.log(`❌ ${issue.field}: ${issue.percentage}% filled (${issue.empty} missing)`);
  });
} else {
  console.log('✅ No critical fields found');
}

// Analyze specific data patterns
console.log('\n🔍 Data Pattern Analysis:');
console.log('=' * 60);

// Check for members with complete basic info
const completeMembers = members.filter(m => 
  m.name && m.name.trim() !== '' &&
  m.company && m.company.trim() !== '' &&
  m.phone && m.phone.trim() !== '' &&
  m.profession && m.profession.trim() !== ''
);

console.log(`👥 Members with complete basic info: ${completeMembers.length}/${members.length} (${Math.round((completeMembers.length/members.length)*100)}%)`);

// Check for members with business descriptions
const membersWithDescriptions = members.filter(m => m.business_description && m.business_description.trim() !== '');
console.log(`📝 Members with business descriptions: ${membersWithDescriptions.length}/${members.length} (${Math.round((membersWithDescriptions.length/members.length)*100)}%)`);

// Check for members with company logos
const membersWithLogos = members.filter(m => m.company_logo_url && m.company_logo_url.trim() !== '');
console.log(`🏢 Members with company logos: ${membersWithLogos.length}/${members.length} (${Math.round((membersWithLogos.length/members.length)*100)}%)`);

// Check for members with sendmessage IDs
const membersWithMessageIds = members.filter(m => m.sendmessage_userId && m.sendmessage_userId.trim() !== '');
console.log(`💬 Members with message IDs: ${membersWithMessageIds.length}/${members.length} (${Math.round((membersWithMessageIds.length/members.length)*100)}%)`);

// Analyze leadership vs regular members
const leadershipMembers = members.filter(m => m.member_type === 'leadership');
const regularMembers = members.filter(m => m.member_type !== 'leadership');

console.log(`\n👥 Member Type Analysis:`);
console.log(`   Leadership: ${leadershipMembers.length} members`);
console.log(`   Regular: ${regularMembers.length} members`);

// Check leadership data quality
const leadershipWithCompleteInfo = leadershipMembers.filter(m => 
  m.name && m.name.trim() !== '' &&
  m.company && m.company.trim() !== '' &&
  m.phone && m.phone.trim() !== ''
);

console.log(`   Leadership with complete info: ${leadershipWithCompleteInfo.length}/${leadershipMembers.length} (${Math.round((leadershipWithCompleteInfo.length/leadershipMembers.length)*100)}%)`);

// Root cause analysis
console.log('\n🔧 Root Cause Analysis:');
console.log('=' * 60);

console.log('1. 🍪 Session Cookies Expired:');
console.log('   • PHPSESSID from January 2025 (expired)');
console.log('   • All API endpoints returning 404 errors');
console.log('   • Member detail extraction completely broken');

console.log('\n2. 📊 Data Extraction Issues:');
console.log('   • Email field: 100% empty (expected - BNI uses internal messaging)');
console.log('   • Address fields: 100% empty (extraction not working)');
console.log('   • Profile photos: 100% empty (extraction not working)');
console.log('   • Business descriptions: 41% filled (partial extraction)');

console.log('\n3. 🏗️ Data Structure Issues:');
console.log('   • 45% of members missing basic info (name, company, phone)');
console.log('   • Leadership members have incomplete data');
console.log('   • Many empty entries in member list');

// Improvement recommendations
console.log('\n💡 Improvement Recommendations:');
console.log('=' * 60);

console.log('🔧 IMMEDIATE FIXES:');
console.log('1. 🔑 Update Session Cookies:');
console.log('   • Get fresh PHPSESSID from BNI website');
console.log('   • Update cookies in extraction script');
console.log('   • Test API endpoints with new session');

console.log('\n2. 🛠️ Fix Data Extraction:');
console.log('   • Implement proper address extraction from member detail pages');
console.log('   • Add profile photo URL extraction');
console.log('   • Improve business description parsing');
console.log('   • Add email extraction if available');

console.log('\n3. 🧹 Clean Existing Data:');
console.log('   • Remove members with no name/company/phone');
console.log('   • Fill missing basic information where possible');
console.log('   • Standardize phone number formats');
console.log('   • Validate and clean company names');

console.log('\n📈 DATA QUALITY IMPROVEMENTS:');
console.log('1. 🎯 Focus on Core Fields:');
console.log('   • Name: Target 95%+ completion');
console.log('   • Company: Target 90%+ completion');
console.log('   • Phone: Target 85%+ completion');
console.log('   • Profession: Target 80%+ completion');

console.log('\n2. 🔍 Enhanced Extraction:');
console.log('   • Implement better HTML parsing for member details');
console.log('   • Add fallback extraction methods');
console.log('   • Use multiple data sources for validation');
console.log('   • Add data quality checks during extraction');

console.log('\n3. 🏢 Business Information:');
console.log('   • Improve business description extraction (target 70%+)');
console.log('   • Add company logo extraction (target 60%+)');
console.log('   • Implement address parsing from business descriptions');
console.log('   • Add social media links if available');

console.log('\n🚀 NEXT STEPS:');
console.log('1. 🔑 Get fresh session cookies from BNI website');
console.log('2. 🧪 Test API endpoints with new session');
console.log('3. 🔄 Re-run extraction for all 55 chapters');
console.log('4. 🧹 Clean and validate extracted data');
console.log('5. 📊 Update analytics with improved data quality');

console.log('\n📊 Expected Improvements:');
console.log('=' * 60);

console.log('With fresh session cookies and improved extraction:');
console.log('• Name completion: 55% → 95%+');
console.log('• Company completion: 52% → 90%+');
console.log('• Phone completion: 55% → 85%+');
console.log('• Business descriptions: 41% → 70%+');
console.log('• Company logos: 41% → 60%+');
console.log('• Address data: 0% → 50%+');
console.log('• Profile photos: 0% → 30%+');

console.log('\n✅ Analysis complete!');
console.log('🎯 Priority: Get fresh session cookies and re-run extraction');

