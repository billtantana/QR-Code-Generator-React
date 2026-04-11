import { useCallback, useState } from "react";
import type { QrDirectionsData } from "../utils/qrDirections";

type UseManagedQrCodeOptions = {
  initialDownloadFileName: string;
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Centralizes QR preview state so each form can share the same generate/reset flow.
const useManagedQrCode = ({
  initialDownloadFileName,
  onDirectionsChange,
}: UseManagedQrCodeOptions) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState(
    initialDownloadFileName,
  );

  // Stores the latest QR image and keeps the download filename in sync with it.
  const updateQrCode = useCallback(
    (nextQrCodeUrl: string, nextDownloadFileName?: string) => {
      const resolvedDownloadFileName =
        nextDownloadFileName ?? downloadFileName;

      setQrCodeUrl(nextQrCodeUrl);

      if (nextDownloadFileName) {
        setDownloadFileName(nextDownloadFileName);
      }

      onDirectionsChange?.({
        downloadFileName: resolvedDownloadFileName,
        qrCodeUrl: nextQrCodeUrl,
      });
    },
    [downloadFileName, onDirectionsChange],
  );

  // Clears the current QR output and restores the default filename for the form.
  const resetQrCode = useCallback(() => {
    setQrCodeUrl(null);
    setDownloadFileName(initialDownloadFileName);
    onDirectionsChange?.(null);
  }, [initialDownloadFileName, onDirectionsChange]);

  return {
    qrCodeUrl,
    downloadFileName,
    updateQrCode,
    resetQrCode,
  };
};

export default useManagedQrCode;
