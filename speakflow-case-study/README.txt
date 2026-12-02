SpeakFlow case study (standalone)

1. Copy src/SpeakFlowCaseStudy.jsx into your src/ folder.
2. Copy public/speakflow/ into your public/ folder.
3. Make sure PiscesPortfolio.jsx has:  export function PiscesBackground(...)
4. Add one route to your App.jsx router:
     import SpeakFlowCaseStudy from "./SpeakFlowCaseStudy";
     const ROUTES = { ..., "#/speakflow": SpeakFlowCaseStudy };
5. On the landing page, the SpeakFlow card button:
     window.location.hash = "#/speakflow"
