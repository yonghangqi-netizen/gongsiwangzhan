import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createBannerMap, fallbackBannerMap, readPublicJson } from "../services/publicApi.js";

const fallbackSettings = {
  siteName: "",
  companyName: "",
  logoUrl: "",
  siteDescription: "",
  footerText: "",
  copyrightText: "",
  icpText: "",
  contactPhone: "",
  contactEmail: "",
  contactAddress: "",
  contactPerson: "",
  contactWeChat: "",
  contactHours: "",
  seoTitle: "",
  seoKeywords: "",
  seoDescription: "",
  aboutKicker: "",
  aboutTitle: "",
  aboutIntro: "",
  aboutStats: [],
  aboutStrengths: [],
  aboutTeam: [],
  quickFacts: [],
  footerServices: [],
  contacts: []
};

const fallbackValue = {
  loading: false,
  navigationTree: [],
  siteSettings: fallbackSettings,
  bannerMap: fallbackBannerMap,
  homeSections: null
};

const SiteContentContext = createContext(fallbackValue);

export function SiteContentProvider({ children }) {
  const [state, setState] = useState({
    loading: true,
    navigationTree: [],
    siteSettings: fallbackSettings,
    bannerMap: fallbackBannerMap,
    homeSections: null
  });

  useEffect(() => {
    let active = true;

    async function load(showLoading = false) {
      if (showLoading) {
        setState((current) => ({
          ...current,
          loading: true
        }));
      }

      try {
        const [settingsResult, navigationResult, homeResult] = await Promise.allSettled([
          readPublicJson("/api/public/site-settings"),
          readPublicJson("/api/public/navigation"),
          readPublicJson("/api/public/home")
        ]);

        if (!active) {
          return;
        }

        setState({
          loading: false,
          siteSettings:
            settingsResult.status === "fulfilled" && settingsResult.value
              ? settingsResult.value
              : fallbackSettings,
          navigationTree:
            navigationResult.status === "fulfilled" && Array.isArray(navigationResult.value)
              ? navigationResult.value
              : [],
          bannerMap:
            homeResult.status === "fulfilled" && Array.isArray(homeResult.value?.banners)
              ? createBannerMap(homeResult.value.banners)
              : fallbackBannerMap,
          homeSections:
            homeResult.status === "fulfilled" && homeResult.value?.sections
              ? homeResult.value.sections
              : null
        });
      } catch {
        if (!active) {
          return;
        }

        setState({
          loading: false,
          navigationTree: [],
          siteSettings: fallbackSettings,
          bannerMap: fallbackBannerMap,
          homeSections: null
        });
      }
    }

    load();

    const reload = () => load();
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

  const value = useMemo(() => state, [state]);

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
