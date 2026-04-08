import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAddressCard, faFileArrowDown, faQrcode } from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import { downloadFile, sanitizeFileName } from "./qrHelpers";

type FormData = {
  name: string;
  email: string;
  phone: string;
};

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
};

const VCardForm = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [downloadFileName, setDownloadFileName] = useState("contact-qr");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const generateVCard = (data: FormData): string => `BEGIN:VCARD
VERSION:3.0
FN:${data.name}
EMAIL:${data.email}
TEL:${data.phone}
END:VCARD`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const vcardContent = generateVCard(formData);
    const safeName = sanitizeFileName(formData.name);

    try {
      // Encode the vCard payload directly into the QR image scanners will read.
      const qrCodeDataUrl = await QRCode.toDataURL(vcardContent, {
        margin: 1,
        width: 512,
      });

      setQrCodeUrl(qrCodeDataUrl);
      setDownloadFileName(`${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }

    // Download the contact card separately so users can also save/import it directly.
    const blob = new Blob([vcardContent], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    downloadFile(url, `${safeName}.vcf`);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setQrCodeUrl(null);
    setDownloadFileName("contact-qr");
  };

  if (qrCodeUrl) {
    return (
      <QRCodeResult
        qrCodeUrl={qrCodeUrl}
        downloadFileName={downloadFileName}
        title="vCard QR code ready"
        description="Scan it to import the contact, or download it as a PNG for another site."
        resetLabel="Start a new contact"
        onReset={handleReset}
      />
    );
  }

  return (
    <div className="vcard-layout">
      <section className="builder-intro">
        <p className="builder-kicker">
          <FontAwesomeIcon icon={faAddressCard} /> Contact Mode
        </p>
        <h2>Create a contact QR code</h2>
        <p>
          Fill in the contact details and we&apos;ll generate a QR code that can be
          scanned to save the person directly, plus a downloadable `.vcf` file.
        </p>
        <div className="intro-points">
          <span>
            <FontAwesomeIcon icon={faQrcode} />
            Scan to save the contact
          </span>
          <span>
            <FontAwesomeIcon icon={faFileArrowDown} />
            Downloads a `.vcf` automatically
          </span>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="v-card-form">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <button type="submit">Generate vCard + QR</button>
      </form>
    </div>
  );
};

export default VCardForm;
