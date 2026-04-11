import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBitcoinSign, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type BitcoinFormData = {
  title: string;
  address: string;
  amount: string;
  label: string;
  message: string;
};

const initialFormData: BitcoinFormData = {
  title: "",
  address: "",
  amount: "",
  label: "",
  message: "",
};

type BitcoinFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects Bitcoin payment details and generates a QR code for the payment URI.
const BitcoinForm = ({ onDirectionsChange }: BitcoinFormProps) => {
  const [formData, setFormData] = useState<BitcoinFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "bitcoin-qr",
      onDirectionsChange,
    });

  // Updates the Bitcoin payment fields in local form state.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Builds a bitcoin URI with optional payment metadata.
  const generateBitcoinUri = (data: BitcoinFormData): string => {
    let uri = `bitcoin:${data.address}`;

    const params = new URLSearchParams();
    if (data.amount) params.append('amount', data.amount);
    if (data.label) params.append('label', data.label);
    if (data.message) params.append('message', data.message);

    const paramString = params.toString();
    if (paramString) uri += `?${paramString}`;

    return uri;
  };

  // Converts the Bitcoin payment URI into a QR image and updates the preview.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const bitcoinUri = generateBitcoinUri(formData);
    const safeName = sanitizeFileName(formData.title || "bitcoin");

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(bitcoinUri, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Resets the Bitcoin payment form and clears the QR result.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faBitcoinSign} /> Bitcoin Mode
      </p>
      <h2>Create a QR code for Bitcoin payments</h2>
      <p>
        Generate a QR code for Bitcoin transactions. Include amount, label, and
        message to make payments easier for your customers.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faBitcoinSign} />
          Accept Bitcoin payments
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
          title="Bitcoin QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to send Bitcoin directly to this address"
          resetLabel="Start a new Bitcoin"
          onReset={handleReset}
          qrText={generateBitcoinUri(formData)}
          logoImage="/logo/btc.png"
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
          placeholder="Donation..."
        />

        <label htmlFor="address">Bitcoin Address</label>
        <input
          type="text"
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
          required
        />

        <label htmlFor="amount">Amount (BTC) - optional</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="0.001"
          step="0.00000001"
          min="0"
        />

        <label htmlFor="label">Payment Label - optional</label>
        <input
          type="text"
          id="label"
          name="label"
          value={formData.label}
          onChange={handleChange}
          placeholder="Invoice #123"
        />

        <label htmlFor="message">Message - optional</label>
        <input
          type="text"
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Thank you for your payment"
        />

        <button type="submit">Generate Bitcoin QR</button>
      </form>
      
      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default BitcoinForm;
