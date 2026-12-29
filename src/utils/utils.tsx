import Link from "next/link";
import React from "react";

export const getImages = (imagePath: string) => {
  if (!imagePath) return "";
  if (
    imagePath.startsWith("http") ||
    imagePath.startsWith("data:") ||
    imagePath.startsWith("/home/") ||
    imagePath.startsWith("/landing-page/") ||
    imagePath.startsWith("/Projects/") ||
    imagePath.startsWith("/images/") ||
    imagePath.startsWith("/About/") ||
    imagePath.startsWith("/Service/")
  )
    return imagePath;
  const baseUrl = (
    process.env.NEXT_PUBLIC_BASE_URL || "https://api.rfinfra.com"
  ).replace(/\/$/, "");
  const path = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${baseUrl}${path}`;
};

export const formatPhoneNumber = (phoneNumber: string) => {
  if (!phoneNumber) return "";
  const cleaned = phoneNumber.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  } else if (cleaned.length === 12 && cleaned.startsWith("91")) {
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9)}`;
  }
  return cleaned;
};

export const renderLink = (text: string, url: string) => {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="!text-brand hover:!text-black hover:underline cursor-pointer font-semibold transition-colors duration-300">${text}</a>`;
};

export const RenderLink = ({ text, url }: { text: string; url: string }) => {
  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="!text-brand hover:!text-black hover:underline cursor-pointer font-semibold transition-colors duration-300"
    >
      {text}
    </Link>
  );
};

export const breadCrumb = (
  title: string,
  parentPath = "/services",
  parentLabel = "Services"
) => {
  return (
    <span className="space-x-2.5">
      <Link href={parentPath} className="hover:text-brand transition-colors">
        {parentLabel}
      </Link>
      <span>{">"}</span>
      <span>{title}</span>
    </span>
  );
};

export const handleEmailClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  email: string
) => {
  e.preventDefault();

  const mailtoUrl = `mailto:${email}`;
  let appOpened = false;

  const onBlur = () => {
    appOpened = true;
  };
  window.addEventListener("blur", onBlur);

  window.location.href = mailtoUrl;

  setTimeout(() => {
    window.removeEventListener("blur", onBlur);
    if (!appOpened) {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  }, 1000);
};

export const cleanBlogExcerpt = (html: string) => {
  if (!html) return "";
  // 1. Remove editor artifacts (like table resizers, styles, scripts)
  let clean = html.replace(/<div class="row-resizer-handle"[^>]*>.*?<\/div>/gi, "");
  clean = clean.replace(/<style[^>]*>.*?<\/style>/gi, "");
  clean = clean.replace(/<script[^>]*>.*?<\/script>/gi, "");

  // 2. Unwrap table structures so they don't break line-clamp formatting context
  clean = clean.replace(/<\/?(table|colgroup|col|tbody|thead|tfoot|tr|td|th)[^>]*>/gi, "");

  return clean;
};

/**
 * Converts an admin-provided mapLink (including Google Maps embed URLs)
 * into a direct clickable Google Maps URL, falling back to an address search.
 */
export const getGoogleMapsLink = (
  mapLink?: string,
  fallbackAddress?: string
): string => {
  if (mapLink) {
    const cleanUrl = mapLink.split('"')[0].trim();

    if (cleanUrl.includes("google.com/maps/embed")) {
      const lngMatch = cleanUrl.match(/!2d([-.\d]+)/);
      const latMatch = cleanUrl.match(/!3d([-.\d]+)/);
      const ftidMatch = cleanUrl.match(/!1s([^!]+)/);
      const placeMatch = cleanUrl.match(/!2s([^!]+)/);

      if (ftidMatch) {
        const ftid = decodeURIComponent(ftidMatch[1]);
        const cidHexMatch = ftid.match(/^0x[0-9a-fA-F]+:0x([0-9a-fA-F]+)$/);
        if (cidHexMatch) {
          try {
            const cid = BigInt(`0x${cidHexMatch[1]}`).toString();
            return `https://www.google.com/maps?cid=${cid}`;
          } catch {
            // Fall through to coordinate/place fallback
          }
        }
      }

      if (latMatch && lngMatch) {
        return `https://www.google.com/maps/search/?api=1&query=${latMatch[1]},${lngMatch[1]}`;
      }

      if (placeMatch) {
        return `https://www.google.com/maps/search/?api=1&query=${placeMatch[1]}`;
      }
    } else if (cleanUrl.includes("output=embed")) {
      return cleanUrl.replace(/[&?]output=embed/gi, "");
    } else if (cleanUrl.startsWith("http")) {
      return cleanUrl;
    }
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fallbackAddress ||
      "Survey No. 1021, Gunja–Ralisna Road, Gunja, Visnagar, Mehsana, Gujarat – 384315"
  )}`;
};




