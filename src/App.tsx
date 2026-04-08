import "./App.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAddressCard, faLink, faQrcode } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import UrlForm from "./components/UrlForm";
import VCardForm from "./components/VCardForm";

type GeneratorType = "vcard" | "url";

function App() {
  const [generatorType, setGeneratorType] = useState<GeneratorType>("vcard");
  const currentYear = new Date().getFullYear();

  return (
    <div className="v-card-container">
      <header className="page-header">
        <p className="eyebrow"><FontAwesomeIcon icon={faQrcode} /> QR Builder</p>
        <h1>Choose what kind of QR code you want to make.</h1>
        <p className="page-copy">
          Build a contact QR for saving details instantly, or a URL QR for sending
          people straight to a page.
        </p>
      </header>

      <div className="generator-switcher" role="tablist" aria-label="QR generator types">
        <button
          type="button"
          className={generatorType === "vcard" ? "option-card is-active" : "option-card"}
          onClick={() => setGeneratorType("vcard")}
        >
          <span className="option-title">
            <FontAwesomeIcon icon={faAddressCard} />
            vCard
          </span>
          <small>Creates a contact QR and downloads the `.vcf` file.</small>
        </button>

        <button
          type="button"
          className={generatorType === "url" ? "option-card is-active" : "option-card"}
          onClick={() => setGeneratorType("url")}
        >
          <span className="option-title">
            <FontAwesomeIcon icon={faLink} />
            URL
          </span>
          <small>Creates a QR code for any website link without downloading a contact file.</small>
        </button>
      </div>

      {generatorType === "vcard" ? <VCardForm /> : <UrlForm />}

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
          <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X">
            <FontAwesomeIcon icon={faXTwitter} />
          </a>
        </div>

        <p className="footer-copy">&copy; {currentYear} QR Builder. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
