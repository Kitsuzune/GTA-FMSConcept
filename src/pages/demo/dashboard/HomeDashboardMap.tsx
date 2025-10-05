import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import DashboardLayout from './DashboardLayout'

// Fix Leaflet default marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom ship icons
const createShipIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-ship-marker',
    html: `
      <div style="position: relative;">
        <div style="width: 32px; height: 32px; background: ${color}; border: 3px solid white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
            <path d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z"/>
          </svg>
        </div>
        ${color === '#10b981' ? '<div style="position: absolute; top: 0; left: 0; width: 32px; height: 32px; background: rgba(16, 185, 129, 0.3); border-radius: 50%; animation: pulse 2s infinite;"></div>' : ''}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}

// Component to handle map centering
function MapController({ center }: { center: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, map.getZoom())
  }, [center, map])
  return null
}

const HomeDashboardMap = () => {
  const navigate = useNavigate()
  const [selectedVessel, setSelectedVessel] = useState<string | null>('BS-ZX1200')
  const [mapCenter, setMapCenter] = useState<[number, number]>([-3.296389, 122.298611])

  // Mock vessel data with actual coordinates
  const vessels = [
    {
      id: 'BS-ZX1200',
      name: 'BS - ZX1200',
      engine: 'Online',
      engineStatus: 'OFF',
      latitude: '3° 17\' 47" S',
      longitude: '122° 17\' 55" E',
      latLng: [-3.296389, 122.298611] as [number, number],
      altitude: '14.16',
      speed: '0.01 Knot',
      lastUpdate: '06 Oct 2025, 01:48'
    },
    {
      id: 'F810',
      name: 'F810 Test',
      engine: 'Online',
      engineStatus: 'ON',
      latitude: '1° 5\' 31" S',
      longitude: '117° 19\' 30" E',
      latLng: [-1.091944, 117.325] as [number, number],
      altitude: '17.87',
      speed: '0.26 Knot',
      lastUpdate: '06 Oct 2025, 01:47'
    },
  ]

  const selectedVesselData = vessels.find(v => v.id === selectedVessel)

  // Update map center when vessel is selected
  useEffect(() => {
    if (selectedVesselData) {
      setMapCenter(selectedVesselData.latLng)
    }
  }, [selectedVessel, selectedVesselData])

  return (
    <DashboardLayout companyName="Shipping Co" vesselCount={vessels.length}>
      <div className="h-full flex">
        {/* Left Sidebar - Vessel List */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Company Info</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Group</span>
                <span className="text-gray-900 font-medium">PT Maju Mundur</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Company PIC</span>
                <span className="text-gray-900 font-medium">User Development</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Company PIC Phone</span>
                <span className="text-gray-900 font-medium">083621732812</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Company Phone</span>
                <span className="text-gray-900 font-medium">31273891273</span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">Total Asset ({vessels.length})</h3>
              <label className="flex items-center text-xs text-gray-600">
                <input type="checkbox" className="mr-2" defaultChecked />
                Show All
              </label>
            </div>

            <div className="space-y-3">
              {vessels.map((vessel) => (
                <div
                  key={vessel.id}
                  onClick={() => setSelectedVessel(vessel.id)}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    selectedVessel === vessel.id
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={selectedVessel === vessel.id}
                        onChange={() => setSelectedVessel(vessel.id)}
                        className="mt-0.5"
                      />
                      <div>
                        <p className="text-sm font-bold text-gray-900">{vessel.name}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-600">Vessel</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            vessel.engine === 'Online' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {vessel.engine}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-600">Engine</span>
                      <p className={`font-medium ${vessel.engineStatus === 'ON' ? 'text-green-600' : 'text-red-600'}`}>
                        {vessel.engineStatus}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Speed</span>
                      <p className="font-medium text-gray-900">{vessel.speed}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <span className="text-gray-600">Latitude</span>
                      <p className="font-medium text-gray-900">{vessel.latitude}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Longitude</span>
                      <p className="font-medium text-gray-900">{vessel.longitude}</p>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-1.5 rounded transition-colors"
                    >
                      View Report
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate('/demo/dashboard/vessel')
                      }}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium py-1.5 rounded transition-colors"
                    >
                      Dashboard
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Map */}
        <div className="flex-1 relative">
          {/* Leaflet Map */}
          <MapContainer
            center={mapCenter}
            zoom={7}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <MapController center={mapCenter} />
            
            {/* Tile Layer - OpenStreetMap */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Vessel Markers */}
            {vessels.map((vessel) => (
              <Marker
                key={vessel.id}
                position={vessel.latLng}
                icon={createShipIcon(vessel.engineStatus === 'ON' ? '#10b981' : '#3b82f6')}
                eventHandlers={{
                  click: () => {
                    setSelectedVessel(vessel.id)
                    setMapCenter(vessel.latLng)
                  },
                }}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold text-sm mb-2">{vessel.name}</h3>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`font-medium ${vessel.engineStatus === 'ON' ? 'text-green-600' : 'text-red-600'}`}>
                          Engine {vessel.engineStatus}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Speed:</span>
                        <span className="font-medium">{vessel.speed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Altitude:</span>
                        <span className="font-medium">{vessel.altitude}</span>
                      </div>
                      <div className="text-[10px] text-gray-500 mt-2">
                        Last update: {vessel.lastUpdate}
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Coordinates Display */}
          <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-md z-[1000]">
            <p className="text-xs font-mono text-gray-700">
              {selectedVesselData ? `${selectedVesselData.latitude}, ${selectedVesselData.longitude}` : '0° 0\' 0" N, 0° 0\' 0" E'}
            </p>
          </div>

          {/* Map Settings Button */}
          <div className="absolute bottom-4 right-4 z-[1000]">
            <button className="bg-white hover:bg-gray-100 px-4 py-2 rounded-lg shadow-md text-sm font-medium text-gray-700 transition-colors">
              Map Settings
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default HomeDashboardMap