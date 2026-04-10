import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaypal } from "@fortawesome/free-brands-svg-icons";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import { sanitizeFileName } from "./qrHelpers";
import type { QrDirectionsData } from "./qrDirections";
import useManagedQrCode from "./useManagedQrCode";

type PaypalFormData = {
  title: string;
  email: string;
  amount: string;
  currency: string;
  itemName: string;
};

const initialFormData: PaypalFormData = {
  title: "",
  email: "",
  amount: "",
  currency: "USD",
  itemName: "",
};

type PaypalFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

const PaypalForm = ({ onDirectionsChange }: PaypalFormProps) => {
  const [formData, setFormData] = useState<PaypalFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "paypal-qr",
      onDirectionsChange,
    });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const generatePaypalUri = (data: PaypalFormData): string => {
    let uri = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(data.email)}`;

    if (data.amount) uri += `&amount=${encodeURIComponent(data.amount)}`;
    if (data.currency) uri += `&currency_code=${encodeURIComponent(data.currency)}`;
    if (data.itemName) uri += `&item_name=${encodeURIComponent(data.itemName)}`;

    return uri;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const paypalUri = generatePaypalUri(formData);
    const safeName = sanitizeFileName(formData.title || "paypal");

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(paypalUri, {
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
        <FontAwesomeIcon icon={faPaypal} /> PayPal Mode
      </p>
      <h2>Create a QR code for PayPal payments</h2>
      <p>
        Generate a QR code that opens PayPal with pre-filled payment details.
        Perfect for invoices, donations, and online sales.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faPaypal} />
          Accept PayPal payments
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
          title="PayPal QR code ready"
          description="Scan it to open PayPal payment page."
          resetLabel="Start a new PayPal"
          onReset={handleReset}
          qrText={generatePaypalUri(formData)}
          logoImage="/logo/paypal.png"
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
          placeholder="Invoice payment..."
        />

        <label htmlFor="email">PayPal Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@paypal.com"
          required
        />

        <label htmlFor="amount">Amount - optional</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="10.00"
          step="0.01"
          min="0"
        />

        <label htmlFor="currency">Currency</label>
        <select
          id="currency"
          name="currency"
          value={formData.currency}
          onChange={handleChange}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="CAD">CAD</option>
          <option value="AUD">AUD</option>
          <option value="JPY">JPY</option>
        </select>

        <label htmlFor="itemName">Item Name - optional</label>
        <input
          type="text"
          id="itemName"
          name="itemName"
          value={formData.itemName}
          onChange={handleChange}
          placeholder="Service/Product Name"
        />

        <button type="submit">Generate PayPal QR</button>
      </form>
      
      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default PaypalForm;
