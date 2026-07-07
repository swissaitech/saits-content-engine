import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Content Calendar</h1>
        <p className="text-gray-600 mt-1">Schedule and track your content</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-semibold">July 2026</h2>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
              {day}
            </div>
          ))}
          
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
            <div
              key={day}
              className="aspect-square p-2 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <div className="text-sm font-medium text-gray-900">{day}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
