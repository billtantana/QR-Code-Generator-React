# QR Code Generator React

QR Code Generator React is a React + TypeScript + Vite app for creating branded QR codes from a single interface. It supports common sharing workflows like URLs, contact cards, events, messaging, payments, WiFi access, and map destinations, then lets you preview, customize, and download the result as a PNG.

## Highlights

- 12 QR generator modes in one app
- Live QR preview with downloadable PNG output
- Built-in center-logo action for each QR type
- Custom logo upload with drag-and-drop support
- QR color customization with a color picker
- Embed helpers for hosted image URLs and HTML snippets
- Auto-download support for `.vcf` and `.ics` companion files where relevant
- Responsive landing page sections for discovery and onboarding

## Supported QR Types

- Website URL
- vCard contact
- Plain text
- Calendar event
- Email
- Phone call
- SMS
- WhatsApp
- WiFi
- Bitcoin
- PayPal
- Maps location

## How It Works

1. Pick a QR type from the icon-based switcher.
2. Fill in the form fields for that content type.
3. Generate the QR code and preview it instantly.
4. Download the QR as a PNG.
5. Optionally add a built-in icon, upload your own logo, or change the QR color.
6. Copy hosted image or embed examples if you want to place the QR on a website.

## QR Mode Notes

### URL
Generates a QR code for any website link and supports a cleaner export filename.

### vCard
Builds a contact QR code and also downloads a matching `.vcf` file.

### Text
Encodes freeform text directly into a QR code.

### Event
Builds a calendar event QR code and also downloads a matching `.ics` file.

### Email
Creates a `mailto:` QR code with optional subject and body fields.

### Phone
Creates a `tel:` QR code for quick dialing.

### SMS
Creates an SMS QR code with an optional pre-filled message.

### WhatsApp
Creates a WhatsApp chat QR code with an optional pre-filled message.

### WiFi
Creates a QR code for WiFi credentials using `WPA`, `WEP`, or `nopass`.

### Bitcoin
Creates a Bitcoin payment QR code with optional payment metadata.

### PayPal
Creates a PayPal payment QR code with email, amount, currency, and item details.

### Maps
Builds a Google Maps search URL from destination details.

## Customization and Export

After generating a QR code, the app provides:

- PNG download
- Reset/start-over action
- Add Logo using the built-in icon for the active mode
- Upload your own logo image
- Drag-and-drop logo support
- QR color customization
- Copy-to-clipboard helpers for embed workflows

The embed section includes:

- A sample hosted image URL
- A sample hosted `<img>` snippet for a PNG uploaded to your site or CDN
- An inline `<img>` snippet that uses the generated data URL directly

## Tech Stack

- React 19
- TypeScript
- Vite
- `qrcode`
- Font Awesome React
- `react-color-palette`

## Getting Started

### Prerequisites

- Node.js 20 or newer is recommended
- npm 10 or newer is recommended

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` starts the Vite dev server
- `npm run build` runs TypeScript compilation and builds the production bundle
- `npm run lint` runs ESLint
- `npm run preview` serves the production build locally

## Verification

- There is currently no automated test suite in the project
- `npm run lint` is the main code-quality check
- `npm run build` is the best way to verify the production bundle still compiles

## Project Structure

```text
public/
  favicon.png
  images/
  logo/

src/
  components/
    BitcoinForm.tsx
    Directions.tsx
    EmailForm.tsx
    EventForm.tsx
    Footer.tsx
    GeneratorSwitcher.tsx
    Header.tsx
    HowToUse.tsx
    MapsForm.tsx
    PaypalForm.tsx
    PhoneForm.tsx
    QRCodeResult.tsx
    QRImage.tsx
    QRModes.tsx
    SmsForm.tsx
    TextForm.tsx
    UrlForm.tsx
    VCardForm.tsx
    WhatsappForm.tsx
    WifiForm.tsx
  hooks/
    useManagedQrCode.ts
  utils/
    qrDirections.ts
    qrHelpers.ts
  App.css
  App.tsx
  main.tsx
  react-color-palette-css.d.ts
```

## Implementation Notes

- QR codes are generated client-side in the browser.
- Downloads are delivered as PNG files using data URLs.
- Hosted image examples use `https://your-domain.com/images/...` as a placeholder.
- Custom logo uploads currently accept image files up to 2 MB.
- The app includes branded illustration and logo assets under `public/images` and `public/logo`.
- Several app assets are referenced with root-relative paths such as `/images/...` and `/logo/...`.
- The current Vite config does not set a custom `base`, so the app is easiest to deploy at the site root.
- If you need to deploy under a subpath, update the Vite `base` setting and confirm static asset paths still resolve correctly.

## License

This project is currently private unless you choose to add a license.
