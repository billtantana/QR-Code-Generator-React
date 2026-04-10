import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import { sanitizeFileName } from "./qrHelpers";
import type { QrDirectionsData } from "./qrDirections";
import useManagedQrCode from "./useManagedQrCode";

type TextFormData = {
  title: string;
  text: string;
};

const initialFormData: TextFormData = {
  title: "",
  text: "",
};

type TextFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

const TextForm = ({ onDirectionsChange }: TextFormProps) => {
  const [formData, setFormData] = useState<TextFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "text-qr",
      onDirectionsChange,
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const safeName = sanitizeFileName(formData.title || "text");

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(formData.text, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faQrcode} /> Text Mode
      </p>
      <h2>Create a QR code for plain text</h2>
      <p>
        Add a label for your own organization, then enter any text to generate a
        QR image you can download and embed anywhere.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faQrcode} />
          Display plain text content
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
          title="Text QR code ready"
          description="Scan it to view the text content."
          resetLabel="Start a new text"
          onReset={handleReset}
          qrText={formData.text}
          logoImage="/logo/scan-me.png"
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
          placeholder="My text message..."
        />

        <label htmlFor="text">Text Content</label>
        <textarea
          id="text"
          name="text"
          value={formData.text}
          onChange={handleChange}
          placeholder="Enter your text here..."
          rows={4}
          required
        />

        <button type="submit">Generate Text QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default TextForm;
