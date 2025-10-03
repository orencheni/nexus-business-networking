'use client';

interface ProfessionChartProps {
  data: { profession: string; count: number; percentage: number }[];
  limit?: number;
}

export default function ProfessionChart({ data, limit = 10 }: ProfessionChartProps) {
  const topProfessions = data.slice(0, limit);
  const maxCount = Math.max(...topProfessions.map(d => d.count));
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">המקצועות הנפוצים ביותר</h3>
      <div className="space-y-3">
        {topProfessions.map((profession, index) => {
          const barWidth = (profession.count / maxCount) * 100;
          
          return (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700 truncate">{profession.profession}</span>
                <span className="text-gray-500">{profession.count} ({profession.percentage.toFixed(1)}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}