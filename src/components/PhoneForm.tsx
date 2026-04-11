import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type PhoneFormData = {
  title: string;
  phone: string;
};

const initialFormData: PhoneFormData = {
  title: "",
  phone: "",
};

type PhoneFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects a phone number and generates a QR code that opens the dialer.
const PhoneForm = ({ onDirectionsChange }: PhoneFormProps) => {
  const [formData, setFormData] = useState<PhoneFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "phone-qr",
      onDirectionsChange,
    });

  // Updates the title or phone number as the user types.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Normalizes the number into a tel URI that mobile devices can open directly.
  const generatePhoneUri = (phone: string): string => {
    return `tel:${phone.replace(/\s+/g, '')}`;
  };

  // Converts the tel URI into a QR image and updates the preview state.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneUri = generatePhoneUri(formData.phone);
    const safeName = sanitizeFileName(formData.title || formData.phone);

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(phoneUri, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Resets the phone form and clears the generated QR.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faPhone} /> Phone Mode
      </p>
      <h2>Create a QR code for phone calls</h2>
      <p>
        Generate a QR code that automatically initiates a phone call when scanned.
        Perfect for business cards, advertisements, or contact information.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faPhone} />
          Direct phone call initiation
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
          title="Phone QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to call this number instantly."
          resetLabel="Start a new phone"
          onReset={handleReset}
          qrText={generatePhoneUri(formData.phone)}
          logoImage="/logo/mobile.png"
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
          placeholder="Business phone..."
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

        <button type="submit">Generate Phone QR</button>
      </form>
      
      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default PhoneForm;
