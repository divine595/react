import { useState } from 'react';
import './sidebar.css';

const Sidebar = ({ onNavigate, username, isAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  const navItems = [
    { name: 'Home', page: 'home' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' },
    { name: 'Team', page: 'team' },
    ...(isAdmin ? [{ name: 'Admin Dashboard', page: 'admin' }] : []),
    { name: 'Logout', page: 'logout' }
  ];

  return (
    <>
      <button className="hamburger" onClick={toggleSidebar}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        {username && <div className="user-info">Welcome, {username}</div>}
        <nav className="sidebar-nav">
          {navItems.map((item, index) => (
            <button key={index} onClick={() => handleNavClick(item.page)} className="nav-item">
              {item.name}
            </button>
          ))}
        </nav>
      </div>
      
      {isOpen && <div className="overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Sidebar;