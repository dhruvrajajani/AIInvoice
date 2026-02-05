import React, { useState, useEffect } from "react";
import { appShellStyles } from "../assets/dummyStyles";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const AppShell = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem("sidebar_collapsed") === "true";
    } catch {
      return false;
    }
  });
  const [ismobile, setIsMobile] = useState(false);

  const toggleSidebar = () => {
    if (ismobile) {
      setMobileOpen((prev) => !prev);
      return;
    }
    setCollapsed((prev) => !prev);
  };

  // Check screen size for responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) setCollapsed(false);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("sidebar_collapsed", collapsed ? "true" : "false");
    } catch {
      return;
    }
  }, [collapsed]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className={appShellStyles.root}>
      <div className={appShellStyles.layout}>
        {/*Sider*/}
        <aside
          className={`${appShellStyles.sidebar} ${collapsed ? appShellStyles.sidebarCollapsed : appShellStyles.sidebarExpanded}`}
        >
          <div className={appShellStyles.sidebarGradient}></div>
          <div className={appShellStyles.sidebarContainer}>
            <div
              className={`${appShellStyles.logoContainer} ${collapsed ? appShellStyles.logoContainerCollapsed : ""}`}
            >
              <Link to="/" className={appShellStyles.logoLink}>
                <div className="relative">
                  <img
                    src={logo}
                    alt="Logo"
                    className={appShellStyles.logoImage}
                  />
                </div>
                <div className="absolute inset-0 rounded-lg blur-sm group-hover:blur-md transition-all duration-300" />
                {!collapsed && (
                  <div className={appShellStyles.logoTextContainer}>
                    <span className={appShellStyles.logoText}>AI-Billing</span>
                    <div className={appShellStyles.logoUnderline}></div>
                  </div>
                )}
              </Link>

              {!collapsed && (
                <button
                  onClick={toggleSidebar}
                  className={appShellStyles.collapseButton}
                ></button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
export default AppShell;
