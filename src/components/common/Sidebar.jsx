import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Sprout, ShoppingBag, BarChart2, Settings } from 'lucide-react';
import WateringCanLogo from '../illustrations/WateringCanLogo';
import SidebarHill from '../illustrations/SidebarHill';

export default function Sidebar() {
  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/garden', label: 'Garden', icon: Sprout },
    { to: '/shop', label: 'Shop', icon: ShoppingBag },
    { to: '/stats', label: 'Stats', icon: BarChart2 },
    { to: '/settings', label: 'Settings', icon: Settings }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="little-bloom-sidebar">
        {/* Top Logo & App Title */}
        <div className="sidebar-brand">
          <div className="brand-logo-wrap">
            <WateringCanLogo className="brand-icon" />
          </div>
          <h1 className="brand-title">
            Little<br />Bloom <span className="brand-heart">♡</span>
          </h1>
        </div>

        {/* Navigation Items */}
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-nav-item ${isActive ? 'active' : ''}`
                }
                end={item.to === '/'}
              >
                <span className="nav-icon-wrap">
                  <Icon size={20} strokeWidth={2.2} />
                </span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Decorative Hill & Tagline */}
        <div className="sidebar-footer">
          <SidebarHill className="footer-hill" />
          <p className="footer-tagline">
            Small habits,<br />
            big changes <span className="footer-heart">♡</span>
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `mobile-nav-item ${isActive ? 'active' : ''}`
              }
              end={item.to === '/'}
            >
              <Icon size={22} strokeWidth={2.2} />
              <span className="mobile-nav-label">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
