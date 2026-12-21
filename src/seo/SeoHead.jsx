import PropTypes from "prop-types";
import { useLayoutEffect } from "react";
import { Helmet } from "react-helmet-async";
import { buildProgramMetadata, buildStaticMetadata, SITE_NAME } from "./metadata.js";

export function SeoHead({ meta, children }) {
  const { title, description, canonical, image, type, schema } = meta;
  const schemaJson = JSON.stringify(schema).replace(/</g, "\\u003c");

  // Helmet merges JSON-LD scripts by their content, not by id. Suspense can
  // briefly keep the prior route mounted while the new route commits.
  // Replace a single owned node instead of merging the graphs.
  useLayoutEffect(() => {
    const script = document.createElement("script");
    script.id = "lps-page-schema";
    script.type = "application/ld+json";
    script.textContent = schemaJson;
    const previous = document.getElementById(script.id);
    if (previous) previous.replaceWith(script);
    else document.head.appendChild(script);
    // Remove only this instance, never a later route's replacement node.
    return () => script.remove();
  }, [schemaJson]);

  return (
    <Helmet defer={false}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={canonical} />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {children}
    </Helmet>
  );
}

SeoHead.propTypes = {
  meta: PropTypes.shape({
    title: PropTypes.string.isRequired, description: PropTypes.string.isRequired,
    canonical: PropTypes.string.isRequired, image: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired, schema: PropTypes.object.isRequired,
  }).isRequired,
  children: PropTypes.node,
};

export function ProgramSeo({ program, slug }) {
  return <SeoHead meta={buildProgramMetadata(program, slug)} />;
}
ProgramSeo.propTypes = { program: PropTypes.string.isRequired, slug: PropTypes.string };

export function StaticSeo({ path }) {
  return <SeoHead meta={buildStaticMetadata(path)} />;
}
StaticSeo.propTypes = { path: PropTypes.string.isRequired };
