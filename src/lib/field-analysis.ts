import { getAllMembers } from './data';

export interface FieldAnalysis {
  field: string;
  totalMembers: number;
  emptyCount: number;
  filledCount: number;
  emptyPercentage: number;
  filledPercentage: number;
  sampleEmptyValues: string[];
  sampleFilledValues: string[];
}

export function analyzeFieldCompleteness(): FieldAnalysis[] {
  const members = getAllMembers();
  const totalMembers = members.length;
  
  const fieldsToAnalyze = [
    'name',
    'company', 
    'profession',
    'phone',
    'phone_office',
    'phone_direct',
    'email',
    'address',
    'full_address',
    'business_description',
    'profile_photo_url',
    'company_logo_url',
    'sendmessage_userId',
    'role',
    'member_type'
  ];

  return fieldsToAnalyze.map(field => {
    const emptyMembers = members.filter(member => {
      const value = (member as unknown as Record<string, unknown>)[field];
      return !value || (typeof value === 'string' && value.trim() === '');
    });
    
    const filledMembers = members.filter(member => {
      const value = (member as unknown as Record<string, unknown>)[field];
      return value && (typeof value !== 'string' || value.trim() !== '');
    });

    const emptyCount = emptyMembers.length;
    const filledCount = filledMembers.length;
    const emptyPercentage = Math.round((emptyCount / totalMembers) * 100 * 100) / 100;
    const filledPercentage = Math.round((filledCount / totalMembers) * 100 * 100) / 100;

    // Get sample values for analysis
    const sampleEmptyValues = emptyMembers.slice(0, 3).map(m => m.name || 'Unknown');
    const sampleFilledValues = filledMembers.slice(0, 3).map(m => {
      const value = (m as unknown as Record<string, unknown>)[field];
      return typeof value === 'string' ? value.substring(0, 50) + (value.length > 50 ? '...' : '') : String(value);
    });

    return {
      field,
      totalMembers,
      emptyCount,
      filledCount,
      emptyPercentage,
      filledPercentage,
      sampleEmptyValues,
      sampleFilledValues
    };
  });
}

export function getFieldCompletenessSummary() {
  const analysis = analyzeFieldCompleteness();
  
  const summary = {
    totalMembers: analysis[0]?.totalMembers || 0,
    criticalFields: analysis.filter(f => f.emptyPercentage > 50),
    wellPopulatedFields: analysis.filter(f => f.emptyPercentage < 20),
    partiallyPopulatedFields: analysis.filter(f => f.emptyPercentage >= 20 && f.emptyPercentage <= 50),
    recommendations: [] as string[]
  };

  // Generate recommendations based on analysis
  if (summary.criticalFields.some(f => f.field === 'email')) {
    summary.recommendations.push('Email field is mostly empty - consider if this is expected or if extraction needs improvement');
  }
  
  if (summary.criticalFields.some(f => f.field === 'address')) {
    summary.recommendations.push('Address field is mostly empty - may need better parsing from full_address');
  }
  
  if (summary.criticalFields.some(f => f.field === 'profile_photo_url')) {
    summary.recommendations.push('Profile photos are mostly missing - this may be expected if not all members have photos');
  }

  if (summary.criticalFields.some(f => f.field === 'phone_direct')) {
    summary.recommendations.push('Direct phone numbers are mostly empty - this may be expected as not all members have separate direct lines');
  }

  return summary;
}