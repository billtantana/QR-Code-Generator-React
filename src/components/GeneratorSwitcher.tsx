import { forwardRef } from "react";

export type GeneratorType =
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

type GeneratorSwitcherProps = {
  activeType: GeneratorType;
  onChange: (nextType: GeneratorType) => void;
};

// Displays the selectable QR mode buttons and forwards a ref for scroll targeting.
const GeneratorSwitcher = forwardRef<HTMLDivElement, GeneratorSwitcherProps>(
  ({ activeType, onChange }, ref) => {
    return (
      <div
        ref={ref}
        className="generator-switcher"
        role="tablist"
        aria-label="QR generator types"
      >
        {generatorOptions.map((option) => (
          <button
            key={option.type}
            type="button"
            className={
              activeType === option.type
                ? "option-card is-active"
                : "option-card"
            }
            onClick={() => onChange(option.type)}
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
    );
  },
);

GeneratorSwitcher.displayName = "GeneratorSwitcher";

export default GeneratorSwitcher;
