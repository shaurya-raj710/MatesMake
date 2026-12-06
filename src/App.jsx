import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SettingsProvider } from './context/SettingsContext'
import { TeamsProvider } from './context/TeamsContext'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import ExploreProjects from './pages/ExploreProjects'
import FindTeammates from './pages/FindTeammates'
import Home from './pages/Home'
import MyRequests from './pages/MyRequests'
import MyTeams from './pages/MyTeams'
import Profile from './pages/Profile'
import ProjectDetails from './pages/ProjectDetails'
import Settings from './pages/Settings'
import TeamDetails from './pages/TeamDetails'

export default function App() {
  return (
    <SettingsProvider>
      <TeamsProvider>
        <BrowserRouter>
          <Routes>
            {/* Existing MatesMake Landing Page */}
            <Route path="/" element={<Home />} />

            {/* Application routes sharing Sidebar + Topbar via AppLayout */}
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="projects" element={<ExploreProjects />} />
              <Route path="projects/:id" element={<ProjectDetails />} />
              <Route path="teammates" element={<FindTeammates />} />
              <Route path="requests" element={<MyRequests />} />
              <Route path="teams" element={<MyTeams />} />
              <Route path="teams/:id" element={<TeamDetails />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TeamsProvider>
    </SettingsProvider>
  )
}
