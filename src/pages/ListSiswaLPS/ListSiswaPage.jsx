import { StaticSeo } from "../../seo/SeoHead.jsx";
import AllAlumniLpsImage from "./AllAlumniLps/AllAlumniLpsImage";
import ListSiswaLPS from "./ListSiswaLPS";

const ListSiswaPage = () => {
  return (
    <div className="container-all">
      <StaticSeo path="/list-siswa-lps" />
      <AllAlumniLpsImage />
      <ListSiswaLPS />
    </div>
  );
};

export default ListSiswaPage;
