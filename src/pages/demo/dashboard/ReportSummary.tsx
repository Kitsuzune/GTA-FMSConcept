import { useState } from 'react'
import DashboardLayout from './DashboardLayout'

const ReportSummary = () => {
  const [filters, setFilters] = useState({
    company: 'Shipping Co',
    asset: 'BS-2X1200',
    rangeType: 'Today',
    startDate: '06/10/2025 00:00',
    endDate: '06/10/2025 02:15',
    interval: 'Hourly'
  })

  // Mock data for summary metrics
  const summaryMetrics = [
    { label: 'Total Cruise', value: '0.02', unit: 'KM' },
    { label: 'Average Speed', value: '0.01', unit: 'KNOT' },
    { label: 'Distance', value: '0.00', unit: 'KM' },
    { label: 'Total AE Running Time', value: '02:16:00', unit: 'Hour' }
  ]

  // Mock data for engine summary
  const engineData = [
    { description: 'Port ME Engine Speed', value: '0.00', unit: 'RPM', fuelDesc: 'Port ME Total Fuel Used', fuelValue: 'N/A', fuelUnit: 'Liter' },
    { description: 'Center ME Engine Speed', value: 'N/A', unit: 'RPM', fuelDesc: 'Center ME Total Fuel Used', fuelValue: 'N/A', fuelUnit: 'Liter' },
    { description: 'Starboard ME Engine Speed', value: '0.00', unit: 'RPM', fuelDesc: 'Starboard ME Total Fuel Used', fuelValue: 'N/A', fuelUnit: 'Liter' },
    { description: 'Port ME Running Hour', value: 'N/A', unit: 'Hour', fuelDesc: 'AE 1 Total Fuel Used', fuelValue: 'N/A', fuelUnit: 'Liter' },
    { description: 'Center ME Running Hour', value: '00:00:00', unit: 'Hour', fuelDesc: 'AE 2 Total Fuel Used', fuelValue: '11.33', fuelUnit: 'Liter' },
    { description: 'Starboard ME Running Hour', value: '00:00:00', unit: 'Hour', fuelDesc: 'AE 3 Total Fuel Used', fuelValue: 'N/A', fuelUnit: 'Liter' },
    { description: 'AE 1 Running Hour', value: '00:00:00', unit: 'Hour', fuelDesc: 'ME Total Fuel Used', fuelValue: '0.00', fuelUnit: 'Liter' },
    { description: 'AE 2 Running Hour', value: '02:16:00', unit: 'Hour', fuelDesc: 'AE Total Fuel Used', fuelValue: '11.33', fuelUnit: 'Liter' },
    { description: 'AE 3 Running Hour', value: '00:00:00', unit: 'Hour', fuelDesc: 'Total Fuel Used', fuelValue: '11.33', fuelUnit: 'Liter' }
  ]

  // Top stats data
  const topStats = [
    { label: 'Gateway', value: '100.00%', lastData: '06/10/25, 02:00' },
    { label: 'GPS', value: '100.00%', lastData: '06/10/25, 02:00' },
    { label: 'RPM', value: '100.00%', lastData: '06/10/25, 02:00' },
    { label: 'Flowmeter', value: '100.02%', lastData: '06/10/25, 02:00' },
    { label: 'AE', value: '100.00%', lastData: '06/10/25, 02:00' },
    { label: 'Power', value: '100.00%', lastData: '06/10/25, 02:00' }
  ]

  const handleApply = () => {
    // Handle filter apply
    console.log('Applying filters:', filters)
  }

  const handleDownload = () => {
    // Handle download report
    console.log('Downloading report...')
  }

  return (
    <DashboardLayout companyName={filters.company} vesselCount={3}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Report - Summary</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
              <span>Home</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-blue-600">Report summary</span>
            </div>
          </div>
        </div>

        {/* Top Stats Bar */}
        <div className="grid grid-cols-6 gap-4">
          {topStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-3 border-l-4 border-blue-500">
              <p className="text-xs text-gray-600">
                {stat.label}: <span className="font-bold text-gray-900">{stat.value}</span>
              </p>
              <p className="text-[10px] text-gray-500 mt-1">Last Data: {stat.lastData}</p>
            </div>
          ))}
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="grid grid-cols-7 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Company</label>
              <select 
                value={filters.company}
                onChange={(e) => setFilters({ ...filters, company: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Shipping Co</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Asset</label>
              <select 
                value={filters.asset}
                onChange={(e) => setFilters({ ...filters, asset: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>BS-2X1200</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Range Type</label>
              <select 
                value={filters.rangeType}
                onChange={(e) => setFilters({ ...filters, rangeType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Today</option>
                <option>Yesterday</option>
                <option>Last 7 Days</option>
                <option>Custom</option>
              </select>
            </div>
            
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-2">Range</label>
              <div className="flex space-x-2">
                <input 
                  type="text"
                  value={filters.startDate}
                  onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center text-gray-500">→</span>
                <input 
                  type="text"
                  value={filters.endDate}
                  onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Interval</label>
              <select 
                value={filters.interval}
                onChange={(e) => setFilters({ ...filters, interval: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Hourly</option>
                <option>Daily</option>
                <option>Weekly</option>
              </select>
            </div>
            
            <div className="flex items-end space-x-2">
              <button 
                onClick={handleApply}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors"
              >
                Apply
              </button>
              <button 
                onClick={handleDownload}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors"
              >
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Summary Metrics Cards */}
        <div className="grid grid-cols-4 gap-6">
          {summaryMetrics.map((metric, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-md p-6 border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-600 mb-3">{metric.label}</h3>
              <div className="flex items-end space-x-2">
                <span className="text-4xl font-bold text-gray-900">{metric.value}</span>
                <span className="text-lg text-gray-500 mb-1">{metric.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Engine & Fuel Consumption Details</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>{engineData.length} Records</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Unit
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Unit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {engineData.map((row, index) => (
                  <tr key={index} className={`hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{row.description}</td>
                    <td className={`px-6 py-4 text-sm text-right font-bold ${row.value === 'N/A' ? 'text-gray-400' : 'text-blue-600'}`}>
                      {row.value}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.unit}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{row.fuelDesc}</td>
                    <td className={`px-6 py-4 text-sm text-right font-bold ${row.fuelValue === 'N/A' ? 'text-gray-400' : 'text-green-600'}`}>
                      {row.fuelValue}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.fuelUnit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table Legend/Info */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">Report Information</p>
              <p>This summary report shows aggregated fuel consumption and engine performance data for the selected vessel and time period. Values marked as "N/A" indicate no data was recorded during this period.</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default ReportSummary
