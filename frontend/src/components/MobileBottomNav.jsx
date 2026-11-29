
import { useEffect, useState } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';

import {
  FiHome,
  FiCompass,
  FiSearch,
  FiFileText,
  FiMenu,
  FiX,
  FiImage,
  FiBookmark,
  FiInfo,
  FiHeart,
  FiEdit3,
  FiLogIn,
  FiUserPlus,
} from 'react-icons/fi';

import '../css/MobileBottomNav.css';

const mainNavigation = [
  { label: 'Home', icon: FiHome, path: '/' },
  { label: 'Explore', icon: FiCompass, path: '/explore' },
  { label: 'Search', icon: FiSearch, path: '/search' },
  { label: 'Blogs', icon: FiFileText, path: '/blogs' },
];

const moreNavigation = [
  { label: 'Media Gallery', icon: FiImage, path: '/media' },
  { label: 'Bookmarks', icon: FiBookmark, path: '/bookmarks' },
  { label: 'About KCA', icon: FiInfo, path: '/about' },
  { label: 'Donate', icon: FiHeart, path: '/donate' },
  { label: 'Contribute / Write', icon: FiEdit3, path: '/contribute' },
];

function MobileBottomNav() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMoreOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = isMoreOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMoreOpen]);

  return (
    <>
      {isMoreOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setIsMoreOpen(false)}
        />
      )}

      <section
        className={`mobile-more-menu ${isMoreOpen ? 'open' : ''}`}
        aria-hidden={!isMoreOpen}
      >
        <div className="mobile-menu-handle" />

        <div className="mobile-menu-heading">
          <div>
            <span>EXPLORE MORE</span>
            <h3>Your KCA space</h3>
          </div>

          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setIsMoreOpen(false)}
            aria-label="Close menu"
          >
            <FiX />
          </button>
        </div>

        <nav className="mobile-more-links">
          {moreNavigation.map(({ label, icon: Icon, path }) => (
            <Link
              to={path}
              key={path}
              className={`mobile-more-link ${
                location.pathname === path ? 'active' : ''
              }`}
            >
              <span className="mobile-more-icon">
                <Icon />
              </span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="mobile-menu-account">
          <Link to="/login">
            <FiLogIn />
            Sign in
          </Link>

          <Link to="/register">
            <FiUserPlus />
            Create account
          </Link>
        </div>

        <div className="mobile-menu-footer">
          <strong>Kenya Correspondents Association</strong>
          <p>Independent voices. Stronger journalism.</p>
          <span>© 2026 KCA</span>
        </div>
      </section>

      <nav className="mobile-bottom-nav">
        {mainNavigation.map(({ label, icon: Icon, path }) => (
          <NavLink
            to={path}
            key={path}
            end={path === '/'}
            className={({ isActive }) =>
              `mobile-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}

        <button
          type="button"
          className={`mobile-nav-item ${isMoreOpen ? 'active' : ''}`}
          onClick={() => setIsMoreOpen(!isMoreOpen)}
          aria-expanded={isMoreOpen}
          aria-label="More navigation options"
        >
          {isMoreOpen ? <FiX /> : <FiMenu />}
          <span>More</span>
        </button>
      </nav>
    </>
  );
}

export default MobileBottomNav;
