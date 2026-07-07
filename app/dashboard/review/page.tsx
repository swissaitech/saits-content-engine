import { Check, X, Video, Image, FileText } from 'lucide-react';

export default function ReviewPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Review Queue</h1>
        <p className="text-gray-600 mt-1">Approve or reject generated content</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg">
                All (0)
              </button>
              <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-lg">
                Pending (0)
              </button>
              <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-lg">
                Approved (0)
              </button>
              <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-lg">
                Rejected (0)
              </button>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800">
              Bulk Approve
            </button>
          </div>
        </div>

        <div className="p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <Check className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No content to review</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Content will appear here once it's generated. Create new content or wait for scheduled generation.
          </p>
        </div>
      </div>
    </div>
  );
}
