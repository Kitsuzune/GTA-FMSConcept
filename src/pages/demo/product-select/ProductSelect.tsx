import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ProductSelect = () => {
  const navigate = useNavigate()
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  // Product data - only FMS is enabled
  const products = [
    {
      id: 'fms',
      name: 'Fuel Monitoring',
      fullName: 'Fuel Monitoring System',
      icon: '⛽',
      color: 'from-yellow-400 to-yellow-600',
      enabled: true,
      description: 'Real-time fuel consumption tracking'
    },
    {
      id: 'vms',
      name: 'Vessel Management',
      fullName: 'Vessel Management System',
      icon: '🚢',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'maintenance',
      name: 'Maintenance',
      fullName: 'Maintenance Management',
      icon: '🔧',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'weather',
      name: 'Weather System',
      fullName: 'Weather Monitoring',
      icon: '🌤️',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'crew',
      name: 'Crew Management',
      fullName: 'Crew Management System',
      icon: '👥',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'communication',
      name: 'Communication',
      fullName: 'Communication Hub',
      icon: '📡',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'navigation',
      name: 'Navigation',
      fullName: 'Navigation System',
      icon: '🧭',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'analytics',
      name: 'Analytics',
      fullName: 'Analytics Dashboard',
      icon: '📊',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'cargo',
      name: 'Cargo Tracking',
      fullName: 'Cargo Management',
      icon: '📦',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'safety',
      name: 'Safety System',
      fullName: 'Safety & Compliance',
      icon: '🛡️',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'procurement',
      name: 'Procurement',
      fullName: 'Procurement System',
      icon: '🛒',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'quality',
      name: 'Quality Control',
      fullName: 'Quality Management',
      icon: '✅',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'security',
      name: 'Security',
      fullName: 'Security Management',
      icon: '🔒',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'finance',
      name: 'Finance',
      fullName: 'Financial Management',
      icon: '💰',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'environmental',
      name: 'Environmental',
      fullName: 'Environmental Monitoring',
      icon: '🌍',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    },
    {
      id: 'compliance',
      name: 'Compliance',
      fullName: 'Compliance System',
      icon: '📋',
      color: 'from-gray-400 to-gray-500',
      enabled: false,
      description: 'Coming soon'
    }
  ]

  const handleProductClick = (productId: string, enabled: boolean) => {
    if (enabled) {
      setSelectedProduct(productId)
    }
  }

  const handleContinue = () => {
    if (selectedProduct === 'fms') {
      // Navigate to FMS dashboard
      navigate('/demo/dashboard/vessel')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-4 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-blue-400 px-3 py-1.5 transform -skew-x-12 shadow-lg">
                <span className="text-black font-bold text-xl skew-x-12 inline-block">Global Teknologi Asia</span>
              </div>
              <span className="ml-3 text-white text-xs font-medium">Demo Portal</span>
            </div>

            {/* User Info & Logout */}
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5">
                <div className="w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-xs">GT</span>
                </div>
                <div className="text-white">
                  <p className="text-xs font-semibold">Global Teknologi Asia</p>
                  <p className="text-[10px] text-blue-200">demo@auth.com</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/demo/login')}
                className="bg-red-500 hover:bg-red-600 text-white font-medium px-3 py-1.5 rounded-lg transition-colors text-xs"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Title Section */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Choose <span className="italic text-yellow-400">smart</span>
          </h1>
          <h2 className="text-lg md:text-xl font-bold text-white mb-3">
            SHIP MANAGEMENT SOFTWARE FOR SMARTER MARITIME OPERATIONS
          </h2>
          <p className="text-blue-200 text-sm max-w-3xl mx-auto">
            Select the module you want to access. More modules will be available soon.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 mb-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product.id, product.enabled)}
              className={`relative group ${
                product.enabled
                  ? 'cursor-pointer transform transition-all duration-300 hover:scale-110 hover:-translate-y-2'
                  : 'cursor-not-allowed opacity-50'
              }`}
            >
              {/* Product Card */}
              <div
                className={`relative overflow-hidden rounded-xl shadow-lg ${
                  selectedProduct === product.id
                    ? 'ring-2 ring-yellow-400 ring-offset-1 ring-offset-blue-900'
                    : ''
                }`}
              >
                <div
                  className={`aspect-square bg-gradient-to-br ${product.color} p-3 flex flex-col items-center justify-center relative`}
                >
                  {/* Selected Badge */}
                  {selectedProduct === product.id && (
                    <div className="absolute top-1 right-1 bg-yellow-400 rounded-full p-0.5">
                      <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}

                  {/* Icon */}
                  <div className="text-2xl md:text-3xl mb-1 filter drop-shadow-lg">
                    {product.icon}
                  </div>

                  {/* Product Name */}
                  <h3 className={`text-center font-bold text-[10px] leading-tight ${
                    product.enabled ? 'text-white' : 'text-gray-600'
                  }`}>
                    {product.name}
                  </h3>

                  {/* Disabled Badge */}
                  {!product.enabled && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="bg-gray-700 text-white text-[8px] font-bold px-2 py-0.5 rounded-full">
                        LOCKED
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tooltip on hover */}
              {product.enabled && (
                <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
                  <div className="bg-white rounded-lg shadow-xl p-2 whitespace-nowrap">
                    <p className="text-xs font-bold text-gray-900">{product.fullName}</p>
                    <p className="text-[10px] text-gray-600">{product.description}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Info Card */}
        {selectedProduct && (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-5 mb-4 max-w-4xl mx-auto transform transition-all duration-500 animate-fade-in">
            <div className="flex items-center mb-4">
              <div className="text-4xl mr-4">⛽</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Fuel Monitoring System</h3>
                <p className="text-gray-600 text-sm">Real-time fuel consumption tracking and analytics for your vessel fleet</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="text-xl mb-1">📊</div>
                <p className="text-xs font-semibold text-gray-900">Live Analytics</p>
                <p className="text-[10px] text-gray-600">Real-time data</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="text-xl mb-1">🛡️</div>
                <p className="text-xs font-semibold text-gray-900">Theft Prevention</p>
                <p className="text-[10px] text-gray-600">Advanced sensors</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="text-xl mb-1">💰</div>
                <p className="text-xs font-semibold text-gray-900">Cost Savings</p>
                <p className="text-[10px] text-gray-600">Up to 30%</p>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleContinue}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2.5 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105 flex items-center text-sm"
              >
                <span>Continue to Dashboard</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* No Selection Message */}
        {!selectedProduct && (
          <div className="text-center py-4">
            <div className="inline-block bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4">
              <svg className="w-10 h-10 text-yellow-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              <p className="text-white text-base font-semibold mb-1">Select a Module to Continue</p>
              <p className="text-blue-200 text-xs">Click on the Fuel Monitoring System to get started</p>
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="text-center mt-4">
          <button
            onClick={() => navigate('/demo/login')}
            className="text-blue-200 hover:text-white transition-colors text-xs font-medium inline-flex items-center"
          >
            <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Login
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}

export default ProductSelect