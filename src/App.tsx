import "./App.css";
import { useRef, useState } from "react";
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
import type { QrDirectionsData } from "./utils/qrDirections";
import Footer from "./components/Footer";
import QRModes from "./components/QRModes";
import GeneratorSwitcher, {
  type GeneratorType,
} from "./components/GeneratorSwitcher";
import Header from "./components/Header";
import HowToUse from "./components/HowToUse";

// Orchestrates the active QR builder, preview directions, and landing-page sections.
function App() {
  const [generatorType, setGeneratorType] = useState<GeneratorType>("url");
  const [directionsData, setDirectionsData] = useState<QrDirectionsData | null>(
    null,
  );
  const generatorSwitcherRef = useRef<HTMLDivElement | null>(null);

  // Switches builder modes and clears any directions tied to the previous QR.
  const handleGeneratorChange = (nextType: GeneratorType) => {
    setGeneratorType(nextType);
    setDirectionsData(null);
  };

  // Selects a mode from the marketing section and scrolls back to the form area.
  const handleModeSelect = (nextType: GeneratorType) => {
    handleGeneratorChange(nextType);
    generatorSwitcherRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Renders the form that matches the currently selected generator type.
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
    <>
      <div className="v-card-container">
        <Header />

        <GeneratorSwitcher
          ref={generatorSwitcherRef}
          activeType={generatorType}
          onChange={handleGeneratorChange}
        />

        {renderForm()}

        {directionsData && (
          <Directions
            downloadFileName={directionsData.downloadFileName}
            qrCodeUrl={directionsData.qrCodeUrl}
          />
        )}
      </div>

      <QRModes onSelectMode={handleModeSelect} />

      <HowToUse />
      
      <Footer />
    </>
  );
}

export default App;
