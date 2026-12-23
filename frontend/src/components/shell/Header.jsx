
import { useState } from "react";
import {
  Bell,
  Search,
  Menu,
  ChevronDown,
} from "lucide-react";

function Header({
  userName = "Aman Shukla",
  userRole = "Administrator",
  onSearch = () => {},
  onMenuClick = () => {},
  onLogout = () => {},
}) {
  const [searchText, setSearchText] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchText(value);
    onSearch(value);
  };

  return (
    <header className="topbar">
      <button
        className="mobile-menu"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={21} />
      </button>

      <div className="company-brand">
        <span>Vexil</span> Infotech
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search vendors, PO, invoices..."
            value={searchText}
            onChange={handleSearch}
            aria-label="Global search"
          />
        </div>

        <div className="notification-wrap">
          <button
            className="icon-button"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            aria-label="Notifications"
          >
            <Bell size={20} />
            <i />
          </button>

          {showNotifications && (
            <div className="notification-popover">
              <strong>Notifications</strong>
              <p>12 invoices are waiting for approval.</p>
              <p>3 vendor queries need attention.</p>
            </div>
          )}
        </div>

        
        <div className="profile-wrap">
        <button
            className={`top-profile ${showProfile ? "profile-active" : ""}`}
            onClick={() => {
            setShowProfile(!showProfile);
            setShowNotifications(false);
            }}
            aria-expanded={showProfile}
            aria-label="Open profile menu"
        >
            <div className="profile-avatar">
            {userName
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>

            <div className="profile-info">
            <strong>{userName}</strong>
            <small>{userRole}</small>
            </div>

            <ChevronDown
            size={17}
            className={showProfile ? "chevron-rotated" : ""}
            />
        </button>

        {showProfile && (
            <div className="profile-dropdown">
            <div className="dropdown-user">
                <div className="profile-avatar">
                {userName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                <div>
                <strong>{userName}</strong>
                <small>{userRole}</small>
                </div>
            </div>

            <div className="dropdown-divider" />

            <div className="dropdown-account">
                <span>Account</span>
                <strong>{userRole}</strong>
            </div>
            <button type="button" className="profile-logout" onClick={onLogout}>Sign out</button>
            </div>
        )}
        </div>

      </div>
    </header>
  );
}

export default Header;
