import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface DashboardNavbarProps {
  companyName?: string
  vesselCount?: number
}

const DashboardNavbar = ({ companyName = 'Shipping Co', vesselCount = 3 }: DashboardNavbarProps) => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('gsm')

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section - Company Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">{companyName}</h1>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <span>Group: PT Maju Mundur</span>
                  <span>•</span>
                  <span>Total Asset ({vesselCount})</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => navigate('/demo/product-select')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors border border-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg"
            >
              Change Company
            </button>
          </div>

          {/* Center Section - Tabs */}
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('gsm')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'gsm'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              GSM
            </button>
            <button
              onClick={() => setActiveTab('satellite')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'satellite'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🛰️ Satellite
            </button>
          </div>

          {/* Right Section - FMS Button & Settings */}
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-medium text-sm transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Fuel Monitoring System</span>
            </button>

            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>

            <div className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-lg">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">GMT +7</span>
            </div>

            <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold hover:bg-blue-700 transition-colors">
              U
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardNavbar
