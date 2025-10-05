import type { ReactNode } from 'react'
import DashboardSidebar from '../../../component/demo/DashboardSidebar'
import DashboardNavbar from '../../../component/demo/DashboardNavbar'

interface DashboardLayoutProps {
  children: ReactNode
  companyName?: string
  vesselCount?: number
}

const DashboardLayout = ({ children, companyName, vesselCount }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content - No margin, sidebar handles its own positioning */}
      <div className="flex-1">
        {/* Navbar */}
        <DashboardNavbar companyName={companyName} vesselCount={vesselCount} />

        {/* Page Content */}
        <main className="h-[calc(100vh-65px)] overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
