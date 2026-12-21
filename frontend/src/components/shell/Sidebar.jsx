
import { useState } from "react";
import {
  LifeBuoy,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  staffNavigation,
  vendorNavigation,
} from "../../data/navigation";

function Sidebar({
  mode = "staff",
  isOpen = false,
  collapsed = false,
  activeItem = "Dashboard",
  onNavigate = () => {},
  onToggleCollapse = () => {},
  user = {
    name: "Aman Shukla",
    role: "Administrator",
  },
  onClose = () => {},
}) {
  const [openSection, setOpenSection] = useState(null);

  const isVendor = mode === "vendor";

  // Mobile open hone par sidebar automatically expanded rahega
  const isCollapsed = collapsed && !isOpen;

  const navigation = isVendor
    ? vendorNavigation
    : staffNavigation;

  // Group modules by section
  const groupedNavigation = navigation.reduce((groups, item) => {
    const section = item.section || "Other";

    if (!groups[section]) {
      groups[section] = [];
    }

    groups[section].push(item);

    return groups;
  }, {});

  // Navigate to selected module
  const handleNavigate = (item) => {
    onNavigate(item);
    setOpenSection(null);
    onClose();
  };

  return (
    <aside
      className={`sidebar ${isOpen ? "sidebar-open" : ""} ${
        isCollapsed ? "collapsed" : ""
      }`}
    >
      {/* Brand */}
      <div className="brand">
        <div className="brand-icon">VP</div>

        {!isCollapsed && (
          <div className="brand-text">
            <strong>Vendor Portal</strong>
            <small>Business Workspace</small>
          </div>
        )}

        {/* Desktop Collapse Button */}
        <button
          className="sidebar-collapse-toggle"
          onClick={onToggleCollapse}
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>

        {/* Mobile Close Button */}
        <button
          className="mobile-close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={19} />
        </button>
      </div>

      {/* Navigation */}
      <div className="sidebar-navigation">
        {Object.entries(groupedNavigation).map(
          ([section, items]) => {
            const SectionIcon = items[0].icon;

            const sectionIsActive = items.some(
              (item) => item.name === activeItem
            );

            const sectionIsOpen = openSection === section;

            return (
              <div
                className={`nav-section ${
                  isCollapsed ? "nav-section-collapsed" : ""
                }`}
                key={section}
              >
                {/* Expanded Navigation */}
                {!isCollapsed && (
                  <>
                    <div className="nav-heading">
                      {section}
                    </div>

                    <nav className="nav-list">
                      {items.map((item) => {
                        const Icon = item.icon;

                        return (
                          <button
                            key={item.path}
                            className={`nav-item ${
                              activeItem === item.name ? "active" : ""
                            }`}
                            onClick={() => handleNavigate(item)}
                          >
                            <Icon size={19} />

                            <span>{item.name}</span>

                            {item.count && (
                              <b className="nav-count">
                                {item.count}
                              </b>
                            )}
                          </button>
                        );
                      })}
                    </nav>
                  </>
                )}

                {/* Collapsed Navigation */}
                {isCollapsed && (
                  <>
                    <button
                      className={`nav-group-trigger ${
                        sectionIsActive ? "active" : ""
                      } ${sectionIsOpen ? "open" : ""}`}
                      onClick={() =>
                        setOpenSection(
                          sectionIsOpen ? null : section
                        )
                      }
                      title={section}
                      aria-label={section}
                      aria-expanded={sectionIsOpen}
                    >
                      <SectionIcon size={21} />
                    </button>

                    {/* Right Side Flyout */}
                    {sectionIsOpen && (
                      <div className="nav-flyout">
                        <div className="nav-flyout-heading">
                          {section}
                        </div>

                        <div className="nav-flyout-list">
                          {items.map((item) => {
                            const Icon = item.icon;

                            return (
                              <button
                                key={item.path}
                                className={`nav-flyout-item ${
                                  activeItem === item.name
                                    ? "active"
                                    : ""
                                }`}
                                onClick={() => handleNavigate(item)}
                              >
                                <Icon size={17} />

                                <span>{item.name}</span>

                                {item.count && (
                                  <b className="nav-count">
                                    {item.count}
                                  </b>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          }
        )}
      </div>

      {/* Bottom Section */}
      <div className="sidebar-bottom">
        <div className="help-card">
          <LifeBuoy size={21} />

          {!isCollapsed && (
            <div>
              <strong>Need Help?</strong>
              <small>Contact support team</small>
            </div>
          )}
        </div>

        <div className="sidebar-user">
          <div className="avatar">
            {user.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>

          {!isCollapsed && (
            <div>
              <strong>{user.name}</strong>
              <small>{user.role}</small>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
