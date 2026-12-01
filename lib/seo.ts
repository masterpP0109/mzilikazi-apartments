import type { Metadata } from "next";
import { SITE_OG_IMAGE, SITE_NAME, SITE_URL } from "./constants";

export interface PageMetadataOptions {
  absoluteTitle?: boolean;
  ogType?: "website" | "article";
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  options: PageMetadataOptions = {},
): Metadata {
  const { absoluteTitle = false, ogType = "website" } = options;
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const socialImage = {
    url: new URL(SITE_OG_IMAGE.src, SITE_URL).href,
    width: SITE_OG_IMAGE.width,
    height: SITE_OG_IMAGE.height,
    alt: SITE_NAME,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
    icons: {
      icon: [
        { url: "/icon.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
  };
}
