import { useState } from 'react'
import DashboardLayout from './DashboardLayout'

type TicketStatus = 'open' | 'in-progress' | 'scheduled' | 'completed' | 'closed'
type TicketPriority = 'low' | 'medium' | 'high' | 'critical'

interface MaintenanceTicket {
  id: string
  title: string
  description: string
  vessel: string
  component: string
  priority: TicketPriority
  status: TicketStatus
  createdBy: string
  createdAt: string
  assignedTo?: string
  scheduledDate?: string
  responses: TicketResponse[]
}

interface TicketResponse {
  id: string
  author: string
  role: 'user' | 'engineer'
  message: string
  timestamp: string
}

const PlannedMaintenance = () => {
  const [activeTab, setActiveTab] = useState<'tickets' | 'schedule'>('tickets')
  const [selectedTicket, setSelectedTicket] = useState<MaintenanceTicket | null>(null)
  const [showNewTicketModal, setShowNewTicketModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState<TicketStatus | 'all'>('all')

  // Sample tickets data
  const [tickets] = useState<MaintenanceTicket[]>([
    {
      id: 'TKT-001',
      title: 'Port Engine Unusual Vibration',
      description: 'Port engine experiencing unusual vibration at high RPM (above 60). Need immediate inspection.',
      vessel: 'BS-2X1200',
      component: 'Port Main Engine',
      priority: 'high',
      status: 'in-progress',
      createdBy: 'Captain John Doe',
      createdAt: '2025-10-05 14:30:00',
      assignedTo: 'Engineer Mike Smith',
      responses: [
        {
          id: 'R1',
          author: 'Engineer Mike Smith',
          role: 'engineer',
          message: 'Ticket received. Will inspect the engine mounting and alignment. Scheduled for tomorrow morning.',
          timestamp: '2025-10-05 15:00:00'
        }
      ]
    },
    {
      id: 'TKT-002',
      title: 'Fuel Flow Meter Calibration',
      description: 'Starboard fuel flow meter showing inconsistent readings. Requires calibration.',
      vessel: 'BS-2X1200',
      component: 'Starboard Flowmeter',
      priority: 'medium',
      status: 'scheduled',
      createdBy: 'Chief Engineer Tom Wilson',
      createdAt: '2025-10-04 09:15:00',
      assignedTo: 'Engineer Sarah Lee',
      scheduledDate: '2025-10-08 10:00:00',
      responses: [
        {
          id: 'R2',
          author: 'Engineer Sarah Lee',
          role: 'engineer',
          message: 'Calibration scheduled for Oct 8th, 10:00 AM. Will bring calibration equipment.',
          timestamp: '2025-10-04 11:30:00'
        },
        {
          id: 'R3',
          author: 'Chief Engineer Tom Wilson',
          role: 'user',
          message: 'Acknowledged. Please prepare full diagnostic report after calibration.',
          timestamp: '2025-10-04 13:00:00'
        }
      ]
    },
    {
      id: 'TKT-003',
      title: 'AE2 Oil Filter Replacement',
      description: 'Auxiliary Engine 2 oil filter needs replacement. Running hours: 500h.',
      vessel: 'BS-2X1200',
      component: 'AE2 - Auxiliary Engine',
      priority: 'low',
      status: 'open',
      createdBy: 'First Engineer Alex Brown',
      createdAt: '2025-10-06 08:00:00',
      responses: []
    },
    {
      id: 'TKT-004',
      title: 'Critical: Exhaust Gas Temperature Spike',
      description: 'Port engine exhaust gas temperature reached 450°C. Immediate attention required!',
      vessel: 'BS-2X1200',
      component: 'Port Engine EGT Sensor',
      priority: 'critical',
      status: 'in-progress',
      createdBy: 'Captain John Doe',
      createdAt: '2025-10-06 06:30:00',
      assignedTo: 'Engineer Mike Smith',
      responses: [
        {
          id: 'R4',
          author: 'Engineer Mike Smith',
          role: 'engineer',
          message: 'Emergency response initiated. Checking fuel injection system and turbocharger. Engine RPM reduced to 40%.',
          timestamp: '2025-10-06 06:45:00'
        }
      ]
    },
    {
      id: 'TKT-005',
      title: 'Monthly Preventive Maintenance - October',
      description: 'Routine monthly maintenance check for all engines and fuel systems.',
      vessel: 'BS-2X1200',
      component: 'All Systems',
      priority: 'medium',
      status: 'scheduled',
      createdBy: 'System Auto',
      createdAt: '2025-10-01 00:00:00',
      assignedTo: 'Maintenance Team',
      scheduledDate: '2025-10-15 08:00:00',
      responses: []
    }
  ])

  const getPriorityColor = (priority: TicketPriority) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'low': return 'bg-green-100 text-green-800 border-green-300'
    }
  }

  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800'
      case 'in-progress': return 'bg-purple-100 text-purple-800'
      case 'scheduled': return 'bg-cyan-100 text-cyan-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredTickets = filterStatus === 'all' 
    ? tickets 
    : tickets.filter(t => t.status === filterStatus)

  return (
    <DashboardLayout companyName="Shipping Co" vesselCount={3}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Planned Maintenance System</h1>
            <p className="text-sm text-gray-600 mt-1">Manage maintenance tickets and schedules</p>
          </div>
          <button
            onClick={() => setShowNewTicketModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Ticket
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white shadow-lg">
            <div className="text-3xl font-bold">{tickets.filter(t => t.status === 'open').length}</div>
            <div className="text-sm opacity-90 mt-1">Open Tickets</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white shadow-lg">
            <div className="text-3xl font-bold">{tickets.filter(t => t.status === 'in-progress').length}</div>
            <div className="text-sm opacity-90 mt-1">In Progress</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg p-4 text-white shadow-lg">
            <div className="text-3xl font-bold">{tickets.filter(t => t.status === 'scheduled').length}</div>
            <div className="text-sm opacity-90 mt-1">Scheduled</div>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-4 text-white shadow-lg">
            <div className="text-3xl font-bold">{tickets.filter(t => t.priority === 'critical' || t.priority === 'high').length}</div>
            <div className="text-sm opacity-90 mt-1">High Priority</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white shadow-lg">
            <div className="text-3xl font-bold">{tickets.filter(t => t.status === 'completed').length}</div>
            <div className="text-sm opacity-90 mt-1">Completed</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'tickets'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Tickets
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'schedule'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Maintenance Schedule
          </button>
        </div>

        {/* Tickets View */}
        {activeTab === 'tickets' && (
          <div className="grid grid-cols-3 gap-6">
            {/* Tickets List */}
            <div className="col-span-2">
              {/* Filter */}
              <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700">Filter:</span>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as TicketStatus | 'all')}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="completed">Completed</option>
                    <option value="closed">Closed</option>
                  </select>
                  <div className="ml-auto text-sm text-gray-600">
                    {filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>

              {/* Tickets */}
              <div className="space-y-3">
                {filteredTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`bg-white rounded-lg p-4 shadow-sm cursor-pointer transition-all hover:shadow-md ${
                      selectedTicket?.id === ticket.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-gray-500">{ticket.id}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(ticket.priority)} border`}>
                            {ticket.priority.toUpperCase()}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(ticket.status)}`}>
                            {ticket.status.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900">{ticket.title}</h3>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{ticket.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-4">
                        <span>🚢 {ticket.vessel}</span>
                        <span>⚙️ {ticket.component}</span>
                      </div>
                      <span>{new Date(ticket.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ticket Detail */}
            <div className="col-span-1">
              {selectedTicket ? (
                <div className="bg-white rounded-lg shadow-sm overflow-hidden sticky top-6">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
                    <div className="text-sm font-mono mb-1">{selectedTicket.id}</div>
                    <h3 className="font-bold text-lg">{selectedTicket.title}</h3>
                    <div className="flex gap-2 mt-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(selectedTicket.priority)} border`}>
                        {selectedTicket.priority.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedTicket.status)}`}>
                        {selectedTicket.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-4 space-y-3 border-b border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Description</div>
                      <p className="text-sm text-gray-900">{selectedTicket.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Vessel</div>
                        <div className="text-sm font-medium text-gray-900">{selectedTicket.vessel}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Component</div>
                        <div className="text-sm font-medium text-gray-900">{selectedTicket.component}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Created By</div>
                      <div className="text-sm font-medium text-gray-900">{selectedTicket.createdBy}</div>
                      <div className="text-xs text-gray-500">{new Date(selectedTicket.createdAt).toLocaleString()}</div>
                    </div>
                    {selectedTicket.assignedTo && (
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Assigned To</div>
                        <div className="text-sm font-medium text-blue-600">{selectedTicket.assignedTo}</div>
                      </div>
                    )}
                    {selectedTicket.scheduledDate && (
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Scheduled Date</div>
                        <div className="text-sm font-medium text-green-600">{new Date(selectedTicket.scheduledDate).toLocaleString()}</div>
                      </div>
                    )}
                  </div>

                  {/* Responses */}
                  <div className="p-4">
                    <h4 className="font-semibold text-sm text-gray-900 mb-3">Responses ({selectedTicket.responses.length})</h4>
                    {selectedTicket.responses.length > 0 ? (
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {selectedTicket.responses.map((response) => (
                          <div
                            key={response.id}
                            className={`p-3 rounded-lg ${
                              response.role === 'engineer'
                                ? 'bg-blue-50 border border-blue-200'
                                : 'bg-gray-50 border border-gray-200'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className={`text-xs font-semibold ${
                                response.role === 'engineer' ? 'text-blue-700' : 'text-gray-700'
                              }`}>
                                {response.author}
                              </span>
                              <span className="text-xs text-gray-500">{new Date(response.timestamp).toLocaleString()}</span>
                            </div>
                            <p className="text-sm text-gray-800">{response.message}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-gray-400 text-sm">
                        No responses yet
                      </div>
                    )}

                    {/* Add Response */}
                    <div className="mt-4">
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        rows={3}
                        placeholder="Add a response..."
                      ></textarea>
                      <button className="w-full mt-2 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                        Send Response
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="text-gray-500">Select a ticket to view details</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Schedule View */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Upcoming Maintenance Schedule</h2>
            <div className="space-y-4">
              {tickets
                .filter(t => t.status === 'scheduled' && t.scheduledDate)
                .sort((a, b) => new Date(a.scheduledDate!).getTime() - new Date(b.scheduledDate!).getTime())
                .map((ticket) => (
                  <div key={ticket.id} className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-shrink-0 w-20 text-center">
                      <div className="bg-blue-600 text-white rounded-lg p-2">
                        <div className="text-2xl font-bold">{new Date(ticket.scheduledDate!).getDate()}</div>
                        <div className="text-xs">{new Date(ticket.scheduledDate!).toLocaleString('default', { month: 'short' })}</div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(ticket.scheduledDate!).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-gray-500">{ticket.id}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(ticket.priority)} border`}>
                          {ticket.priority.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900">{ticket.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{ticket.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>🚢 {ticket.vessel}</span>
                        <span>⚙️ {ticket.component}</span>
                        {ticket.assignedTo && <span>👤 {ticket.assignedTo}</span>}
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors">
                        Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* New Ticket Modal */}
        {showNewTicketModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white flex items-center justify-between">
                <h2 className="text-xl font-bold">Create New Ticket</h2>
                <button onClick={() => setShowNewTicketModal(false)} className="text-white hover:text-gray-200">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Brief description of the issue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={4}
                    placeholder="Detailed description of the issue..."
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vessel *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>BS-2X1200</option>
                      <option>MV-Ocean Star</option>
                      <option>MV-Sea Pride</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Component *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Port Main Engine</option>
                      <option>Starboard Main Engine</option>
                      <option>AE1 - Auxiliary Engine</option>
                      <option>AE2 - Auxiliary Engine</option>
                      <option>AE3 - Auxiliary Engine</option>
                      <option>Port Flowmeter</option>
                      <option>Starboard Flowmeter</option>
                      <option>Fuel Tank System</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
                  <div className="flex gap-2">
                    {(['low', 'medium', 'high', 'critical'] as TicketPriority[]).map((priority) => (
                      <button
                        key={priority}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium border-2 transition-all ${getPriorityColor(priority)}`}
                      >
                        {priority.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowNewTicketModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setShowNewTicketModal(false)
                      // Add ticket creation logic here
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Ticket
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default PlannedMaintenance
