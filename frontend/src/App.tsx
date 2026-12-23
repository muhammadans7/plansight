import { Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { AnalysisDetail } from './pages/AnalysisDetail'
import { Analyze } from './pages/Analyze'
import { History } from './pages/History'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Analyze />} />
        <Route path="history" element={<History />} />
        <Route path="analyses/:id" element={<AnalysisDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
