import { Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Analyze } from './pages/Analyze'
import { History } from './pages/History'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Analyze />} />
        <Route path="history" element={<History />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
