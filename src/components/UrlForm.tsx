import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type UrlFormData = {
  title: string;
  url: string;
};

const initialFormData: UrlFormData = {
  title: "",
  url: "",
};

type UrlFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects a URL and generates a downloadable QR code for it.
const UrlForm = ({ onDirectionsChange }: UrlFormProps) => {
  const [formData, setFormData] = useState<UrlFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "website-qr",
      onDirectionsChange,
    });

  // Keeps the form state aligned with the latest field the user edited.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Builds the QR image from the submitted URL and updates the preview state.
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const safeName = sanitizeFileName(formData.title || formData.url);

    try {
      // URLs can be encoded directly, so this flow only needs the QR image export.
      const qrCodeDataUrl = await QRCode.toDataURL(formData.url, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Restores the URL form to its initial empty state.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faLink} /> Link Mode
      </p>
      <h2>Create a QR code for any URL</h2>
      <p>
        Add a label for your file organization, then paste the destination link
        to generate a QR image you can download and embed anywhere.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faLink} />
          Send people straight to a page
        </span>
        <span>
          <FontAwesomeIcon icon={faQrcode} />
          Download and reuse the QR image
        </span>
      </div>
    </section>
  );

  if (qrCodeUrl) {
    return (
      <div className="vcard-layout">
        {formContent}

        <QRCodeResult
          qrCodeUrl={qrCodeUrl}
          downloadFileName={downloadFileName}
          title="URL QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to open the link in any browser."
          resetLabel="Start a new URL"
          onReset={handleReset}
          qrText={formData.url}
          logoImage="/logo/url.png"
          onQrCodeUrlChange={updateQrCode}
        />

        <QrImage qrCodeUrl={qrCodeUrl} />
      </div>
    );
  }

  return (
    <div className="vcard-layout">
      {formContent}

      <form onSubmit={handleSubmit} className="v-card-form">
        <label htmlFor="title">
          Label <small>(for filename only)</small>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Portfolio, booking page, product page..."
        />

        <label htmlFor="url">URL</label>
        <input
          type="url"
          id="url"
          name="url"
          value={formData.url}
          onChange={handleChange}
          placeholder="https://example.com"
          required
        />

        <button type="submit">Generate URL QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default UrlForm;
