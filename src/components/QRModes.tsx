import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faQrcode,
  faEnvelope,
  faPhone,
  faFileText,
  faLink,
  faLocationDot,
  faCommentSms,
  faWifi,
} from "@fortawesome/free-solid-svg-icons";

import {
  faWhatsapp,
  faBitcoin,
  faPaypal,
} from "@fortawesome/free-brands-svg-icons";
import type { GeneratorType } from "./GeneratorSwitcher";

import QRCharacter from "/images/qr-character-01.png";

type QRModesProps = {
  onSelectMode: (mode: GeneratorType) => void;
};

// Presents the marketing grid of supported QR modes and makes each card selectable.
function QRModes({ onSelectMode }: QRModesProps) {
  // Returns click and keyboard handlers for a single QR mode card.
  const createModeHandlers = (mode: GeneratorType) => ({
    onClick: () => onSelectMode(mode),
    onKeyDown: (event: React.KeyboardEvent<HTMLLIElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelectMode(mode);
      }
    },
    role: "button" as const,
    tabIndex: 0,
  });

  return (
    <div className="qr-modes-container">
      <div className="v-card-container">
        <div className="qr-mode-header-container">
          <div className="qr-header-header">
            <h2>
              <FontAwesomeIcon icon={faQrcode} /> What type of QR Codes can I
              create?
            </h2>
            <p>
              There are several types of QR codes you can create, each designed
              for a specific purpose:
            </p>
          </div>
          <img
            src={QRCharacter}
            alt="QR code character"
            className="qr-character"
          />
        </div>
        <ul className="qr-modes-list">
          <li className="qr-mode" {...createModeHandlers("url")}>
            <strong>
              <FontAwesomeIcon icon={faLink} /> Websites
            </strong>
            <p>
              Direct users to any URL, whether it's a landing page, online
              store, or digital menu.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("vcard")}>
            <strong>
              <FontAwesomeIcon icon={faFileText} /> vCard
            </strong>
            <p>
              Instantly share your contact details — name, phone number, email,
              and more — straight to someone's phone.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("text")}>
            <strong>
              <FontAwesomeIcon icon={faFileText} /> Text
            </strong>
            <p>
              Display a short message or set of instructions directly on the
              scanner's screen, no internet required.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("event")}>
            <strong>
              <FontAwesomeIcon icon={faCalendarDays} /> Event
            </strong>
            <p>
              Share event details such as date, time, and location, and make it
              easy for others to add it to their calendar.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("email")}>
            <strong>
              <FontAwesomeIcon icon={faEnvelope} /> Email
            </strong>
            <p>
              Open a pre-filled email draft with the recipient address and
              subject line already set.
            </p>
          </li>

          <li className="qr-mode" {...createModeHandlers("phone")}>
            <strong>
              <FontAwesomeIcon icon={faPhone} /> Phone
            </strong>
            <p>
              Prompt the scanner to call a preset phone number with a single
              tap.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("maps")}>
            <strong>
              <FontAwesomeIcon icon={faLocationDot} /> Maps
            </strong>
            <p>
              Pin a specific location and let users open it instantly in their
              preferred maps app — perfect for venues or storefronts.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("sms")}>
            <strong>
              <FontAwesomeIcon icon={faCommentSms} /> SMS
            </strong>
            <p>
              Trigger a text message with a pre-filled number and message body,
              ready to send.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("whatsapp")}>
            <strong>
              <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
            </strong>
            <p>
              Open a WhatsApp chat with a specific contact or business account
              instantly.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("wifi")}>
            <strong>
              <FontAwesomeIcon icon={faWifi} /> WiFi
            </strong>
            <p>
              Let guests connect to your network without typing a password —
              ideal for homes, cafés, or offices.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("bitcoin")}>
            <strong>
              <FontAwesomeIcon icon={faBitcoin} /> BitCoin
            </strong>
            <p>
              Share your Bitcoin wallet address so others can send you
              cryptocurrency quickly and accurately.
            </p>
          </li>
          <li className="qr-mode" {...createModeHandlers("paypal")}>
            <strong>
              <FontAwesomeIcon icon={faPaypal} /> PayPal
            </strong>
            <p>
              Share your PayPal.Me link so others can send payments with ease.
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default QRModes;
