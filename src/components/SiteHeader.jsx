import { ChevronDown, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSiteContent } from "../context/SiteContentContext.jsx";

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const location = useLocation();
  const { navigationTree, siteSettings } = useSiteContent();

  const navigation = navigationTree?.length ? navigationTree : [];
  const brandName = siteSettings?.siteName || "Site";

  function hasChildren(item) {
    return Array.isArray(item?.children) && item.children.length > 0;
  }

  function shouldShowChildNavigation(item) {
    return hasChildren(item) && item.path !== "/vr-panorama";
  }

  function getChildPath(parent, child) {
    if (child.path) {
      return child.path;
    }

    return `${parent.path}?category=${child.slug}`;
  }

  const activePath = useMemo(() => {
    if (location.pathname === "/") return "/";
    return navigation.find((item) => item.path !== "/" && location.pathname.startsWith(item.path))
      ?.path;
  }, [location.pathname, navigation]);

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Link className="brand" to="/">
          {siteSettings?.logoUrl ? (
            <img alt={brandName} className="brand-logo" src={siteSettings.logoUrl} />
          ) : (
            <span className="brand-badge">VR</span>
          )}
          <span className="brand-wordmark">{brandName}</span>
        </Link>

        <nav className="desktop-nav">
          {navigation.map((item) => (
            <div
              className="nav-item-wrap"
              key={item.path}
              onMouseEnter={() => setDropdown(shouldShowChildNavigation(item) ? item.path : null)}
              onMouseLeave={() => setDropdown(null)}
            >
              <NavLink
                className={`nav-link ${activePath === item.path ? "is-active" : ""}`}
                to={item.path}
              >
                <span>{item.label}</span>
                {shouldShowChildNavigation(item) ? <ChevronDown size={16} /> : null}
              </NavLink>

              {shouldShowChildNavigation(item) && dropdown === item.path ? (
                <div className="nav-dropdown">
                  {item.children.map((child) => (
                    <NavLink
                      className="nav-dropdown-link"
                      key={child.slug}
                      to={getChildPath(item, child)}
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
                    if (!shouldShowChildNavigation(item)) {
                      setOpenMenu(false);
                    }
                  }}
                  to={item.path}
                >
                  {item.label}
                </NavLink>
                {shouldShowChildNavigation(item) ? (
                  <div className="mobile-nav-children">
                    {item.children.map((child) => (
                      <NavLink
                        className="mobile-nav-child"
                        key={child.slug}
                        onClick={() => setOpenMenu(false)}
                        to={getChildPath(item, child)}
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
