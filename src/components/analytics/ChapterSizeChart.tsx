'use client';

interface ChapterSizeChartProps {
  data: { range: string; count: number }[];
}

export default function ChapterSizeChart({ data }: ChapterSizeChartProps) {
  const maxCount = Math.max(...data.map(d => d.count));
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">חלוקת גודל סניפים</h3>
      <div className="space-y-3">
        {data.map((item, index) => {
          const percentage = (item.count / data.reduce((sum, d) => sum + d.count, 0)) * 100;
          const barWidth = (item.count / maxCount) * 100;
          
          return (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700">{item.range} חברים</span>
                <span className="text-gray-500">{item.count} סניפים ({percentage.toFixed(1)}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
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