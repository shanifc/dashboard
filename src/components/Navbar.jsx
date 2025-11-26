import { useState } from 'react';
import {
  RiSearchLine,
  RiNotification3Line,
  RiArrowDownSLine,
  RiSunFill,
  RiMoonFill,
} from 'react-icons/ri';
import '../styles/navbar.css';

const Navbar = ({ onToggleTheme, isDark }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <form
        className="navbar__search"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <RiSearchLine />
        <input type="search" placeholder="Search anything..." />
      </form>
      <div className="navbar__actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        >
          {isDark ? <RiSunFill /> : <RiMoonFill />}
        </button>
        <button type="button" className="icon-btn" aria-label="Notifications">
          <RiNotification3Line />
          <span className="dot" />
        </button>
        <div className="navbar__profile">
          <img src="https://i.pravatar.cc/40?img=32" alt="Profile avatar" />
          <span>Alex Morgan</span>
          <button
            type="button"
            className="icon-btn caret"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <RiArrowDownSLine />
          </button>
          {isOpen && (
            <div className="navbar__dropdown">
              <button type="button">View profile</button>
              <button type="button">Account settings</button>
              <button type="button">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

