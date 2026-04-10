import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import { sanitizeFileName } from "./qrHelpers";
import type { QrDirectionsData } from "./qrDirections";
import useManagedQrCode from "./useManagedQrCode";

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

const PhoneForm = ({ onDirectionsChange }: PhoneFormProps) => {
  const [formData, setFormData] = useState<PhoneFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "phone-qr",
      onDirectionsChange,
    });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const generatePhoneUri = (phone: string): string => {
    return `tel:${phone.replace(/\s+/g, '')}`;
  };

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
          description="Scan it to initiate a phone call to this number."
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
