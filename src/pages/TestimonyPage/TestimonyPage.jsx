import { StaticSeo } from "../../seo/SeoHead.jsx";
import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import TestimoniWa from "./Components/TestimoniWa/TestimoniWa";
import "./TestimonyPage.css";

const TestimonyPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  // Fragments never reach Nginx; maintain old shared gallery links in React.
  if (location.hash === "#success-story") {
    return <Navigate to="/success-stories-lps" replace />;
  }
  return (
    <div className="container-all">
      <StaticSeo path="/testimoni-lps" />
      <TestimoniWa />
      {/* <SuccessStory /> */}
    </div>
  );
};

export default TestimonyPage;
