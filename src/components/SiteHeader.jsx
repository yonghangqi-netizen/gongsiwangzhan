import { ChevronDown, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation, siteName } from "../data/siteData.js";

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const location = useLocation();

  const activePath = useMemo(() => {
    if (location.pathname === "/") return "/";
    return navigation.find((item) => item.path !== "/" && location.pathname.startsWith(item.path))
      ?.path;
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Link className="brand" to="/">
          <span className="brand-badge">VR</span>
          <span className="brand-wordmark">{siteName}</span>
        </Link>

        <nav className="desktop-nav">
          {navigation.map((item) => (
            <div
              className="nav-item-wrap"
              key={item.path}
              onMouseEnter={() => setDropdown(item.children ? item.path : null)}
              onMouseLeave={() => setDropdown(null)}
            >
              <NavLink
                className={`nav-link ${activePath === item.path ? "is-active" : ""}`}
                to={item.path}
              >
                <span>{item.label}</span>
                {item.children ? <ChevronDown size={16} /> : null}
              </NavLink>

              {item.children && dropdown === item.path ? (
                <div className="nav-dropdown">
                  {item.children.map((child) => (
                    <NavLink
                      className="nav-dropdown-link"
                      key={child.slug}
                      to={`${item.path}?category=${child.slug}`}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <button
          aria-label="切换导航"
          className="mobile-nav-toggle"
          onClick={() => setOpenMenu((current) => !current)}
          type="button"
        >
          {openMenu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {openMenu ? (
        <div className="mobile-nav-panel">
          <div className="shell mobile-nav-shell">
            {navigation.map((item) => (
              <div className="mobile-nav-group" key={item.path}>
                <NavLink
                  className={`mobile-nav-link ${activePath === item.path ? "is-active" : ""}`}
                  onClick={() => {
                    if (!item.children) {
                      setOpenMenu(false);
                    }
                  }}
                  to={item.path}
                >
                  {item.label}
                </NavLink>
                {item.children ? (
                  <div className="mobile-nav-children">
                    {item.children.map((child) => (
                      <NavLink
                        className="mobile-nav-child"
                        key={child.slug}
                        onClick={() => setOpenMenu(false)}
                        to={`${item.path}?category=${child.slug}`}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
