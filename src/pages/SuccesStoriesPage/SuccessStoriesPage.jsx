import { StaticSeo } from "../../seo/SeoHead.jsx";
import SuccessStory from "../TestimonyPage/Components/SuccessStory/SuccessStory";

const SuccessStoriesPage = () => {
  return (
    <div className="container-all">
      <StaticSeo path="/success-stories-lps" />
      <SuccessStory />
    </div>
  );
};

export default SuccessStoriesPage;
