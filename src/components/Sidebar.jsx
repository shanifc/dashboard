import { NavLink } from 'react-router-dom';
import {
  RiBarChart2Line,
  RiDashboardFill,
  RiGroupFill,
  RiShoppingBag3Fill,
  RiFileList3Line,
  RiSettings3Line,
  RiMenuFoldLine,
  RiMenuUnfoldLine,
} from 'react-icons/ri';
import '../styles/sidebar.css';

const navLinks = [
  { path: '/', label: 'Dashboard', icon: RiDashboardFill },
  { path: '/users', label: 'Users', icon: RiGroupFill },
  { path: '/products', label: 'Products', icon: RiShoppingBag3Fill },
  { path: '/orders', label: 'Orders', icon: RiFileList3Line },
  { path: '/analytics', label: 'Analytics', icon: RiBarChart2Line },
  { path: '/settings', label: 'Settings', icon: RiSettings3Line },
];

const Sidebar = ({ collapsed, onToggle }) => {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <RiDashboardFill />
          {!collapsed && <span>NovaDash</span>}
        </div>
        <button
          type="button"
          className="sidebar__collapse"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <RiMenuUnfoldLine /> : <RiMenuFoldLine />}
        </button>
      </div>
      <nav className="sidebar__nav">
        {navLinks.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'active' : ''} ${collapsed ? 'icon-only' : ''}`
            }
            end={path === '/'}
          >
            <Icon />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

