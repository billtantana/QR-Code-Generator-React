export const sanitizeFileName = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "qr-code";

export const buildHostedImageUrl = (fileName: string) =>
  `https://your-domain.com/images/${fileName}.png`;

export const buildHostedEmbedSnippet = (fileName: string) =>
  `<img src="${buildHostedImageUrl(fileName)}" alt="Scan to open" width="220" height="220" />`;

export const downloadFile = (href: string, fileName: string) => {
  // Reuse a temporary anchor so both blob URLs and data URLs download consistently.
  const link = document.createElement("a");
  link.href = href;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
