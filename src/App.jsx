import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { resetState } from './store'
import Layout from './components/Layout'
import ManagePage from './pages/ManagePage'
import AnalyticsPage from './pages/AnalyticsPage'
import ClicksNewPage from './pages/ClicksNewPage'
import PromosNewPage from './pages/PromosNewPage'

export default function App() {
  useEffect(() => {
    const handler = (e) => {
      if (e.shiftKey && e.key === 'R') {
        if (window.confirm('Reset all prototype data?')) {
          resetState()
          window.location.href = '/manage'
        }
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  return (
    <div elv="">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/manage" element={<ManagePage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/clicks/new" element={<ClicksNewPage />} />
          <Route path="/promos/new" element={<PromosNewPage />} />
          <Route path="*" element={<Navigate to="/manage" replace />} />
        </Route>
      </Routes>
    </div>
  )
}
