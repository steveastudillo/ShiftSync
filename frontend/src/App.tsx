import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Home from './pages/Home'
import Employees from './pages/Employees'
import Schedule from './pages/Schedule'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">

        <Sidebar />

        <div className="min-w-0 flex-1">
          <Header />

          <main className="p-6">
            <Routes>
              <Route path="/" element={<Home />} />

              <Route
                path="/employees"
                element={<Employees />}
              />

              <Route
                path="/schedule"
                element={<Schedule />}
              />

              <Route
                path="*"
                element={<Navigate to="/" replace />}
              />
            </Routes>
          </main>
        </div>

      </div>
    </BrowserRouter>
  )
}