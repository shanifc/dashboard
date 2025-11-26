import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import './styles/darkmode.css';
import './styles/dashboard.css';
import './styles/sidebar.css';
import './styles/navbar.css';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

  return (
    <BrowserRouter>
      <div className={`app-shell ${isDark ? 'theme-dark' : 'theme-light'}`}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
        <div className={`layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Navbar onToggleTheme={toggleTheme} isDark={isDark} />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users" element={<Users />} />
              <Route path="/products" element={<Products />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
