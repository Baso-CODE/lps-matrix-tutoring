import PropTypes from "prop-types";
import { Suspense } from "react";
import LazySection from "../LazySection/LazySection";

// Only optional, media-heavy sections wait for the viewport.
// Indexable program content mounts after route load, even without scrolling.
export default function DeferredSection({
  children,
  minHeight = 350,
  defer = false,
  section,
}) {
  const content = (
    <Suspense
      fallback={
        <div
          data-seo-placeholder=""
          style={{ minHeight }}
          aria-hidden="true"
        />
      }>
      {children}
    </Suspense>
  );

  if (defer) {
    return (
      <LazySection minHeight={minHeight} rootMargin="300px 0px" section={section}>
        {content}
      </LazySection>
    );
  }

  return (
    <div data-seo-section={section} data-seo-mode="content">
      {content}
    </div>
  );
}

DeferredSection.propTypes = {
  children: PropTypes.node,
  minHeight: PropTypes.number,
  defer: PropTypes.bool,
  section: PropTypes.string,
};
