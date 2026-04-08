import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import { sanitizeFileName } from "./qrHelpers";

type UrlFormData = {
  title: string;
  url: string;
};

const initialFormData: UrlFormData = {
  title: "",
  url: "",
};

const UrlForm = () => {
  const [formData, setFormData] = useState<UrlFormData>(initialFormData);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState("website-qr");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const safeName = sanitizeFileName(formData.title || formData.url);

    try {
      // URLs can be encoded directly, so this flow only needs the QR image export.
      const qrCodeDataUrl = await QRCode.toDataURL(formData.url, {
        margin: 1,
        width: 512,
      });

      setQrCodeUrl(qrCodeDataUrl);
      setDownloadFileName(`${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setQrCodeUrl(null);
    setDownloadFileName("website-qr");
  };

  if (qrCodeUrl) {
    return (
      <QRCodeResult
        qrCodeUrl={qrCodeUrl}
        downloadFileName={downloadFileName}
        title="URL QR code ready"
        description="Scan it to open the link, or download it as a PNG for another site."
        resetLabel="Start a new URL"
        onReset={handleReset}
      />
    );
  }

  return (
    <div className="vcard-layout">
      <section className="builder-intro">
        <p className="builder-kicker">
          <FontAwesomeIcon icon={faLink} /> Link Mode
        </p>
        <h2>Create a QR code for any URL</h2>
        <p>
          Add a label for your own organization, then paste the destination link to
          generate a QR image you can download and embed anywhere.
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

      <form onSubmit={handleSubmit} className="v-card-form">
        <label htmlFor="title">Label</label>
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
    </div>
  );
};

export default UrlForm;
