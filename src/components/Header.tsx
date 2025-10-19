import React from 'react';
import { Activity } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md border-b-2 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Activity className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">MediScan AI</h1>
              <p className="text-sm text-gray-600">Next-Generation Healthcare Assistant for India</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Powered by AI</div>
            <div className="text-xs text-blue-600 font-medium">Healthcare Technology 2025</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;