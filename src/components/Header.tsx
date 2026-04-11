import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";

// Renders the hero copy that introduces the QR generator landing page.
function Header() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">
          <FontAwesomeIcon icon={faQrcode} /> QR Code Generator
        </p>
        <h1>QR Codes Built for Every Need</h1>
        <p className="page-copy">
          From website links and contact details to payments and beyond, we have
          a QR code type for every use case. Pick the one that fits your needs,
          make it your own, and download it as a PNG.
        </p>
      </header>
    </>
  );
}

export default Header;
