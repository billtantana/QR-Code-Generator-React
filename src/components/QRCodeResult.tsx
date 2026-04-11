import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faUpload,
  faPlus,
  faPalette,
} from "@fortawesome/free-solid-svg-icons";
import { ColorPicker, useColor } from "react-color-palette";
import "react-color-palette/css";
import {
  downloadFile,
  generateQRCodeDataUrl,
  generateQRWithLogo,
} from "../utils/qrHelpers";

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

// Provides the actions for downloading, recoloring, and adding logos to a QR code.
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
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);
  const [activeLogoUrl, setActiveLogoUrl] = useState<string | null>(null);
  const [color, setColor] = useColor("#000000");

  const buttonLogoSrc = logoImage;

  // Regenerates the QR image with the currently selected color and optional logo.
  const applyQrStyle = async (nextColorHex: string, nextLogoUrl?: string) => {
    const qrWithStyle = nextLogoUrl
      ? await generateQRWithLogo(qrText, nextLogoUrl, undefined, 512, nextColorHex)
      : await generateQRCodeDataUrl(qrText, { colorDark: nextColorHex, size: 512 });

    onQrCodeUrlChange?.(qrWithStyle);
  };

  // Reads an uploaded image file into a data URL so it can be drawn into the QR.
  const readFileAsDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
          return;
        }

        reject(new Error("Failed to read uploaded image"));
      };

      reader.onerror = () => {
        reject(new Error("Failed to read uploaded image"));
      };

      reader.readAsDataURL(file);
    });

  // Handles file input selection and hands the chosen logo off for processing.
  const handleLogoUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    await processLogoFile(file);
  };

  // Validates and applies an uploaded image as the QR logo overlay.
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
      const nextLogoUrl = await readFileAsDataUrl(file);
      await applyQrStyle(color.hex, nextLogoUrl);
      setActiveLogoUrl(nextLogoUrl);
    } catch (error) {
      console.error("Error generating QR with logo:", error);
      alert("Failed to add logo to QR code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Applies one of the built-in logo images without requiring a file upload.
  const processLogoUrl = async (nextLogoUrl: string) => {
    setIsGenerating(true);
    try {
      await applyQrStyle(color.hex, nextLogoUrl);
      setActiveLogoUrl(nextLogoUrl);
    } catch (error) {
      console.error("Error generating QR with logo:", error);
      alert("Failed to add logo to QR code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Enables the drag-over state for the upload area while a logo is dragged in.
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isGenerating) {
      setIsDragOver(true);
    }
  };

  // Removes the drag-over styling when the dragged file leaves the upload area.
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  // Accepts a dropped image file and applies it as the QR logo when possible.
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

  // Downloads the currently displayed QR image as a PNG file.
  const handleDownloadQrCode = () => {
    downloadFile(qrCodeUrl, `${downloadFileName}.png`);
  };

  // Updates the QR preview whenever the user changes the selected QR color.
  const handleColorChange = async (nextColor: typeof color) => {
    setColor(nextColor);
    setIsGenerating(true);

    try {
      await applyQrStyle(nextColor.hex, activeLogoUrl ?? undefined);
    } catch (error) {
      console.error("Error applying QR color:", error);
      alert("Failed to update QR color. Please try again.");
    } finally {
      setIsGenerating(false);
    }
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

          <button
            id="color-picker"
            type="button"
            title="Add Color"
            className="image-button"
            onClick={() => setIsColorPickerOpen((current) => !current)}
            disabled={isGenerating}
          >
            <div className="image-button-icon">
              <FontAwesomeIcon icon={faPalette} />
            </div>
            <span className="image-button-label">Add Color</span>
          </button>
        </div>

        {isColorPickerOpen ? (
          <div className="color-picker-panel">
            <div className="color-picker-header">
              <span className="color-picker-label">QR color</span>
              <span className="color-picker-value">{color.hex}</span>
            </div>
            <ColorPicker color={color} onChange={handleColorChange} hideInput={["rgb", "hsv"]} />
          </div>
        ) : null}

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
