import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, LineChart } from 'lucide-react';
import { StudyProvider } from './context/StudyContext';
import Dashboard from './pages/Dashboard';
import Planner from './pages/Planner';
import Progress from './pages/Progress';

export default function App() {
  return (
    <StudyProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
          {/* Sidebar Navigation */}
          <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-blue-600 mb-8">Study Planner and Tracker</h1>
            <nav className="flex flex-col gap-2">
              <NavLink to="/" className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                <LayoutDashboard size={20} /> Dashboard
              </NavLink>
              <NavLink to="/planner" className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                <CalendarDays size={20} /> Planner
              </NavLink>
              <NavLink to="/progress" className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                <LineChart size={20} /> Progress
              </NavLink>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-5xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/planner" element={<Planner />} />
                <Route path="/progress" element={<Progress />} />
              </Routes>
            </div>
          </main>
        </div>
      </BrowserRouter>
    </StudyProvider>
  );
}