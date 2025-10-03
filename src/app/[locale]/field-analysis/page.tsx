import { analyzeFieldCompleteness, getFieldCompletenessSummary } from '@/lib/field-analysis';
import { AlertTriangle, CheckCircle, Info, Database } from 'lucide-react';

export default function FieldAnalysisPage() {
  const fieldAnalysis = analyzeFieldCompleteness();
  const summary = getFieldCompletenessSummary();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ניתוח שדות נתונים</h1>
        <p className="text-gray-600">בדיקת שלמות הנתונים וזיהוי שדות חסרים</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{summary.totalMembers}</div>
          <div className="text-sm text-gray-600">סה״כ חברים</div>
        </div>
        
        <div className="bg-red-50 rounded-lg shadow p-6 text-center">
          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-red-600">{summary.criticalFields.length}</div>
          <div className="text-sm text-gray-600">שדות בעייתיים</div>
        </div>
        
        <div className="bg-green-50 rounded-lg shadow p-6 text-center">
          <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-600">{summary.wellPopulatedFields.length}</div>
          <div className="text-sm text-gray-600">שדות מלאים</div>
        </div>
        
        <div className="bg-yellow-50 rounded-lg shadow p-6 text-center">
          <Info className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-yellow-600">{summary.partiallyPopulatedFields.length}</div>
          <div className="text-sm text-gray-600">שדות חלקיים</div>
        </div>
      </div>

      {/* Critical Fields */}
      {summary.criticalFields.length > 0 && (
        <div className="bg-red-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            שדות בעייתיים (יותר מ-50% חסרים)
          </h3>
          <div className="space-y-3">
            {summary.criticalFields.map((field, index) => (
              <div key={index} className="bg-white rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{field.field}</span>
                  <span className="text-red-600 font-bold">{field.emptyPercentage}% חסרים</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${field.emptyPercentage}%` }}
                  />
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  {field.emptyCount} חסרים מתוך {field.totalMembers} חברים
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Well Populated Fields */}
      {summary.wellPopulatedFields.length > 0 && (
        <div className="bg-green-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2" />
            שדות מלאים (פחות מ-20% חסרים)
          </h3>
          <div className="space-y-3">
            {summary.wellPopulatedFields.map((field, index) => (
              <div key={index} className="bg-white rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{field.field}</span>
                  <span className="text-green-600 font-bold">{field.filledPercentage}% מלאים</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${field.filledPercentage}%` }}
                  />
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  {field.filledCount} מלאים מתוך {field.totalMembers} חברים
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Field Analysis */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">ניתוח מפורט של כל השדות</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">שדה</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">מלא</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">חסר</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">אחוז מלא</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">דוגמאות</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fieldAnalysis.map((field, index) => (
                <tr key={index} className={field.emptyPercentage > 50 ? 'bg-red-50' : field.emptyPercentage < 20 ? 'bg-green-50' : ''}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {field.field}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {field.filledCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {field.emptyCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`font-medium ${field.filledPercentage > 80 ? 'text-green-600' : field.filledPercentage > 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {field.filledPercentage}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="max-w-xs">
                      {field.sampleFilledValues.length > 0 ? (
                        <div>
                          <div className="font-medium text-green-600">מלא:</div>
                          {field.sampleFilledValues.slice(0, 2).map((value, i) => (
                            <div key={i} className="text-xs truncate">{value}</div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-red-600 text-xs">אין דוגמאות</div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommendations */}
      {summary.recommendations.length > 0 && (
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">המלצות לשיפור</h3>
          <div className="space-y-2">
            {summary.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Info className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                <p className="text-blue-800 text-sm">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

