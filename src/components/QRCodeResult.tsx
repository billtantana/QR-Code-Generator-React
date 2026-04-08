import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import {
  buildHostedEmbedSnippet,
  buildHostedImageUrl,
  downloadFile,
} from "./qrHelpers";

type QRCodeResultProps = {
  qrCodeUrl: string;
  downloadFileName: string;
  title: string;
  description: string;
  resetLabel: string;
  onReset: () => void;
};

const QRCodeResult = ({
  qrCodeUrl,
  downloadFileName,
  title,
  description,
  resetLabel,
  onReset,
}: QRCodeResultProps) => {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const hostedImageUrl = buildHostedImageUrl(downloadFileName);
  const hostedEmbedSnippet = buildHostedEmbedSnippet(downloadFileName);
  const inlineEmbedSnippet = `<img src="${qrCodeUrl}" alt="Scan to open" width="220" height="220" />`;

  const handleCopy = async (value: string, successMessage: string) => {
    try {
      // Keep all copy interactions on the async clipboard API so every export option behaves the same.
      await navigator.clipboard.writeText(value);
      setCopyStatus(successMessage);
    } catch (error) {
      console.error("Error copying text:", error);
      setCopyStatus(
        "Copy failed. You can still select and copy the text manually.",
      );
    }
  };

  const handleDownloadQrCode = () => {
    downloadFile(qrCodeUrl, `${downloadFileName}.png`);
  };

  const copyButtonLabel = "Copy to clipboard";

  return (
    <section className="qr-code-container" aria-live="polite">
      <h1>{title}</h1>
      <p>{description}</p>

      <div className="qr-code-wrapper">
        <img src={qrCodeUrl} alt={title} className="qr-code-image" />

        <div className="action-row">
          <button type="button" onClick={handleDownloadQrCode}>
            Download QR PNG
          </button>
          <button type="button" onClick={onReset}>
            {resetLabel}
          </button>
        </div>
      </div>

      <div className="embed-panel upload-guide">
        <h4>Quick upload guide</h4>
        <p>1. Download the QR as a PNG from this page.</p>
        <p>2. Upload it to your website's images folder or a CDN.</p>
        <p>3. Copy the public image URL and paste it into your HTML `src`.</p>
        <p>
          4. Use the hosted embed code above anywhere you want the QR to appear.
        </p>
      </div>

      <div className="embed-panel">
        <h4>Image URL after upload</h4>
        <p>
          Once you upload <strong>{downloadFileName}.png</strong>, replace the
          domain below with your real image URL.
        </p>
        <div className="inline-code-row">
          <code>{hostedImageUrl}</code>
          <button
            type="button"
            className="icon-button"
            onClick={() =>
              handleCopy(
                hostedImageUrl,
                "Hosted image URL copied to clipboard.",
              )
            }
            aria-label="Copy image URL"
            title="Copy image URL"
          >
            <FontAwesomeIcon icon={faCopy} />
            <span className="icon-button-label">{copyButtonLabel}</span>
          </button>
        </div>
      </div>

      <div className="embed-panel">
        <h4>Embed after uploading the PNG</h4>
        <p>
          Upload <strong>{downloadFileName}.png</strong> to your website or CDN,
          then use:
        </p>
        <div className="inline-code-row">
          <code>{hostedEmbedSnippet}</code>
          <button
            type="button"
            className="icon-button"
            onClick={() =>
              handleCopy(
                hostedEmbedSnippet,
                "Hosted embed code copied to clipboard.",
              )
            }
            aria-label="Copy hosted embed code"
            title="Copy hosted embed code"
          >
            <FontAwesomeIcon icon={faCopy} />
            <span className="icon-button-label">{copyButtonLabel}</span>
          </button>
        </div>
      </div>

      <div className="embed-panel">
        <h4>Embed immediately with the generated data URL</h4>
        <div className="inline-code-row">
        {/* This option skips hosting, but the generated HTML string can get very large. */}
        <p className="embed-text">
          This works right away, but the HTML is long, so hosting the PNG is
          usually better.
          </p>
          <button
            type="button"
            className="icon-button"
            onClick={() =>
              handleCopy(
                inlineEmbedSnippet,
                "Inline embed code copied to clipboard.",
              )
            }
          aria-label="Copy inline embed code"
          title="Copy inline embed code"
        >
          <FontAwesomeIcon icon={faCopy} />
          <span className="icon-button-label">{copyButtonLabel}</span>
        </button>
        </div>
      </div>

      {copyStatus && <p className="copy-status">{copyStatus}</p>}
    </section>
  );
};

export default QRCodeResult;
