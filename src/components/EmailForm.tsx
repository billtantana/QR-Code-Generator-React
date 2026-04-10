import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import { sanitizeFileName } from "./qrHelpers";
import type { QrDirectionsData } from "./qrDirections";
import useManagedQrCode from "./useManagedQrCode";

type EmailFormData = {
  title: string;
  email: string;
  subject: string;
  body: string;
};

const initialFormData: EmailFormData = {
  title: "",
  email: "",
  subject: "",
  body: "",
};

type EmailFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

const EmailForm = ({ onDirectionsChange }: EmailFormProps) => {
  const [formData, setFormData] = useState<EmailFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "email-qr",
      onDirectionsChange,
    });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const generateEmailUri = (data: EmailFormData): string => {
    let uri = `mailto:${data.email}`;
    const params = new URLSearchParams();

    if (data.subject) params.append('subject', data.subject);
    if (data.body) params.append('body', data.body);

    const paramString = params.toString();
    if (paramString) uri += `?${paramString}`;

    return uri;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailUri = generateEmailUri(formData);
    const safeName = sanitizeFileName(formData.title || formData.email);

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(emailUri, {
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
        <FontAwesomeIcon icon={faEnvelope} /> Email Mode
      </p>
      <h2>Create a QR code for email contact</h2>
      <p>
        Generate a QR code that opens the user's email app with your email address,
        subject, and message pre-filled.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faEnvelope} />
          Pre-fill email composer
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
          title="Email QR code ready"
          description="Scan it to open your email composer with the pre-filled details."
          resetLabel="Start a new email"
          onReset={handleReset}
          qrText={generateEmailUri(formData)}
          logoImage="/logo/email.png"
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
          placeholder="Contact form..."
        />

        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
        />

        <label htmlFor="subject">Subject (optional)</label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Inquiry about..."
        />

        <label htmlFor="body">Message (optional)</label>
        <textarea
          id="body"
          name="body"
          value={formData.body}
          onChange={handleChange}
          placeholder="Your message here..."
          rows={3}
        />

        <button type="submit">Generate Email QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default EmailForm;
