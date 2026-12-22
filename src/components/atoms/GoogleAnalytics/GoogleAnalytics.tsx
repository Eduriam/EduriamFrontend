import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import * as gtag from "./gtag";

export interface IGoogleAnalytics {}

const GoogleAnalytics: React.FC<IGoogleAnalytics> = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (
      !gtag.GA_TRACKING_ID ||
      document.getElementById("google_analytics_tag")
    ) {
      return;
    }

    const dataLayer = window.dataLayer ?? [];
    window.dataLayer = dataLayer;
    window.gtag = function () {
      // Google Tag Manager consumes the arguments object as a queued command.
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gtag.GA_TRACKING_ID, { send_page_view: false });

    const script = document.createElement("script");
    script.id = "google_analytics_tag";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`;
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (gtag.GA_TRACKING_ID && pathname) {
      gtag.pageview(pathname + search);
    }
  }, [pathname, search]);

  return null;
};

export default GoogleAnalytics;
