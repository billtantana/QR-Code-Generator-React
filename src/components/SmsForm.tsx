import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type SmsFormData = {
  title: string;
  phone: string;
  message: string;
};

const initialFormData: SmsFormData = {
  title: "",
  phone: "",
  message: "",
};

type SmsFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects SMS details and generates a QR code that opens a text message draft.
const SmsForm = ({ onDirectionsChange }: SmsFormProps) => {
  const [formData, setFormData] = useState<SmsFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "sms-qr",
      onDirectionsChange,
    });

  // Keeps the local SMS form state in sync with the latest field changes.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Builds an sms URI with an optional prefilled message body.
  const generateSmsUri = (data: SmsFormData): string => {
    let uri = `sms:${data.phone.replace(/\s+/g, '')}`;
    if (data.message) {
      uri += `?body=${encodeURIComponent(data.message)}`;
    }
    return uri;
  };

  // Encodes the SMS URI into a QR image for preview and download.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const smsUri = generateSmsUri(formData);
    const safeName = sanitizeFileName(formData.title || formData.phone);

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(smsUri, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Restores the SMS form to its initial values and removes the QR.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faMessage} /> SMS Mode
      </p>
      <h2>Create a QR code for SMS messages</h2>
      <p>
        Generate a QR code that opens the SMS app with your phone number and
        pre-filled message. Great for quick communication and marketing.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faMessage} />
          Pre-fill SMS composer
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
          title="SMS QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to open your SMS app with the message ready to send."
          resetLabel="Start a new SMS"
          onReset={handleReset}
          qrText={generateSmsUri(formData)}
          logoImage="/logo/sms.png"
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
          placeholder="SMS inquiry..."
        />

        <label htmlFor="phone">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
          required
        />

        <label htmlFor="message">Message (optional)</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your SMS message here..."
          rows={3}
        />

        <button type="submit">Generate SMS QR</button>
      </form>
      
      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default SmsForm;
