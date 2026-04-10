import "./App.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import UrlForm from "./components/UrlForm";
import VCardForm from "./components/VCardForm";
import TextForm from "./components/TextForm";
import EventForm from "./components/EventForm";
import EmailForm from "./components/EmailForm";
import PhoneForm from "./components/PhoneForm";
import SmsForm from "./components/SmsForm";
import WhatsappForm from "./components/WhatsappForm";
import WifiForm from "./components/WifiForm";
import BitcoinForm from "./components/BitcoinForm";
import PaypalForm from "./components/PaypalForm";
import MapsForm from "./components/MapsForm";
import Directions from "./components/Directions";
import type { QrDirectionsData } from "./components/qrDirections";

type GeneratorType =
  | "url"
  | "vcard"
  | "text"
  | "event"
  | "email"
  | "phone"
  | "sms"
  | "whatsapp"
  | "wifi"
  | "bitcoin"
  | "paypal"
  | "maps";

const generatorOptions = [
  {
    type: "url" as const,
    title: "Website",
    logo: "/logo/url.png",
  },
  {
    type: "vcard" as const,
    title: "vCard",
    logo: "/logo/vcard.png",
  },
  {
    type: "text" as const,
    title: "Text",
    logo: "/logo/scan-me.png",
  },
  {
    type: "event" as const,
    title: "Event",
    logo: "/logo/event.png",
  },
  {
    type: "email" as const,
    title: "Email",
    logo: "/logo/email.png",
  },
  {
    type: "phone" as const,
    title: "Phone",
    logo: "/logo/mobile.png",
  },
    {
    type: "maps" as const,
    title: "Maps",
    logo: "/logo/location.png",
  },
  {
    type: "sms" as const,
    title: "SMS",
    logo: "/logo/sms.png",
  },
  {
    type: "whatsapp" as const,
    title: "WhatsApp",
    logo: "/logo/whatsapp.png",
  },
  {
    type: "wifi" as const,
    title: "WiFi",
    logo: "/logo/wifi.png",
  },
  {
    type: "bitcoin" as const,
    title: "Bitcoin",
    logo: "/logo/btc.png",
  },
  {
    type: "paypal" as const,
    title: "PayPal",
    logo: "/logo/paypal.png",
  },
];

function App() {
  const [generatorType, setGeneratorType] = useState<GeneratorType>("url");
  const [directionsData, setDirectionsData] = useState<QrDirectionsData | null>(
    null,
  );
  const currentYear = new Date().getFullYear();

  const renderForm = () => {
    switch (generatorType) {
      case "url":
        return <UrlForm onDirectionsChange={setDirectionsData} />;
      case "vcard":
        return <VCardForm onDirectionsChange={setDirectionsData} />;
      case "text":
        return <TextForm onDirectionsChange={setDirectionsData} />;
      case "event":
        return <EventForm onDirectionsChange={setDirectionsData} />;
      case "email":
        return <EmailForm onDirectionsChange={setDirectionsData} />;
      case "phone":
        return <PhoneForm onDirectionsChange={setDirectionsData} />;
      case "sms":
        return <SmsForm onDirectionsChange={setDirectionsData} />;
      case "whatsapp":
        return <WhatsappForm onDirectionsChange={setDirectionsData} />;
      case "wifi":
        return <WifiForm onDirectionsChange={setDirectionsData} />;
      case "bitcoin":
        return <BitcoinForm onDirectionsChange={setDirectionsData} />;
      case "paypal":
        return <PaypalForm onDirectionsChange={setDirectionsData} />;
      case "maps":
        return <MapsForm onDirectionsChange={setDirectionsData} />;
      default:
        return <UrlForm onDirectionsChange={setDirectionsData} />;
    }
  };

  return (
    <div className="v-card-container">
      <header className="page-header">
        <p className="eyebrow">
          <FontAwesomeIcon icon={faQrcode} /> QR Code Generator
        </p>
        <h1>Choose what kind of QR code you want to make.</h1>
        <p className="page-copy">
          Generate QR codes for websites, contacts, payments, and more. All
          codes are customizable and downloadable as PNG images.
        </p>
      </header>

      <div
        className="generator-switcher"
        role="tablist"
        aria-label="QR generator types"
      >
        {generatorOptions.map((option) => (
          <button
            key={option.type}
            type="button"
            className={
              generatorType === option.type
                ? "option-card is-active"
                : "option-card"
            }
            onClick={() => {
              setGeneratorType(option.type);
              setDirectionsData(null);
            }}
          >
            <div className="option-icon">
              <img
                src={option.logo}
                alt={option.title}
                className="option-logo"
              />
            </div>
            <span className="option-title">{option.title}</span>
          </button>
        ))}
      </div>

      {renderForm()}
      {directionsData && (
        <Directions
          downloadFileName={directionsData.downloadFileName}
          qrCodeUrl={directionsData.qrCodeUrl}
        />
      )}
      <footer className="site-footer">
        <div className="social-links" aria-label="Social media links">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <FontAwesomeIcon icon={faFacebook} />
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedinIn} />
          </a>
          <a
            href="https://x.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <FontAwesomeIcon icon={faXTwitter} />
          </a>
        </div>

        <p className="footer-copy">
          &copy; {currentYear} QR Code Generator. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
