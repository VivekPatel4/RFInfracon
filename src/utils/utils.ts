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
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-(--text-brand) underline cursor-pointer font-semibold">${text}</a>`;
};
