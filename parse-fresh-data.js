const fs = require('fs');
const cheerio = require('cheerio');

console.log('🔍 Parsing Fresh BNI API Data');
console.log('=' * 60);

// Load the fresh API response
const htmlContent = fs.readFileSync('./fresh-api-response.json', 'utf8');
const $ = cheerio.load(htmlContent);

console.log(`📊 HTML content length: ${htmlContent.length} characters`);

// Parse the member table
const members = [];
const tableRows = $('#memberListTable tbody tr');

console.log(`📋 Found ${tableRows.length} table rows`);

tableRows.each((index, row) => {
  const $row = $(row);
  const cells = $row.find('td');
  
  if (cells.length >= 6) {
    const member = {
      index: index + 1,
      name: $(cells[1]).find('a').text().trim(),
      chapter: $(cells[2]).text().trim(),
      city: $(cells[3]).text().trim(),
      area: $(cells[4]).text().trim(),
      profession: $(cells[5]).text().trim(),
      company: $(cells[6]).text().trim(),
      memberLink: $(cells[1]).find('a').attr('href'),
      encryptedMemberId: ''
    };
    
    // Extract encrypted member ID from the link
    if (member.memberLink) {
      const idMatch = member.memberLink.match(/encryptedMemberId=([^&]+)/);
      if (idMatch) {
        member.encryptedMemberId = idMatch[1];
      }
    }
    
    // Only add if it's a real member (not the "no results" row)
    if (member.name && member.name !== 'קריטריוני החיפוש שלך לא הניבו תוצאות חלקיות') {
      members.push(member);
    }
  }
});

console.log(`\n👥 Parsed ${members.length} members from fresh API`);

// Filter for איירפורט סיטי members
const airportCityMembers = members.filter(m => m.chapter === 'איירפורט סיטי');
console.log(`🏢 איירפורט סיטי members: ${airportCityMembers.length}`);

// Display the members
console.log('\n📋 איירפורט סיטי Members from Fresh API:');
console.log('=' * 60);

airportCityMembers.forEach((member, index) => {
  console.log(`${index + 1}. ${member.name}`);
  console.log(`   Company: ${member.company}`);
  console.log(`   Profession: ${member.profession}`);
  console.log(`   City: ${member.city}`);
  console.log(`   Area: ${member.area}`);
  console.log(`   ID: ${member.encryptedMemberId}`);
  console.log(`   Link: ${member.memberLink}`);
  console.log('');
});

// Compare with existing data
console.log('\n🔄 Comparing with Existing Data:');
console.log('=' * 60);

const existingData = JSON.parse(fs.readFileSync('./src/data/chapter_05_איירפורט_סיטי.json', 'utf8'));
const existingMembers = existingData.members;

console.log(`📊 Existing data: ${existingMembers.length} members`);
console.log(`📊 Fresh API data: ${airportCityMembers.length} members`);

// Check for matches
const matches = [];
const missing = [];

airportCityMembers.forEach(freshMember => {
  const existingMember = existingMembers.find(existing => 
    existing.name === freshMember.name || 
    existing.encryptedMemberId === freshMember.encryptedMemberId
  );
  
  if (existingMember) {
    matches.push({
      fresh: freshMember,
      existing: existingMember
    });
  } else {
    missing.push(freshMember);
  }
});

console.log(`\n✅ Matches found: ${matches.length}`);
console.log(`❌ Missing from existing: ${missing.length}`);

if (missing.length > 0) {
  console.log('\n🔍 Members missing from existing data:');
  missing.forEach(member => {
    console.log(`   • ${member.name} (${member.company})`);
  });
}

// Check for data quality improvements
console.log('\n📈 Data Quality Comparison:');
console.log('=' * 60);

const existingWithNames = existingMembers.filter(m => m.name && m.name.trim() !== '').length;
const existingWithCompanies = existingMembers.filter(m => m.company && m.company.trim() !== '').length;
const existingWithPhones = existingMembers.filter(m => m.phone && m.phone.trim() !== '').length;

const freshWithNames = airportCityMembers.filter(m => m.name && m.name.trim() !== '').length;
const freshWithCompanies = airportCityMembers.filter(m => m.company && m.company.trim() !== '').length;

console.log(`📊 Name completion:`);
console.log(`   Existing: ${existingWithNames}/${existingMembers.length} (${Math.round((existingWithNames/existingMembers.length)*100)}%)`);
console.log(`   Fresh API: ${freshWithNames}/${airportCityMembers.length} (${Math.round((freshWithNames/airportCityMembers.length)*100)}%)`);

console.log(`\n📊 Company completion:`);
console.log(`   Existing: ${existingWithCompanies}/${existingMembers.length} (${Math.round((existingWithCompanies/existingMembers.length)*100)}%)`);
console.log(`   Fresh API: ${freshWithCompanies}/${airportCityMembers.length} (${Math.round((freshWithCompanies/airportCityMembers.length)*100)}%)`);

console.log(`\n📊 Phone completion:`);
console.log(`   Existing: ${existingWithPhones}/${existingMembers.length} (${Math.round((existingWithPhones/existingMembers.length)*100)}%)`);
console.log(`   Fresh API: Not available in this endpoint`);

// Check for new data fields
console.log('\n🆕 New Data Fields Available:');
console.log('=' * 60);

const newFields = ['city', 'area', 'profession'];
newFields.forEach(field => {
  const hasField = airportCityMembers.filter(m => m[field] && m[field].trim() !== '').length;
  console.log(`   ${field}: ${hasField}/${airportCityMembers.length} (${Math.round((hasField/airportCityMembers.length)*100)}%)`);
});

// Recommendations
console.log('\n💡 Recommendations:');
console.log('=' * 60);

console.log('1. 🔄 Update Extraction Method:');
console.log('   • Use the new API endpoint: /bnicms/v3/frontend/memberlist/display');
console.log('   • Parse HTML table structure instead of individual member details');
console.log('   • Extract city, area, and profession data');

console.log('\n2. 📊 Data Quality Improvements:');
console.log('   • Fresh API provides better name/company completion');
console.log('   • Additional location data (city, area)');
console.log('   • More detailed profession categories');

console.log('\n3. 🛠️ Implementation Steps:');
console.log('   • Update bni_extractor.py to use new endpoint');
console.log('   • Implement HTML table parsing');
console.log('   • Add city/area fields to data structure');
console.log('   • Re-run extraction for all chapters');

console.log('\n✅ Analysis complete!');
console.log('🎯 Next step: Update extraction script with new API endpoint');

