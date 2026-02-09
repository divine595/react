import './Header.css';

const Header = ({ username, currentPage }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <h1>React Isimbi</h1>
        </div>
        <div className="header-info">
          <span className="current-page">{currentPage}</span>
          <span className="user-greeting">Hello, {username}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;