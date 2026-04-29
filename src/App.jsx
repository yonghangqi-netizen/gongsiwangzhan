import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AdminApp from "./admin/AdminApp.jsx";
import { SiteContentProvider, useSiteContent } from "./context/SiteContentContext.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import DigitalTwinDetailPage from "./pages/DigitalTwinDetailPage.jsx";
import DigitalTwinPage from "./pages/DigitalTwinPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NewsDetailPage from "./pages/NewsDetailPage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import VrPanoramaPage from "./pages/VrPanoramaPage.jsx";

function ensureMetaTag(selector, attribute, value) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }

  return element;
}

function getPageTitle(pathname) {
  if (pathname === "/") {
    return "";
  }

  if (pathname.startsWith("/vr-panorama")) {
    return "VR 全景";
  }

  if (pathname.startsWith("/digital-twin")) {
    return pathname.includes("/", 1) ? "项目案例详情" : "项目案例";
  }

  if (pathname.startsWith("/news")) {
    return pathname.includes("/", 1) ? "新闻详情" : "新闻资讯";
  }

  if (pathname.startsWith("/about")) {
    return "关于我们";
  }

  return "页面";
}

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.search]);

  return null;
}

function SiteMetaSync() {
  const location = useLocation();
  const { siteSettings } = useSiteContent();

  useEffect(() => {
    const siteName = siteSettings?.siteName || "站点";
    const pageTitle = getPageTitle(location.pathname);
    const baseTitle = siteSettings?.seoTitle || siteName;

    document.title = location.pathname.startsWith("/admin")
      ? `${siteName} CMS`
      : pageTitle
        ? `${pageTitle} | ${siteName}`
        : baseTitle;

    const descriptionMeta = ensureMetaTag('meta[name="description"]', "name", "description");
    const keywordsMeta = ensureMetaTag('meta[name="keywords"]', "name", "keywords");

    descriptionMeta.setAttribute("content", siteSettings?.seoDescription || siteSettings?.siteDescription || "");
    keywordsMeta.setAttribute("content", siteSettings?.seoKeywords || "");
  }, [location.pathname, siteSettings]);

  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <SiteMetaSync />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/vr-panorama" element={<VrPanoramaPage />} />
        <Route path="/digital-twin" element={<DigitalTwinPage />} />
        <Route path="/digital-twin/:id" element={<DigitalTwinDetailPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <AppRoutes />
    </SiteContentProvider>
  );
}
