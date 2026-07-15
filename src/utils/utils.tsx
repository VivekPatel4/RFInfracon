import Link from "next/link";
import React from "react";

export const getImages = (imagePath: string) => {
  if (!imagePath) return "";
  if (imagePath.startsWith("http") || imagePath.startsWith("data:"))
    return imagePath;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5000";
  return `${baseUrl}${imagePath}`;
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
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="!text-black hover:!text-brand cursor-pointer font-semibold transition-colors duration-300" style="text-decoration: none;">${text}</a>`;
};

export const RenderLink = ({ text, url }: { text: string; url: string }) => {
  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="!text-black hover:!text-brand cursor-pointer font-semibold transition-colors duration-300"
      style={{ textDecoration: "none" }}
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



