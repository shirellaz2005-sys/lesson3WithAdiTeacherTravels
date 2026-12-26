
import { Routes, Route } from 'react-router'
import Layout from './layouts/Layout'
import HomePage from './pages/Homepage'
import SitesListPage from './pages/SitesListPage'
import SiteDetailPage from './pages/SiteDetailPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="sites" element={<SitesListPage />} />
        <Route path="sites/:id" element={<SiteDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}