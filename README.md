# QR Code Generator React

A React + TypeScript + Vite app for generating downloadable QR codes for links, contacts, events, messages, payments, WiFi access, and map destinations.

The app now includes 12 QR generator modes from one interface:

- Website URL
- vCard contact
- Plain text
- Calendar event
- Email
- Phone call
- Maps location
- SMS
- WhatsApp
- WiFi
- Bitcoin
- PayPal

## Features

- Generate QR codes from multiple content types in a single app
- Download every generated QR code as a PNG
- Add a built-in mode icon to the center of the QR code
- Upload a custom logo with click-to-upload or drag and drop
- Copy a hosted image URL example for uploaded QR assets
- Copy a hosted HTML embed snippet
- Copy an inline HTML embed snippet using the generated data URL
- Automatic `.vcf` download for contact QR codes
- Automatic `.ics` download for event QR codes
- Animated QR preview panel with placeholder artwork
- Responsive React UI with branded icon-based mode switching

## Supported QR Types

### Website

Generate a QR code for any URL. You can optionally add a label that is only used for the exported filename.

### vCard Contact

Creates a QR code from:

- name
- email
- phone

This mode also downloads a matching `.vcf` file automatically.

### Plain Text

Encodes any freeform text into a QR code.

### Event

Creates an event QR code from:

- optional filename label
- event name
- location
- start date and time
- end date and time
- description

This mode also downloads a matching `.ics` calendar file automatically.

### Email

Builds a `mailto:` QR code with:

- email address
- optional subject
- optional message body

### Phone

Builds a `tel:` QR code that opens the dialer with a phone number.

### Maps

Builds a Google Maps search URL from:

- optional filename label
- destination name
- street address
- city
- state or region
- postal code
- country

### SMS

Builds an SMS QR code with:

- phone number
- optional pre-filled message

### WhatsApp

Builds a WhatsApp chat QR code with:

- phone number
- optional pre-filled message

### WiFi

Builds a WiFi connection QR code with:

- network name
- password
- security type: `WPA`, `WEP`, or `nopass`

### Bitcoin

Builds a Bitcoin payment QR code with:

- wallet address
- optional amount
- optional label
- optional message

### PayPal

Builds a PayPal payment QR code with:

- PayPal email
- optional amount
- currency
- optional item name

## Shared QR Workflow

After generating any QR code, the app provides:

- a live QR preview
- PNG download
- a reset action for starting a new code
- an "Add Logo" action using the mode's built-in icon
- custom logo upload support
- drag-and-drop logo support
- copy-to-clipboard helpers for embed workflows

The embed guidance includes:

- a sample hosted image URL
- a sample hosted `<img>` snippet for a PNG you upload to your site or CDN
- an inline `<img>` snippet that uses the generated data URL directly

## Tech Stack

- React 19
- TypeScript
- Vite
- QRCode
- Font Awesome React

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Scripts

- `npm run dev` starts the Vite development server
- `npm run build` runs TypeScript compilation and creates the production build
- `npm run lint` runs ESLint
- `npm run preview` previews the production build locally

## Project Structure

```text
src/
  components/
    BitcoinForm.tsx
    Directions.tsx
    EmailForm.tsx
    EventForm.tsx
    MapsForm.tsx
    PaypalForm.tsx
    PhoneForm.tsx
    QRCodeResult.tsx
    QRImage.tsx
    SmsForm.tsx
    TextForm.tsx
    UrlForm.tsx
    useManagedQrCode.ts
    VCardForm.tsx
    WhatsappForm.tsx
    WifiForm.tsx
    qrDirections.ts
    qrHelpers.ts
  App.tsx
  App.css
  main.tsx
public/
  favicon.png
  logo/
```

## Notes

- Hosted image and embed examples use the placeholder domain `https://your-domain.com`. Replace that with your real public asset URL after uploading the PNG.
- The footer social links currently point to general platform homepages. Update them if you want them to link to real profiles or brand accounts.
- QR codes are generated client-side and exported as PNG data URLs in the browser.
- Logo uploads accept image files and currently enforce a 2 MB maximum size.

## License

This project is private unless you choose to add a license.
