export const getImages = (imagePath: string) => {
  if (!imagePath) return "";
  if (imagePath.startsWith("http") || imagePath.startsWith("data:"))
    return imagePath;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5000";
  return `${baseUrl}${imagePath}`;
};
