import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

export default function LazySection({
  children,
  minHeight = 350,
  rootMargin = "300px 0px",
  section,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && typeof window.IntersectionObserver !== "function",
  );

  useEffect(() => {
    if (visible || !ref.current) return;
    let observer;

    try {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { rootMargin },
      );
      observer.observe(ref.current);
    } catch {
      // A missing or unusable observer must never leave content inaccessible.
      observer?.disconnect();
      setVisible(true);
    }

    return () => observer?.disconnect();
  }, [visible, rootMargin]);

  return (
    <div
      ref={ref}
      data-seo-section={section}
      data-seo-mode="media"
      data-seo-state={visible ? "mounted" : "pending"}
      style={!visible ? { minHeight } : undefined}>
      {visible ? children : null}
    </div>
  );
}

LazySection.propTypes = {
  children: PropTypes.node,
  minHeight: PropTypes.number,
  rootMargin: PropTypes.string,
  section: PropTypes.string,
};
