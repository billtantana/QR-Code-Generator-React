import QRCode from "qrcode";

type GenerateQrOptions = {
  colorDark?: string;
  size?: number;
};

// Converts user-provided labels into safe, readable filenames.
export const sanitizeFileName = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "qr-code";

// Builds the placeholder hosted image URL shown in the embed helper UI.
export const buildHostedImageUrl = (fileName: string) =>
  `https://your-domain.com/images/${fileName}.png`;

// Generates a ready-to-paste HTML snippet that points at the hosted QR image.
export const buildHostedEmbedSnippet = (fileName: string) =>
  `<img src="${buildHostedImageUrl(fileName)}" alt="Scan to open" width="220" height="220" />`;

// Triggers a browser download for data URLs or blob URLs.
export const downloadFile = (href: string, fileName: string) => {
  // Reuse a temporary anchor so both blob URLs and data URLs download consistently.
  const link = document.createElement("a");
  link.href = href;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Creates a QR code image as a data URL with consistent sizing and colors.
export const generateQRCodeDataUrl = async (
  text: string,
  { colorDark = "#000000", size = 512 }: GenerateQrOptions = {},
) =>
  QRCode.toDataURL(text, {
    errorCorrectionLevel: "H",
    margin: 1,
    width: size,
    color: {
      dark: colorDark,
      light: "#FFFFFF",
    },
  });

// Generates a QR image and optionally composites a centered logo on top of it.
export const generateQRWithLogo = async (
  text: string,
  logoUrl?: string,
  baseQrUrl?: string,
  size: number = 512,
  colorDark: string = "#000000",
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const qrCanvas = document.createElement("canvas");
    const qrCtx = qrCanvas.getContext("2d");

    if (!qrCtx) {
      reject(new Error("Could not get canvas context"));
      return;
    }

    qrCanvas.width = size;
    qrCanvas.height = size;

    // Finishes the QR image by drawing the uploaded or built-in logo over the center.
    const continueWithLogo = () => {
      if (!logoUrl) {
        resolve(qrCanvas.toDataURL());
        return;
      }

      try {
        const logoImg = new Image();
        logoImg.crossOrigin = "anonymous";

        logoImg.onload = () => {
          const finalCanvas = document.createElement("canvas");
          const finalCtx = finalCanvas.getContext("2d");

          if (!finalCtx) {
            reject(new Error("Could not get final canvas context"));
            return;
          }

          finalCanvas.width = size;
          finalCanvas.height = size;
          finalCtx.drawImage(qrCanvas, 0, 0);

          const logoSize = size * 0.2;
          const x = (size - logoSize) / 2;
          const y = (size - logoSize) / 2;

          finalCtx.fillStyle = "white";
          finalCtx.fillRect(x - 2, y - 2, logoSize + 4, logoSize + 4);
          finalCtx.drawImage(logoImg, x, y, logoSize, logoSize);

          resolve(finalCanvas.toDataURL());
        };

        logoImg.onerror = () => {
          reject(new Error("Failed to load logo image"));
        };

        logoImg.src = logoUrl;
      } catch (logoError) {
        reject(logoError);
      }
    };

    if (baseQrUrl) {
      const baseQrImg = new Image();
      baseQrImg.crossOrigin = "anonymous";

      baseQrImg.onload = () => {
        qrCtx.drawImage(baseQrImg, 0, 0, size, size);
        continueWithLogo();
      };

      baseQrImg.onerror = () => {
        reject(new Error("Failed to load base QR image"));
      };

      baseQrImg.src = baseQrUrl;
      return;
    }

    QRCode.toCanvas(
      qrCanvas,
      text,
      {
        errorCorrectionLevel: "H",
        margin: 1,
        width: size,
        color: {
          dark: colorDark,
          light: "#FFFFFF",
        },
      },
      (error) => {
        if (error) {
          reject(error);
          return;
        }

        continueWithLogo();
      },
    );
  });
};
