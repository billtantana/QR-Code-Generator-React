import { useState, useEffect, useRef } from "react";

type QRImageProps = {
  qrCodeUrl?: string | null;
};

// Displays the QR preview area and animates the reveal when a new code is created.
function QRImage({ qrCodeUrl }: QRImageProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [qrReady, setQrReady] = useState(false);
  const [visibleQrCodeUrl, setVisibleQrCodeUrl] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const delayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Clear any existing timers
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }

    if (qrCodeUrl) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQrReady(false);
      
      // Brief delay before starting animation
      delayTimerRef.current = setTimeout(() => {
        const height = containerRef.current?.offsetHeight || 200;
        containerRef.current?.style.setProperty('--bounce-distance', `${height}px`);
        
        setIsAnimating(true);

        // Animation duration: 2 seconds for 2 up-down cycles
        animationTimerRef.current = setTimeout(() => {
          setIsAnimating(false);
          setVisibleQrCodeUrl(qrCodeUrl);
          setQrReady(true);
        }, 2000);
      }, 500); // 500ms delay
    } else {
      // Reset when no QR
      setQrReady(false);
      setVisibleQrCodeUrl(null);
    }
  }, [qrCodeUrl]);

  const displayedQrCodeUrl = qrReady ? visibleQrCodeUrl : visibleQrCodeUrl;

  return (
    <div className="qr-image-holder">
      <div ref={containerRef} className="qr-image-container">
        <img
          src={displayedQrCodeUrl || "/logo/qr-image.png"}
          className={`qr-image ${isAnimating ? "blurred" : ""}`}
          alt={displayedQrCodeUrl ? "Generated QR code" : "QR code placeholder"}
        />
        <img
          src="/logo/black-bar.png"
          className={`black-bar ${isAnimating ? "animating" : ""}`}
        />
      </div>

      <h4>SCAN ME</h4>
    </div>
  );
}

export default QRImage;
