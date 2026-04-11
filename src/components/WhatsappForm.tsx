import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type WhatsappFormData = {
  title: string;
  phone: string;
  message: string;
};

const initialFormData: WhatsappFormData = {
  title: "",
  phone: "",
  message: "",
};

type WhatsappFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects WhatsApp chat details and generates a QR code for that chat link.
const WhatsappForm = ({ onDirectionsChange }: WhatsappFormProps) => {
  const [formData, setFormData] = useState<WhatsappFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "whatsapp-qr",
      onDirectionsChange,
    });

  // Updates the WhatsApp form field the user most recently edited.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Builds a wa.me link with an optional prefilled message.
  const generateWhatsappUri = (data: WhatsappFormData): string => {
    let uri = `https://wa.me/${data.phone.replace(/\s+/g, '').replace(/^\+/, '')}`;
    if (data.message) {
      uri += `?text=${encodeURIComponent(data.message)}`;
    }
    return uri;
  };

  // Converts the WhatsApp link into a QR image and updates the result state.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const whatsappUri = generateWhatsappUri(formData);
    const safeName = sanitizeFileName(formData.title || formData.phone);

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(whatsappUri, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Clears the WhatsApp form and removes the generated QR preview.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp Mode
      </p>
      <h2>Create a QR code for WhatsApp messages</h2>
      <p>
        Generate a QR code that opens WhatsApp with your phone number and
        pre-filled message. Perfect for customer support and quick communication.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faWhatsapp} />
          Direct WhatsApp chat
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
          title="WhatsApp QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to open a WhatsApp chat with the message pre-filled and ready to send."
          resetLabel="Start a new WhatsApp"
          onReset={handleReset}
          qrText={generateWhatsappUri(formData)}
          logoImage="/logo/whatsapp.png"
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
          placeholder="Customer support..."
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
          placeholder="Hello! I'd like to inquire about..."
          rows={3}
        />

        <button type="submit">Generate WhatsApp QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default WhatsappForm;
