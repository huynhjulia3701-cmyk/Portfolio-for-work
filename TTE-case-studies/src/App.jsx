import React, { useEffect, useState } from "react";
import Portfolio from "./PiscesPortfolio";
import CineplexCaseStudy from "./CineplexCaseStudy";
import TteCaseStudy from "./TteCaseStudy";

// Tiny hash router. Add a project: import it, then add one line to ROUTES.
const ROUTES = {
  "#/cineplex": CineplexCaseStudy,
  "#/tte": TteCaseStudy,
};

export default function App() {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash);
      if (ROUTES[window.location.hash]) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // coming back from a case study: scroll to the section named in the hash (e.g. #work)
  useEffect(() => {
    if (!ROUTES[route] && route.length > 1) {
      const t = setTimeout(() => document.getElementById(route.slice(1))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
  }, [route]);

  const Page = ROUTES[route] || Portfolio;
  return <Page />;
}
