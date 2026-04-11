import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faFileArrowDown,
  faQrcode,
} from "@fortawesome/free-solid-svg-icons";
import QRCode from "qrcode";
import QRCodeResult from "./QRCodeResult";
import QrImage from "./QRImage";
import useManagedQrCode from "../hooks/useManagedQrCode";
import type { QrDirectionsData } from "../utils/qrDirections";
import { downloadFile, sanitizeFileName } from "../utils/qrHelpers";

type EventFormData = {
  title: string;
  eventName: string;
  location: string;
  startDateTime: string;
  endDateTime: string;
  description: string;
};

const initialFormData: EventFormData = {
  title: "",
  eventName: "",
  location: "",
  startDateTime: "",
  endDateTime: "",
  description: "",
};

type EventFormProps = {
  onDirectionsChange?: (data: QrDirectionsData | null) => void;
};

// Pads date parts so generated calendar timestamps always use two digits.
const padNumber = (value: number) => value.toString().padStart(2, "0");

// Converts a local datetime input value into the UTC timestamp format ICS expects.
const toUtcDateTime = (value: string) => {
  const date = new Date(value);

  return `${date.getUTCFullYear()}${padNumber(date.getUTCMonth() + 1)}${padNumber(
    date.getUTCDate(),
  )}T${padNumber(date.getUTCHours())}${padNumber(date.getUTCMinutes())}${padNumber(
    date.getUTCSeconds(),
  )}Z`;
};

// Escapes special characters so freeform text stays valid inside the ICS file.
const escapeIcsText = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");

// Builds the full calendar event payload used for both the QR code and .ics download.
const buildEventIcs = (data: EventFormData) => {
  const now = new Date();
  const timeStamp = `${now.getUTCFullYear()}${padNumber(
    now.getUTCMonth() + 1,
  )}${padNumber(now.getUTCDate())}T${padNumber(now.getUTCHours())}${padNumber(
    now.getUTCMinutes(),
  )}${padNumber(now.getUTCSeconds())}Z`;
  const uidSeed = sanitizeFileName(data.eventName || data.title || "event");

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//QR Code Generator//Event QR//EN
BEGIN:VEVENT
UID:${uidSeed}-${timeStamp}@qr-code-generator
DTSTAMP:${timeStamp}
DTSTART:${toUtcDateTime(data.startDateTime)}
DTEND:${toUtcDateTime(data.endDateTime)}
SUMMARY:${escapeIcsText(data.eventName)}
LOCATION:${escapeIcsText(data.location)}
DESCRIPTION:${escapeIcsText(data.description)}
END:VEVENT
END:VCALENDAR`;
};

// Collects event details and generates a scannable calendar entry.
const EventForm = ({ onDirectionsChange }: EventFormProps) => {
  const [formData, setFormData] = useState<EventFormData>(initialFormData);
  const { qrCodeUrl, downloadFileName, updateQrCode, resetQrCode } =
    useManagedQrCode({
      initialDownloadFileName: "event-qr",
      onDirectionsChange,
    });

  // Updates the event field the user just changed.
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Generates the event QR and downloads the same event as an .ics file.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const eventIcs = buildEventIcs(formData);
    const safeName = sanitizeFileName(formData.title || formData.eventName);

    try {
      const qrCodeDataUrl = await QRCode.toDataURL(eventIcs, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 512,
      });

      updateQrCode(qrCodeDataUrl, `${safeName}-qr`);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }

    const blob = new Blob([eventIcs], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    downloadFile(url, `${safeName}.ics`);
    URL.revokeObjectURL(url);
  };

  // Resets the event builder back to its empty starting state.
  const handleReset = () => {
    setFormData(initialFormData);
    resetQrCode();
  };

  const formContent = (
    <section className="builder-intro">
      <p className="builder-kicker">
        <FontAwesomeIcon icon={faCalendarDays} /> Event Mode
      </p>
      <h2>Create a QR code for an event</h2>
      <p>
        Add the event details and generate a QR code people can scan to open the
        event in their calendar app, plus a downloadable `.ics` file.
      </p>
      <div className="intro-points">
        <span>
          <FontAwesomeIcon icon={faQrcode} />
          Scan to save the event
        </span>
        <span>
          <FontAwesomeIcon icon={faFileArrowDown} />
          Downloads an `.ics` file automatically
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
          title="Event QR code ready"
          description="Make it yours — add a logo, choose your colors, and scan to save the event straight to your calendar app."
          resetLabel="Start a new event"
          onReset={handleReset}
          qrText={buildEventIcs(formData)}
          logoImage="/logo/event.png"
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
          placeholder="Launch party, workshop, fundraiser..."
        />

        <label htmlFor="eventName">Event Name</label>
        <input
          type="text"
          id="eventName"
          name="eventName"
          value={formData.eventName}
          onChange={handleChange}
          placeholder="Spring Open House"
          required
        />

        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="123 Main St, Phoenix, AZ"
        />

        <label htmlFor="startDateTime">Start Date & Time</label>
        <input
          type="datetime-local"
          id="startDateTime"
          name="startDateTime"
          value={formData.startDateTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endDateTime">End Date & Time</label>
        <input
          type="datetime-local"
          id="endDateTime"
          name="endDateTime"
          value={formData.endDateTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="What should guests know before they arrive?"
          rows={4}
        />

        <button type="submit">Generate Event QR</button>
      </form>

      <QrImage qrCodeUrl={qrCodeUrl} />
    </div>
  );
};

export default EventForm;
