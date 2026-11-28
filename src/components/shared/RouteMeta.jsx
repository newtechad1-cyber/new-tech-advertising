import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeoMetadata } from "@/config/seoMetadata";
import { NTA_SOCIAL_IMAGE_URL } from "@/config/brandAssets";
import { clearStalePageSchemas } from "@/lib/seoSchema";
import { installPublicIntentTracking, trackPublicPageView } from "@/lib/publicTracking";

function upsertMeta(name, content, isProperty = false) {
  if (!content) return;
  const attribute = isProperty ? "property" : "name";
  let element = document.head.querySelector('meta[' + attribute + '="' + name + '"]');
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
  element.setAttribute("data-route-meta", "true");
}

export default function RouteMeta() {
  const location = useLocation();
  const metadata = getSeoMetadata(location.pathname);

  useLayoutEffect(() => {
    clearStalePageSchemas(document, metadata.canonical);
    document.title = metadata.title;
    upsertMeta("description", metadata.description);
    // Defaults also cover public pages without a page-level SEOHead.
    upsertMeta("og:title", metadata.title, true);
    upsertMeta("og:description", metadata.description, true);
    upsertMeta("og:url", metadata.canonical, true);
    upsertMeta("og:image", NTA_SOCIAL_IMAGE_URL, true);
    upsertMeta("twitter:image", NTA_SOCIAL_IMAGE_URL);
    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:title", metadata.title);
    upsertMeta("twitter:description", metadata.description);
    upsertMeta(
      "robots",
      metadata.noIndex
        ? "noindex, nofollow"
        : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", metadata.canonical);
  }, [location.pathname, metadata.title, metadata.description, metadata.noIndex, metadata.canonical]);

  useEffect(() => {
    trackPublicPageView({
      navigationKey: location.key,
      pathname: location.pathname,
      title: metadata.title,
      noIndex: metadata.noIndex,
    });
  }, [location.key, location.pathname, location.search, metadata.title, metadata.noIndex]);

  useEffect(() => {
    if (metadata.noIndex) return undefined;
    return installPublicIntentTracking();
  }, [metadata.noIndex]);

  return null;
}
