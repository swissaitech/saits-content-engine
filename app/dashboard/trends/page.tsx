import { TrendingUp, RefreshCw } from 'lucide-react';

export default function TrendsPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Trend Radar</h1>
          <p className="text-gray-600 mt-1">Discover trending topics</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
          <TrendingUp className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No trends yet</h3>
        <p className="text-gray-500 max-w-sm mx-auto mb-6">
          Trends will be automatically scraped from AI news sources and social platforms.
        </p>
        <button className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800">
          Configure Sources
        </button>
      </div>
    </div>
  );
}
