import { useCallback, useState } from "react";
import type { QrDirectionsData } from "./qrDirections";

type UseManagedQrCodeOptions = {
  initialDownloadFileName: string;
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

const useManagedQrCode = ({
  initialDownloadFileName,
  onDirectionsChange,
}: UseManagedQrCodeOptions) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState(
    initialDownloadFileName,
  );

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
