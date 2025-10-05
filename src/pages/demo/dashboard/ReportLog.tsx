import { useState } from 'react'
import DashboardLayout from './DashboardLayout'

interface LogData {
  dateTime: string
  coordinate: string
  heading: string
  speed: string
  cruise: string
  // PORT
  portRpm: string
  portRunHours: string
  portFuelCons: string
  portVolumeIn: string
  portFlowIn: string
  portVolumeOut: string
  portFlowOut: string
  portTempIn: string
  portTempOut: string
  portDensityIn: string
  portDensityOut: string
  // STARBOARD
  stbdRpm: string
  stbdRunHours: string
  stbdFuelCons: string
  stbdVolumeIn: string
  stbdFlowIn: string
  stbdVolumeOut: string
  stbdFlowOut: string
  stbdTempIn: string
  stbdTempOut: string
  stbdDensityIn: string
  stbdDensityOut: string
  // ME & AE
  meFuelCons: string
  ae1RunHours: string
  ae1FuelCons: string
  ae2RunHours: string
  ae2FuelCons: string
  ae3RunHours: string
  ae3FuelCons: string
  totalFuelCons: string
}

const ReportLog = () => {
  const [selectedCompany] = useState('Shipping Co')
  const [selectedAsset] = useState('BS-2X1200')
  const [rangeType] = useState('Custom')
  const [startDate] = useState('06/10/2025 00:00')
  const [endDate] = useState('06/10/2025 23:59')
  const [interval] = useState('Hourly')

  // Sample data - 24 hours of data
  const logData: LogData[] = [
    {
      dateTime: '06 Oct 2025, 00:00:00',
      coordinate: "3° 17' 47'' S, 122° 17' 54'' E",
      heading: '3.47 °',
      speed: '0.01',
      cruise: '0.01',
      portRpm: '0.00',
      portRunHours: '00:00:00',
      portFuelCons: '0.00',
      portVolumeIn: '268238.81',
      portFlowIn: '0.00',
      portVolumeOut: '0.00',
      portFlowOut: '0.00',
      portTempIn: '31.81',
      portTempOut: '0.00',
      portDensityIn: '0.84',
      portDensityOut: '0.00',
      stbdRpm: '0.00',
      stbdRunHours: '00:00:00',
      stbdFuelCons: '0.00',
      stbdVolumeIn: '250695.02',
      stbdFlowIn: '0.00',
      stbdVolumeOut: '0.00',
      stbdFlowOut: '0.00',
      stbdTempIn: '31.62',
      stbdTempOut: '0.00',
      stbdDensityIn: '0.84',
      stbdDensityOut: '0.00',
      meFuelCons: '0.00',
      ae1RunHours: '00:00:00',
      ae1FuelCons: '0.00',
      ae2RunHours: '01:00:00',
      ae2FuelCons: '5.00',
      ae3RunHours: '00:00:00',
      ae3FuelCons: '0.00',
      totalFuelCons: '5.00'
    },
    {
      dateTime: '06 Oct 2025, 01:00:00',
      coordinate: "3° 17' 47'' S, 122° 17' 54'' E",
      heading: '3.75 °',
      speed: '0.01',
      cruise: '0.01',
      portRpm: '0.00',
      portRunHours: '00:00:00',
      portFuelCons: '0.00',
      portVolumeIn: '268238.81',
      portFlowIn: '0.00',
      portVolumeOut: '0.00',
      portFlowOut: '0.00',
      portTempIn: '31.42',
      portTempOut: '0.00',
      portDensityIn: '0.84',
      portDensityOut: '0.00',
      stbdRpm: '0.00',
      stbdRunHours: '00:00:00',
      stbdFuelCons: '0.00',
      stbdVolumeIn: '250695.02',
      stbdFlowIn: '0.00',
      stbdVolumeOut: '0.00',
      stbdFlowOut: '0.00',
      stbdTempIn: '31.24',
      stbdTempOut: '0.00',
      stbdDensityIn: '0.84',
      stbdDensityOut: '0.00',
      meFuelCons: '0.00',
      ae1RunHours: '00:00:00',
      ae1FuelCons: '0.00',
      ae2RunHours: '01:00:00',
      ae2FuelCons: '5.00',
      ae3RunHours: '00:00:00',
      ae3FuelCons: '0.00',
      totalFuelCons: '5.00'
    },
    {
      dateTime: '06 Oct 2025, 02:00:00',
      coordinate: "3° 17' 48'' S, 122° 17' 55'' E",
      heading: '3.52 °',
      speed: '0.01',
      cruise: '0.01',
      portRpm: '0.00',
      portRunHours: '00:00:00',
      portFuelCons: '0.00',
      portVolumeIn: '268238.81',
      portFlowIn: '0.00',
      portVolumeOut: '0.00',
      portFlowOut: '0.00',
      portTempIn: '31.33',
      portTempOut: '0.00',
      portDensityIn: '0.84',
      portDensityOut: '0.00',
      stbdRpm: '0.00',
      stbdRunHours: '00:00:00',
      stbdFuelCons: '0.00',
      stbdVolumeIn: '250695.02',
      stbdFlowIn: '0.00',
      stbdVolumeOut: '0.00',
      stbdFlowOut: '0.00',
      stbdTempIn: '31.18',
      stbdTempOut: '0.00',
      stbdDensityIn: '0.84',
      stbdDensityOut: '0.00',
      meFuelCons: '0.00',
      ae1RunHours: '00:00:00',
      ae1FuelCons: '0.00',
      ae2RunHours: '01:00:00',
      ae2FuelCons: '5.00',
      ae3RunHours: '00:00:00',
      ae3FuelCons: '0.00',
      totalFuelCons: '5.00'
    },
    {
      dateTime: '06 Oct 2025, 03:00:00',
      coordinate: "3° 17' 49'' S, 122° 17' 56'' E",
      heading: '3.68 °',
      speed: '0.01',
      cruise: '0.01',
      portRpm: '0.00',
      portRunHours: '00:00:00',
      portFuelCons: '0.00',
      portVolumeIn: '268238.81',
      portFlowIn: '0.00',
      portVolumeOut: '0.00',
      portFlowOut: '0.00',
      portTempIn: '31.25',
      portTempOut: '0.00',
      portDensityIn: '0.84',
      portDensityOut: '0.00',
      stbdRpm: '0.00',
      stbdRunHours: '00:00:00',
      stbdFuelCons: '0.00',
      stbdVolumeIn: '250695.02',
      stbdFlowIn: '0.00',
      stbdVolumeOut: '0.00',
      stbdFlowOut: '0.00',
      stbdTempIn: '31.12',
      stbdTempOut: '0.00',
      stbdDensityIn: '0.84',
      stbdDensityOut: '0.00',
      meFuelCons: '0.00',
      ae1RunHours: '00:00:00',
      ae1FuelCons: '0.00',
      ae2RunHours: '01:00:00',
      ae2FuelCons: '5.00',
      ae3RunHours: '00:00:00',
      ae3FuelCons: '0.00',
      totalFuelCons: '5.00'
    },
    {
      dateTime: '06 Oct 2025, 04:00:00',
      coordinate: "3° 17' 50'' S, 122° 17' 57'' E",
      heading: '3.89 °',
      speed: '0.02',
      cruise: '0.02',
      portRpm: '45.00',
      portRunHours: '01:00:00',
      portFuelCons: '12.50',
      portVolumeIn: '268251.31',
      portFlowIn: '12.50',
      portVolumeOut: '0.00',
      portFlowOut: '0.00',
      portTempIn: '31.67',
      portTempOut: '0.00',
      portDensityIn: '0.84',
      portDensityOut: '0.00',
      stbdRpm: '45.00',
      stbdRunHours: '01:00:00',
      stbdFuelCons: '12.50',
      stbdVolumeIn: '250707.52',
      stbdFlowIn: '12.50',
      stbdVolumeOut: '0.00',
      stbdFlowOut: '0.00',
      stbdTempIn: '31.48',
      stbdTempOut: '0.00',
      stbdDensityIn: '0.84',
      stbdDensityOut: '0.00',
      meFuelCons: '25.00',
      ae1RunHours: '00:00:00',
      ae1FuelCons: '0.00',
      ae2RunHours: '01:00:00',
      ae2FuelCons: '5.00',
      ae3RunHours: '00:00:00',
      ae3FuelCons: '0.00',
      totalFuelCons: '30.00'
    }
  ]

  return (
    <DashboardLayout companyName="Shipping Co" vesselCount={3}>
      <div className="p-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <span>Home</span>
          <span>→</span>
          <span className="text-blue-600">Report data log</span>
        </div>

        {/* Top Stats Bar */}
        <div className="grid grid-cols-6 gap-4 mb-6">
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">Gateway: 9.70%</div>
            <div className="text-xs text-gray-400">Last Data: 06/10/25, 02:00</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">GPS: 13.04%</div>
            <div className="text-xs text-gray-400">Last Data: 06/10/25, 02:00</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">RPM: 13.04%</div>
            <div className="text-xs text-gray-400">Last Data: 06/10/25, 02:00</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">Flowmeter: 13.04%</div>
            <div className="text-xs text-gray-400">Last Data: 06/10/25, 02:00</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">AE: 13.04%</div>
            <div className="text-xs text-gray-400">Last Data: 06/10/25, 02:00</div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 mb-1">Power: 8.70%</div>
            <div className="text-xs text-gray-400">Last Data: 06/10/25, 02:00</div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <div className="grid grid-cols-7 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
              <input
                type="text"
                value={selectedCompany}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Asset</label>
              <input
                type="text"
                value={selectedAsset}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Range Type</label>
              <input
                type="text"
                value={rangeType}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Range</label>
              <input
                type="text"
                value={startDate}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">&nbsp;</label>
              <input
                type="text"
                value={endDate}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interval</label>
              <input
                type="text"
                value={interval}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Apply
              </button>
              <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                Download
              </button>
            </div>
          </div>
        </div>

        {/* General Summary */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">General Summary</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Total Cruise</div>
              <div className="text-2xl font-bold text-gray-900">0.01 <span className="text-sm font-normal text-gray-500">NM</span></div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Average Speed</div>
              <div className="text-2xl font-bold text-gray-900">0.01 <span className="text-sm font-normal text-gray-500">KNOT</span></div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">Distance</div>
              <div className="text-2xl font-bold text-gray-900">0.00 <span className="text-sm font-normal text-gray-500">NM</span></div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-lg shadow-sm">

          {/* Show/Hide Column Button */}
          <div className="p-4 border-b border-gray-200">
            <div className="mt-2 text-xs text-gray-500">
              Distance Unit : <span className="font-medium">NM</span> &nbsp;&nbsp; Speed Unit : <span className="font-medium">KNOT</span>
            </div>
          </div>

          {/* Data Table - Scrollable */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <th rowSpan={2} className="px-3 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300 sticky left-0 bg-gray-50 z-10 min-w-[180px]">
                    Date & Time
                  </th>
                  <th rowSpan={2} className="px-3 py-3 text-left font-semibold text-gray-700 border-b border-r border-gray-300 min-w-[180px]">
                    Coordinate
                  </th>
                  <th rowSpan={2} className="px-3 py-3 text-center font-semibold text-gray-700 border-b border-r border-gray-300 min-w-[100px]">
                    Heading
                  </th>
                  <th rowSpan={2} className="px-3 py-3 text-center font-semibold text-gray-700 border-b border-r border-gray-300 min-w-[100px]">
                    Speed<br/>(KNOT)
                  </th>
                  <th rowSpan={2} className="px-3 py-3 text-center font-semibold text-gray-700 border-b border-r border-gray-300 min-w-[100px]">
                    Cruise<br/>(NM)
                  </th>
                  <th colSpan={11} className="px-3 py-2 text-center font-semibold text-gray-700 border-b border-r border-gray-300 bg-blue-100">
                    PORT
                  </th>
                  <th colSpan={11} className="px-3 py-2 text-center font-semibold text-gray-700 border-b border-r border-gray-300 bg-green-100">
                    STARBOARD
                  </th>
                  <th rowSpan={2} className="px-3 py-3 text-center font-semibold text-gray-700 border-b border-r border-gray-300 min-w-[100px] bg-yellow-50">
                    ME Fuel Cons.<br/>(Liter)
                  </th>
                  <th colSpan={2} className="px-3 py-2 text-center font-semibold text-gray-700 border-b border-r border-gray-300 bg-purple-100">
                    AE1
                  </th>
                  <th colSpan={2} className="px-3 py-2 text-center font-semibold text-gray-700 border-b border-r border-gray-300 bg-purple-100">
                    AE2
                  </th>
                  <th colSpan={2} className="px-3 py-2 text-center font-semibold text-gray-700 border-b border-r border-gray-300 bg-purple-100">
                    AE3
                  </th>
                  <th rowSpan={2} className="px-3 py-3 text-center font-semibold text-gray-700 border-b border-gray-300 min-w-[120px] bg-red-50">
                    Total Fuel Cons.<br/>(Liter)
                  </th>
                </tr>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                  {/* PORT sub-headers */}
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[90px]">RPM<br/>(RPM)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Run. Hours<br/>(hh:mm:ss)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Fuel Cons.<br/>(Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[120px]">Volume Total<br/>In (Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">IN Flow<br/>(L/h)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[120px]">Volume Total<br/>Out (Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">OUT Flow<br/>(L/h)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">IN Temp.<br/>(°C)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">OUT Temp.<br/>(°C)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">IN Density<br/>(g/m³)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">OUT Density<br/>(g/m³)</th>
                  
                  {/* STARBOARD sub-headers */}
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[90px]">RPM<br/>(RPM)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Run. Hours<br/>(hh:mm:ss)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Fuel Cons.<br/>(Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[120px]">Volume Total<br/>In (Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">IN Flow<br/>(L/h)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[120px]">Volume Total<br/>Out (Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">OUT Flow<br/>(L/h)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">IN Temp.<br/>(°C)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">OUT Temp.<br/>(°C)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">IN Density<br/>(g/m³)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">OUT Density<br/>(g/m³)</th>
                  
                  {/* AE sub-headers */}
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Run. Hour<br/>(hh:mm:ss)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Fuel Cons.<br/>(Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Run. Hour<br/>(hh:mm:ss)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Fuel Cons.<br/>(Liter)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-r border-gray-300 min-w-[100px]">Run. Hour<br/>(hh:mm:ss)</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-600 border-b border-gray-300 min-w-[100px]">Fuel Cons.<br/>(Liter)</th>
                </tr>
              </thead>
              <tbody>
                {logData.map((row, index) => (
                  <tr key={index} className={`hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-3 py-3 text-sm border-b border-r border-gray-200 sticky left-0 bg-inherit z-10">{row.dateTime}</td>
                    <td className="px-3 py-3 text-sm border-b border-r border-gray-200">{row.coordinate}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-blue-600 font-medium">{row.heading}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-blue-600 font-medium">{row.speed}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-blue-600 font-medium">{row.cruise}</td>
                    
                    {/* PORT data */}
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-purple-600 font-medium">{row.portRpm}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portRunHours}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-green-600 font-medium">{row.portFuelCons}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portVolumeIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portFlowIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portVolumeOut}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portFlowOut}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-orange-600">{row.portTempIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portTempOut}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portDensityIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.portDensityOut}</td>
                    
                    {/* STARBOARD data */}
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-purple-600 font-medium">{row.stbdRpm}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdRunHours}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-green-600 font-medium">{row.stbdFuelCons}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdVolumeIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdFlowIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdVolumeOut}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdFlowOut}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-orange-600">{row.stbdTempIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdTempOut}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdDensityIn}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.stbdDensityOut}</td>
                    
                    {/* ME & AE data */}
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-green-600 font-medium bg-yellow-50">{row.meFuelCons}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.ae1RunHours}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-green-600 font-medium">{row.ae1FuelCons}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.ae2RunHours}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-green-600 font-medium">{row.ae2FuelCons}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-r border-gray-200 text-gray-700">{row.ae3RunHours}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-gray-200 text-green-600 font-medium">{row.ae3FuelCons}</td>
                    <td className="px-3 py-3 text-sm text-center border-b border-gray-200 text-red-600 font-bold bg-red-50">{row.totalFuelCons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {logData.length} records
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default ReportLog
