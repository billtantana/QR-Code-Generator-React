import QRCode from 'qrcode';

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

// Generate QR code with optional logo overlay
export const generateQRWithLogo = async (
  text: string,
  logoUrl?: string,
  baseQrUrl?: string,
  size: number = 512
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const qrCanvas = document.createElement('canvas');
    const qrCtx = qrCanvas.getContext('2d');

    if (!qrCtx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    qrCanvas.width = size;
    qrCanvas.height = size;

    const continueWithLogo = () => {
      if (!logoUrl) {
        resolve(qrCanvas.toDataURL());
        return;
      }

      try {
        const logoImg = new Image();
        logoImg.crossOrigin = 'anonymous';

        logoImg.onload = () => {
          const finalCanvas = document.createElement('canvas');
          const finalCtx = finalCanvas.getContext('2d');

          if (!finalCtx) {
            reject(new Error('Could not get final canvas context'));
            return;
          }

          finalCanvas.width = size;
          finalCanvas.height = size;
          finalCtx.drawImage(qrCanvas, 0, 0);

          const logoSize = size * 0.2;
          const x = (size - logoSize) / 2;
          const y = (size - logoSize) / 2;

          finalCtx.fillStyle = 'white';
          finalCtx.fillRect(x - 2, y - 2, logoSize + 4, logoSize + 4);
          finalCtx.drawImage(logoImg, x, y, logoSize, logoSize);

          resolve(finalCanvas.toDataURL());
        };

        logoImg.onerror = () => {
          reject(new Error('Failed to load logo image'));
        };

        logoImg.src = logoUrl;
      } catch (logoError) {
        reject(logoError);
      }
    };

    if (baseQrUrl) {
      const baseQrImg = new Image();
      baseQrImg.crossOrigin = 'anonymous';

      baseQrImg.onload = () => {
        qrCtx.drawImage(baseQrImg, 0, 0, size, size);
        continueWithLogo();
      };

      baseQrImg.onerror = () => {
        reject(new Error('Failed to load base QR image'));
      };

      baseQrImg.src = baseQrUrl;
      return;
    }

    QRCode.toCanvas(
      qrCanvas,
      text,
      {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: size,
      },
      (error) => {
        if (error) {
          reject(error);
          return;
        }

        continueWithLogo();
      }
    );
  });
};
