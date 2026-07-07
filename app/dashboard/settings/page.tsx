import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Configure your content engine</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Brands</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">SAITS.ai</div>
                <div className="text-sm text-gray-500">B2B Enterprise AI</div>
              </div>
              <button className="text-sm text-gray-600 hover:text-gray-900">Configure</button>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">theairob</div>
                <div className="text-sm text-gray-500">Personal AI Content</div>
              </div>
              <button className="text-sm text-gray-600 hover:text-gray-900">Configure</button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">API Connections</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="font-medium text-gray-900">Telegram Bot</div>
              <div className="text-sm text-gray-500">Not connected</div>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="font-medium text-gray-900">Higgsfield MCP</div>
              <div className="text-sm text-gray-500">Not connected</div>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="font-medium text-gray-900">HeyGen API</div>
              <div className="text-sm text-gray-500">Not connected</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
