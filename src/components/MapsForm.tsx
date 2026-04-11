import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { sanitizeFileName } from "../utils/qrHelpers";

type MapsFormData = {
  title: string;
  destinationName: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

const initialFormData: MapsFormData = {
  title: "",
  destinationName: "",
  streetAddress: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
};

type MapsFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Collects destination details and generates a QR code that opens a map search.
const MapsForm = ({ onDirectionsChange }: MapsFormProps) => {
  const [formData, setFormData] = useState<MapsFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "maps-qr",
      onDirectionsChange,
    });

  // Updates the location field the user has just changed.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Joins the destination parts into a single Google Maps search URL.
  const buildMapsUrl = () => {
    const addressParts = [
      formData.destinationName,
      formData.streetAddress,
      formData.city,
      formData.state,
      formData.postalCode,
      formData.country,
    ].filter(Boolean);

    const query = addressParts.join(", ");
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  };

  // Generates the maps QR image from the current destination details.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const safeName = sanitizeFileName(
      formData.title || formData.destinationName || formData.streetAddress,
    );
    const mapsUrl = buildMapsUrl();

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(mapsUrl, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  // Clears the location form and removes the active QR output.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const mapsUrl = buildMapsUrl();

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faLocationDot} /> Maps Mode
      </p>
      <h2>Create a QR code for a destination</h2>
      <p>
        Add a label for your file, enter the destination details, and generate
        a QR code that opens the location in a maps app.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faLocationDot} />
          Send people straight to a location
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
          title="Maps QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to open the destination in Google Maps or your preferred maps app."
          resetLabel="Start a new location"
          onReset={handleReset}
          qrText={mapsUrl}
          logoImage="/logo/location.png"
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
          placeholder="Storefront, venue, office..."
        />

        <label htmlFor="destinationName">Destination Name</label>
        <input
          type="text"
          id="destinationName"
          name="destinationName"
          value={formData.destinationName}
          onChange={handleChange}
          placeholder="Downtown Studio"
        />

        <label htmlFor="streetAddress">Street Address</label>
        <input
          type="text"
          id="streetAddress"
          name="streetAddress"
          value={formData.streetAddress}
          onChange={handleChange}
          placeholder="123 Main St"
          required
        />

        <label htmlFor="city">City</label>
        <input
          type="text"
          id="city"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="Phoenix"
          required
        />

        <label htmlFor="state">State / Region</label>
        <input
          type="text"
          id="state"
          name="state"
          value={formData.state}
          onChange={handleChange}
          placeholder="AZ"
        />

        <label htmlFor="postalCode">Postal Code</label>
        <input
          type="text"
          id="postalCode"
          name="postalCode"
          value={formData.postalCode}
          onChange={handleChange}
          placeholder="85004"
        />

        <label htmlFor="country">Country</label>
        <input
          type="text"
          id="country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          placeholder="United States"
        />

        <button type="submit">Generate Maps QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default MapsForm;
