import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faUpload,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { downloadFile, generateQRWithLogo } from "./qrHelpers";

type QRCodeResultProps = {
  qrCodeUrl: string;
  downloadFileName: string;
  title: string;
  description: string;
  resetLabel: string;
  onReset: () => void;
  qrText: string;
  logoImage?: string;
  onQrCodeUrlChange?: (nextQrCodeUrl: string) => void;
};

const QRCodeResult = ({
  qrCodeUrl,
  downloadFileName,
  title,
  description,
  resetLabel,
  onReset,
  qrText,
  logoImage = "/logo/url.png",
  onQrCodeUrlChange,
}: QRCodeResultProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const buttonLogoSrc = logoImage;

  const handleLogoUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    await processLogoFile(file);
  };

  const processLogoFile = async (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2MB");
      return;
    }

    setIsGenerating(true);
    try {
      // Create object URL for the uploaded logo
      const logoObjectUrl = URL.createObjectURL(file);

      // Generate QR code with logo
      const qrWithLogoUrl = await generateQRWithLogo(
        qrText,
        logoObjectUrl,
        qrCodeUrl,
      );

      // Update the QR code URL
      onQrCodeUrlChange?.(qrWithLogoUrl);

      // Clean up the object URL
      URL.revokeObjectURL(logoObjectUrl);
    } catch (error) {
      console.error("Error generating QR with logo:", error);
      alert("Failed to add logo to QR code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const processLogoUrl = async (nextLogoUrl: string) => {
    setIsGenerating(true);
    try {
      const qrWithLogoUrl = await generateQRWithLogo(
        qrText,
        nextLogoUrl,
        qrCodeUrl,
      );
      onQrCodeUrlChange?.(qrWithLogoUrl);
    } catch (error) {
      console.error("Error generating QR with logo:", error);
      alert("Failed to add logo to QR code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isGenerating) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (isGenerating) return;

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      await processLogoFile(files[0]);
    }
  };

  const handleDownloadQrCode = () => {
    downloadFile(qrCodeUrl, `${downloadFileName}.png`);
  };

  return (
    <section className="qr-code-container" aria-live="polite">
      <h1>{title}</h1>
      <p>{description}</p>

      <div className="qr-code-wrapper">
        <div className="action-buttons">
          <button
            type="button"
            className="image-button"
            onClick={handleDownloadQrCode}
            disabled={isGenerating}
            title="Download QR PNG"
          >
            <div className="image-button-icon">
              <FontAwesomeIcon icon={faDownload} />
            </div>
            <span className="image-button-label">Download QR PNG</span>
          </button>

          <button
            type="button"
            className="image-button"
            onClick={onReset}
            title={resetLabel}
          >
            <div className="image-button-icon">
              <FontAwesomeIcon icon={faPlus} />
            </div>
            <span className="image-button-label">{resetLabel}</span>
          </button>

          <button
            id="add_button"
            type="button"
            className="image-button"
            onClick={() => void processLogoUrl(buttonLogoSrc)}
            disabled={isGenerating}
            title="Add Logo"
          >
            <div className="image-button-icon">
              <img src={buttonLogoSrc} alt="Add Logo" />
            </div>
            <span className="image-button-label">Add Logo</span>
          </button>
        </div>

        <div
          className={`logo-upload-section ${isDragOver ? "drag-over" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <label htmlFor="logo-upload" className="logo-upload-label">
            <FontAwesomeIcon icon={faUpload} />
            Upload your logo (optional)
          </label>
          <input
            type="file"
            id="logo-upload"
            accept="image/*"
            onChange={handleLogoUpload}
            disabled={isGenerating}
            style={{ display: "none" }}
          />
          <small>
            {isDragOver
              ? "Drop your logo here!"
              : "Drag and drop a logo image, or click the Upload Logo button"}
          </small>
        </div>
      </div>
    </section>
  );
};

export default QRCodeResult;
