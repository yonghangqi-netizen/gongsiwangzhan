import { useEffect, useMemo, useState } from "react";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AdminLayout from "./components/AdminLayout.jsx";
import { adminTheme } from "./theme.js";
import {
  ADMIN_SESSION_EVENT,
  clearAdminSession,
  fetchAdminProfile,
  getAdminSession
} from "./services/adminApi.js";
import { readPublicJson } from "../services/publicApi.js";
import BannerManagerPage from "./pages/BannerManagerPage.jsx";
import ContentManagerPage from "./pages/ContentManagerPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NavigationManagerPage from "./pages/NavigationManagerPage.jsx";
import SiteSettingsPage from "./pages/SiteSettingsPage.jsx";
import TemplateManagerPage from "./pages/TemplateManagerPage.jsx";

export default function AdminApp() {
  const location = useLocation();
  const [session, setSession] = useState(() => getAdminSession());
  const [authReady, setAuthReady] = useState(() => !getAdminSession().token);
  const [siteSettings, setSiteSettings] = useState({
    siteName: "站点",
    companyName: "",
    logoUrl: ""
  });

  useEffect(() => {
    const sync = () => setSession(getAdminSession());
    window.addEventListener("storage", sync);
    window.addEventListener(ADMIN_SESSION_EVENT, sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(ADMIN_SESSION_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function verifySession() {
      if (!session.token) {
        if (active) {
          setAuthReady(true);
        }
        return;
      }

      setAuthReady(false);

      try {
        const nextSession = await fetchAdminProfile();

        if (!active) {
          return;
        }

        setSession(nextSession);
      } catch {
        if (!active) {
          return;
        }

        setSession(getAdminSession());
      } finally {
        if (active) {
          setAuthReady(true);
        }
      }
    }

    verifySession();

    return () => {
      active = false;
    };
  }, [session.token]);

  useEffect(() => {
    let active = true;

    async function loadSiteSettings() {
      try {
        const data = await readPublicJson("/api/public/site-settings");

        if (active && data) {
          setSiteSettings({
            siteName: data.siteName || "站点",
            companyName: data.companyName || "",
            logoUrl: data.logoUrl || ""
          });
        }
      } catch {
        if (active) {
          setSiteSettings({
            siteName: "站点",
            companyName: "",
            logoUrl: ""
          });
        }
      }
    }

    loadSiteSettings();

    const reload = () => loadSiteSettings();
    const syncByStorage = (event) => {
      if (event.key === "vr_digital_site_settings_updated_at") {
        reload();
      }
    };

    window.addEventListener("site-settings-updated", reload);
    window.addEventListener("storage", syncByStorage);

    return () => {
      active = false;
      window.removeEventListener("site-settings-updated", reload);
      window.removeEventListener("storage", syncByStorage);
    };
  }, []);

  useEffect(() => {
    document.body.classList.add("admin-route");
    return () => document.body.classList.remove("admin-route");
  }, []);

  const isAuthenticated = useMemo(() => Boolean(session.token), [session.token]);

  function handleLogin(nextSession) {
    setSession(nextSession);
  }

  function handleLogout() {
    clearAdminSession();
    setSession({ token: "", user: null });
  }

  if (!authReady) {
    return (
      <MantineProvider defaultColorScheme="light" theme={adminTheme}>
        <div className="admin-login-shell">
          <div className="admin-login-grid">
            <div className="admin-login-copy">
              正在验证登录状态…
            </div>
          </div>
        </div>
      </MantineProvider>
    );
  }

  if (!isAuthenticated && location.pathname !== "/admin/login") {
    return <Navigate replace to="/admin/login" />;
  }

  if (isAuthenticated && location.pathname === "/admin/login") {
    return <Navigate replace to="/admin/dashboard" />;
  }

  return (
    <MantineProvider defaultColorScheme="light" theme={adminTheme}>
      <Notifications position="top-right" />
      <Routes>
        <Route path="login" element={<LoginPage onLogin={handleLogin} siteSettings={siteSettings} />} />
        <Route element={<AdminLayout onLogout={handleLogout} siteSettings={siteSettings} user={session.user} />}>
          <Route index element={<Navigate replace to="dashboard" />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="navigation" element={<NavigationManagerPage />} />
          <Route path="templates" element={<TemplateManagerPage />} />
          <Route path="banners" element={<BannerManagerPage />} />
          <Route path="content" element={<ContentManagerPage />} />
          <Route path="settings" element={<SiteSettingsPage />} />
        </Route>
      </Routes>
    </MantineProvider>
  );
}
