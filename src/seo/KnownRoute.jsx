import PropTypes from "prop-types";
import { useLocation, useParams } from "react-router-dom";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage.jsx";
import { isKnownDynamicRoute } from "./route-validation.js";

export default function KnownRoute({ children }) {
  const { pathname } = useLocation();
  const { slug } = useParams();
  return isKnownDynamicRoute(pathname, slug) ? children : <NotFoundPage />;
}

KnownRoute.propTypes = {
  children: PropTypes.node.isRequired,
};
