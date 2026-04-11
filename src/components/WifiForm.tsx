import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWifi, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type WifiFormData = {
  title: string;
  ssid: string;
  password: string;
  security: "WPA" | "WEP" | "nopass";
};

const initialFormData: WifiFormData = {
  title: "",
  ssid: "",
  password: "",
  security: "WPA",
};

type WifiFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects WiFi credentials and generates a QR code devices can scan to join.
const WifiForm = ({ onDirectionsChange }: WifiFormProps) => {
  const [formData, setFormData] = useState<WifiFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "wifi-qr",
      onDirectionsChange,
    });

  // Updates the WiFi form as users change the network details.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Formats the credentials using the standard WiFi QR payload syntax.
  const generateWifiString = (data: WifiFormData): string => {
    // WIFI:T:WPA;S:MyNetwork;P:MyPassword;;
    return `WIFI:T:${data.security};S:${data.ssid};P:${data.password};;`;
  };

  // Generates the WiFi QR image using the formatted network payload.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const wifiString = generateWifiString(formData);
    const safeName = sanitizeFileName(formData.title || formData.ssid);

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(wifiString, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-wifi-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Clears the network details and resets the current QR output.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faWifi} /> WiFi Mode
      </p>
      <h2>Create a QR code for WiFi access</h2>
      <p>
        Generate a QR code that allows users to automatically connect to your
        WiFi network by scanning. Perfect for cafes, offices, and events.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faWifi} />
          Auto-connect to WiFi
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
          title="WiFi QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to connect to this WiFi network automatically — no password typing needed. Perfect for shops, cafés, and offices."
          resetLabel="Start a new WiFi"
          onReset={handleReset}
          qrText={generateWifiString(formData)}
          logoImage="/logo/wifi.png"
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
          placeholder="Guest WiFi..."
        />

        <label htmlFor="ssid">Network Name (SSID)</label>
        <input
          type="text"
          id="ssid"
          name="ssid"
          value={formData.ssid}
          onChange={handleChange}
          placeholder="MyWiFiNetwork"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="networkpassword"
        />

        <label htmlFor="security">Security Type</label>
        <select
          id="security"
          name="security"
          value={formData.security}
          onChange={handleChange}
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">No Password</option>
        </select>

        <button type="submit">Generate WiFi QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default WifiForm;
