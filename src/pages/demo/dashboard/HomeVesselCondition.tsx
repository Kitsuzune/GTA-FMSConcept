import { useState, useEffect } from 'react'
import DashboardLayout from './DashboardLayout'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const HomeVesselCondition = () => {
  const [gaugeData, setGaugeData] = useState({
    port: { current: 0, average: 0, fuel: 0 },
    starboard: { current: 0, average: 0, fuel: 0 }
  })

  // Mock data for vessel
  const vesselData = {
    name: 'BS - 2X1200',
    company: 'Shipping Co',
    position: [-3.2964, 122.2986], // Sulawesi coordinates
    lastUpdate: '06 Oct 2025, 02:16 WIB',
    latitude: '3° 17\' 47" S',
    longitude: '122° 17\' 55" E',
    speed: '0.01 Knot',
    distance: '0.06 °',
    engines: [
      {
        id: 'AE1',
        name: 'Main Engine 1',
        fuelConsumption: '0 L',
        runningHour: '00:00:00',
        temperature: '82°C',
        lastUpdate: '06 Oct 2025, 02:00'
      },
      {
        id: 'AE2',
        name: 'Main Engine 2',
        fuelConsumption: '11.33 L',
        runningHour: '02:16:00',
        temperature: '95°C',
        lastUpdate: '06 Oct 2025, 02:00'
      },
      {
        id: 'AE3',
        name: 'Auxiliary Engine',
        fuelConsumption: '0 L',
        runningHour: '00:00:00',
        temperature: '75°C',
        lastUpdate: '06 Oct 2025, 02:00'
      }
    ],
    sensors: [
      { name: 'Fuel Tank 1', value: '850 L', status: 'normal' },
      { name: 'Fuel Tank 2', value: '920 L', status: 'normal' },
      { name: 'Engine Oil Pressure', value: '4.2 Bar', status: 'normal' },
      { name: 'Coolant Temperature', value: '88°C', status: 'normal' },
      { name: 'Exhaust Gas Temp', value: '420°C', status: 'warning' }
    ]
  }

  // Simulate gauge animation
  useEffect(() => {
    const interval = setInterval(() => {
      setGaugeData({
        port: {
          current: Math.random() * 50,
          average: Math.random() * 100,
          fuel: Math.random() * 500
        },
        starboard: {
          current: Math.random() * 50,
          average: Math.random() * 100,
          fuel: Math.random() * 500
        }
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Calculate gauge percentage
  const getGaugePercentage = (value: number, max: number = 2000) => {
    return Math.min((value / max) * 100, 100)
  }

  // Get gauge color based on value
  const getGaugeColor = (percentage: number) => {
    if (percentage < 33) return '#22c55e' // green
    if (percentage < 66) return '#eab308' // yellow
    return '#ef4444' // red
  }

  const GaugeChart = ({ title, data, lastUpdate }: { title: string; data: any; lastUpdate: string }) => {
    const percentage = getGaugePercentage(data.average, 2000)
    const color = getGaugeColor(percentage)

    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <span className="text-xs text-gray-500">Last data: {lastUpdate}</span>
        </div>

        {/* Gauge Visualization */}
        <div className="relative w-full aspect-square max-w-xs mx-auto mb-6">
          <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="20"
            />
            {/* Progress circle - Green section */}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#22c55e"
              strokeWidth="20"
              strokeDasharray={`${Math.PI * 80 * 0.5} ${Math.PI * 160}`}
              strokeLinecap="round"
            />
            {/* Progress circle - Yellow section */}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#eab308"
              strokeWidth="20"
              strokeDasharray={`${Math.PI * 80 * 0.25} ${Math.PI * 160}`}
              strokeDashoffset={`${-Math.PI * 80 * 0.5}`}
              strokeLinecap="round"
            />
            {/* Progress circle - Red section */}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#ef4444"
              strokeWidth="20"
              strokeDasharray={`${Math.PI * 80 * 0.25} ${Math.PI * 160}`}
              strokeDashoffset={`${-Math.PI * 80 * 0.75}`}
              strokeLinecap="round"
            />
            {/* Current value indicator */}
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke={color}
              strokeWidth="24"
              strokeDasharray={`${(percentage / 100) * Math.PI * 160} ${Math.PI * 160}`}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">{Math.round(data.average)}</p>
              <p className="text-sm text-gray-600">AVG. RPM</p>
            </div>
          </div>
          {/* Scale labels */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="absolute left-0 text-xs font-medium text-gray-600">0</span>
            <span className="absolute top-0 text-xs font-medium text-gray-600">1000</span>
            <span className="absolute right-0 text-xs font-medium text-gray-600">2000</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-600 mb-1">Current Flow</p>
            <p className="text-lg font-bold text-gray-900">{data.current.toFixed(0)} <span className="text-sm font-normal">L/h</span></p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Average Flow</p>
            <p className="text-lg font-bold text-gray-900">{data.average.toFixed(0)} <span className="text-sm font-normal">L/h</span></p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Fuel Cons.</p>
            <p className="text-lg font-bold text-gray-900">{data.fuel.toFixed(0)} <span className="text-sm font-normal">L</span></p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout companyName={vesselData.company} vesselCount={3}>
      <div className="p-6 space-y-6">
        {/* Top Stats Bar */}
        <div className="grid grid-cols-6 gap-4">
          {[
            { label: 'Gateway', value: '100.00%', updated: '06/10/25, 02:00' },
            { label: 'GPS', value: '100.00%', updated: '06/10/25, 02:00' },
            { label: 'RPM', value: '100.00%', updated: '06/10/25, 02:00' },
            { label: 'Flowmeter', value: '100.02%', updated: '06/10/25, 02:00' },
            { label: 'AE', value: '100.00%', updated: '06/10/25, 02:00' },
            { label: 'Power', value: '100.00%', updated: '06/10/25, 02:00' }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-3 border-l-4 border-blue-500">
              <p className="text-xs text-gray-600 mb-1">{stat.label}: <span className="font-bold text-gray-900">{stat.value}</span></p>
              <p className="text-[10px] text-gray-500">Last Data: {stat.updated}</p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Section - Map and Filters */}
          <div className="col-span-8 space-y-6">
            {/* Filters */}
            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Company</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>{vesselData.company}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Asset</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>{vesselData.name}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Range Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Today</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Range</label>
                  <input type="text" value="06/10/2025 00:00" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" readOnly />
                </div>
                <div className="flex items-end">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden" style={{ height: '400px' }}>
              <MapContainer
                center={vesselData.position as [number, number]}
                zoom={8}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={vesselData.position as [number, number]}>
                  <Popup>
                    <div className="text-center">
                      <p className="font-bold text-sm">{vesselData.name}</p>
                      <p className="text-xs text-gray-600">Speed: {vesselData.speed}</p>
                      <p className="text-xs text-gray-600">{vesselData.lastUpdate}</p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>

            {/* Port and Starboard Gauges */}
            <div className="grid grid-cols-2 gap-6">
              <GaugeChart title="Port" data={gaugeData.port} lastUpdate="06 Oct 2025 02:00" />
              <GaugeChart title="Starboard" data={gaugeData.starboard} lastUpdate="06 Oct 2025 02:00" />
            </div>

            {/* RPM vs Fuel Chart */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">RPM vs Fuel Consumption vs Speed vs AE Running Time</h3>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium">Show Data Log</button>
                  <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium">Default</button>
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-4">Value of line chart with the dotted line is only estimated data because the data is not yet available</p>
              
              {/* Simple chart representation */}
              <div className="relative h-64 border border-gray-200 rounded-lg p-4">
                <div className="absolute inset-0 flex items-end justify-around p-4">
                  {[40, 65, 45, 80, 55, 70, 60, 85, 50, 75].map((height, i) => (
                    <div key={i} className="flex-1 mx-1">
                      <div
                        className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
                  <span>6</span>
                  <span>5</span>
                  <span>4</span>
                  <span>3</span>
                  <span>2</span>
                  <span>1</span>
                  <span>0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Vessel Info */}
          <div className="col-span-4 space-y-6">
            {/* Position Info */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Vessel Position</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Last Latitude</span>
                  <span className="font-mono font-bold">{vesselData.latitude}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Last Longitude</span>
                  <span className="font-mono font-bold">{vesselData.longitude}</span>
                </div>
                <div className="h-px bg-white opacity-20"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Time UTC</span>
                  <span className="font-bold">05 Oct 2025, 19:16 UTC</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Time Local</span>
                  <span className="font-bold">{vesselData.lastUpdate}</span>
                </div>
                <div className="h-px bg-white opacity-20"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Avg. Speed</span>
                  <span className="font-bold">{vesselData.speed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Total Distance</span>
                  <span className="font-bold">{vesselData.distance}</span>
                </div>
              </div>
            </div>

            {/* Engines Status */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Engine Status</h3>
              <div className="space-y-4">
                {vesselData.engines.map((engine) => (
                  <div key={engine.id} className="border-l-4 border-blue-500 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-900">{engine.id}</h4>
                      <span className="text-xs text-gray-500">Last data: {engine.lastUpdate}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600 text-xs mb-1">Fuel Consumption</p>
                        <p className="font-bold text-gray-900">{engine.fuelConsumption}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-xs mb-1">Running Hour</p>
                        <p className="font-bold text-gray-900">{engine.runningHour}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-600 text-xs mb-1">Exhaust Gas Temperature</p>
                        <div className="flex items-center space-x-2">
                          <p className="font-bold text-lg text-orange-600">{engine.temperature}</p>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            parseInt(engine.temperature) > 90 ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {parseInt(engine.temperature) > 90 ? 'Warning' : 'Normal'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Sensors */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Sensor Status</h3>
              <div className="space-y-3">
                {vesselData.sensors.map((sensor, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-700">{sensor.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-900">{sensor.value}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        sensor.status === 'normal' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default HomeVesselCondition