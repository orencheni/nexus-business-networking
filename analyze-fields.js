const fs = require('fs');
const path = require('path');

// Read the first few chapter files to analyze field completeness
const dataDir = './src/data';
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json')).slice(0, 5);

console.log('🔍 BNI Israel Field Analysis');
console.log('=' * 50);

let allMembers = [];
let totalMembers = 0;

files.forEach(file => {
  const filePath = path.join(dataDir, file);
  const chapterData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  allMembers.push(...chapterData.members);
  totalMembers += chapterData.members.length;
  console.log(`📄 ${file}: ${chapterData.members.length} members`);
});

console.log(`\n📊 Total members analyzed: ${totalMembers}`);

// Analyze field completeness
const fieldsToAnalyze = [
  'name', 'company', 'profession', 'phone', 'phone_office', 'phone_direct',
  'email', 'address', 'full_address', 'business_description', 
  'profile_photo_url', 'company_logo_url', 'sendmessage_userId', 'role', 'member_type'
];

console.log('\n📈 Field Completeness Analysis:');
console.log('=' * 50);

fieldsToAnalyze.forEach(field => {
  const emptyCount = allMembers.filter(member => {
    const value = member[field];
    return !value || (typeof value === 'string' && value.trim() === '');
  }).length;
  
  const filledCount = totalMembers - emptyCount;
  const filledPercentage = Math.round((filledCount / totalMembers) * 100);
  const emptyPercentage = 100 - filledPercentage;
  
  const status = filledPercentage >= 80 ? '✅' : filledPercentage >= 50 ? '⚠️' : '❌';
  
  console.log(`${status} ${field.padEnd(20)}: ${filledCount.toString().padStart(3)}/${totalMembers} (${filledPercentage}% filled, ${emptyPercentage}% empty)`);
});

// Show sample of empty fields
console.log('\n🔍 Sample Analysis:');
console.log('=' * 50);

// Check email field specifically
const membersWithoutEmail = allMembers.filter(m => !m.email || m.email.trim() === '');
console.log(`\n📧 Email field analysis:`);
console.log(`   Empty: ${membersWithoutEmail.length}/${totalMembers} (${Math.round((membersWithoutEmail.length/totalMembers)*100)}%)`);
if (membersWithoutEmail.length > 0) {
  console.log(`   Sample members without email: ${membersWithoutEmail.slice(0, 3).map(m => m.name).join(', ')}`);
}

// Check address field specifically  
const membersWithoutAddress = allMembers.filter(m => !m.address || m.address.trim() === '');
console.log(`\n🏠 Address field analysis:`);
console.log(`   Empty: ${membersWithoutAddress.length}/${totalMembers} (${Math.round((membersWithoutAddress.length/totalMembers)*100)}%)`);
if (membersWithoutAddress.length > 0) {
  console.log(`   Sample members without address: ${membersWithoutAddress.slice(0, 3).map(m => m.name).join(', ')}`);
}

// Check profile photos
const membersWithoutPhotos = allMembers.filter(m => !m.profile_photo_url || m.profile_photo_url.trim() === '');
console.log(`\n📸 Profile photo analysis:`);
console.log(`   Empty: ${membersWithoutPhotos.length}/${totalMembers} (${Math.round((membersWithoutPhotos.length/totalMembers)*100)}%)`);

// Check business descriptions
const membersWithoutDescription = allMembers.filter(m => !m.business_description || m.business_description.trim() === '');
console.log(`\n📝 Business description analysis:`);
console.log(`   Empty: ${membersWithoutDescription.length}/${totalMembers} (${Math.round((membersWithoutDescription.length/totalMembers)*100)}%)`);

console.log('\n🎯 Key Findings:');
console.log('=' * 50);

const criticalFields = fieldsToAnalyze.filter(field => {
  const emptyCount = allMembers.filter(member => {
    const value = member[field];
    return !value || (typeof value === 'string' && value.trim() === '');
  }).length;
  return (emptyCount / totalMembers) > 0.5;
});

if (criticalFields.length > 0) {
  console.log(`❌ Critical fields (more than 50% empty): ${criticalFields.join(', ')}`);
} else {
  console.log('✅ No critical fields found - all fields have reasonable data coverage');
}

const wellPopulatedFields = fieldsToAnalyze.filter(field => {
  const emptyCount = allMembers.filter(member => {
    const value = member[field];
    return !value || (typeof value === 'string' && value.trim() === '');
  }).length;
  return (emptyCount / totalMembers) < 0.2;
});

console.log(`✅ Well-populated fields (less than 20% empty): ${wellPopulatedFields.join(', ')}`);

console.log('\n💡 Recommendations:');
console.log('=' * 50);

if (criticalFields.includes('email')) {
  console.log('• Email field is mostly empty - this may be expected as BNI uses internal messaging system');
}

if (criticalFields.includes('address')) {
  console.log('• Address field is mostly empty - consider parsing from full_address field');
}

if (criticalFields.includes('profile_photo_url')) {
  console.log('• Profile photos are mostly missing - this may be expected if not all members have photos');
}

if (criticalFields.includes('phone_direct')) {
  console.log('• Direct phone numbers are mostly empty - this may be expected as not all members have separate direct lines');
}

console.log('\n✅ Analysis complete!');

