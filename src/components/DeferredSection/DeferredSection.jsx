import PropTypes from "prop-types";
import { Suspense } from "react";
import LazySection from "../LazySection/LazySection";

export default function DeferredSection({ children, minHeight = 350 }) {
  return (
    <LazySection minHeight={minHeight} rootMargin="300px 0px">
      <Suspense fallback={null}>{children}</Suspense>
    </LazySection>
  );
}

DeferredSection.propTypes = {
  children: PropTypes.node,
  minHeight: PropTypes.number,
};
