import React, { useEffect, useState } from "react";
import Portfolio from "../../Portfolio.jsx";
import CineplexCaseStudy from "./CineplexCaseStudy";
import TteCaseStudy from "../../TTE-case-studies/src/TteCaseStudy.jsx";
import FocuffsProject from "../../Google-Focuffs-CaseStudy-v3/src/pages/FocuffsProject.jsx";
import ParcheesiCaseStudy from "../../Parcheesi-CaseStudy/src/pages/ParcheesiCaseStudy.jsx";
import VerifaiCaseStudy from "../../VERIFAI-CaseStudy/src/pages/VerifaiCaseStudy.jsx";
import SpeakFlowCaseStudy from "../../SpeakFlow-CaseStudy/src/pages/SpeakFlowCaseStudy.jsx";
import JoyfulStepsCaseStudy from "../../Joyful-Steps-CaseStudy/src/pages/JoyfulStepsCaseStudy.jsx";

const CASE_STUDIES = {
  "#/cineplex": CineplexCaseStudy,
  "#/tte": TteCaseStudy,
  "#/focuffs": FocuffsProject,
  "#/parcheesi": ParcheesiCaseStudy,
  "#/verifai": VerifaiCaseStudy,
  "#/speakflow": SpeakFlowCaseStudy,
  "#/joyful-steps": JoyfulStepsCaseStudy,
};

export default function App() {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash);
      if (CASE_STUDIES[window.location.hash]) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // coming back from the case study: scroll to the section named in the hash (e.g. #work)
  useEffect(() => {
    if (!CASE_STUDIES[route] && route.length > 1) {
      const t = setTimeout(() => document.getElementById(route.slice(1))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
  }, [route]);

  const Page = CASE_STUDIES[route] || Portfolio;
  return <Page />;
}
