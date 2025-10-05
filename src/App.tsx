import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Login from './pages/demo/auth/Login'
import ProductSelect from './pages/demo/product-select/ProductSelect'
import HomeDashboardMap from './pages/demo/dashboard/HomeDashboardMap'
import HomeVesselCondition from './pages/demo/dashboard/HomeVesselCondition'
import ReportSummary from './pages/demo/dashboard/ReportSummary'
import ReportLog from './pages/demo/dashboard/ReportLog'
import PlannedMaintenance from './pages/demo/dashboard/PlannedMaintenance'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/demo/login" element={<Login />} />
          <Route path="/demo/product-select" element={<ProductSelect />} />
          <Route path="/demo/dashboard/home" element={<HomeDashboardMap />} />
          <Route path="/demo/dashboard/vessel" element={<HomeVesselCondition />} />
          <Route path="/demo/dashboard/report-summary" element={<ReportSummary />} />
          <Route path="/demo/dashboard/report-log" element={<ReportLog />} />
          <Route path="/demo/dashboard/maintenance" element={<PlannedMaintenance />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
