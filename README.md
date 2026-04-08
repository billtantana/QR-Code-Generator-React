# QR Builder

A React + TypeScript + Vite app for generating QR codes for either contact cards or plain URLs.

The project supports two flows:

- `vCard` mode: builds a QR code from contact data and also downloads a `.vcf` file.
- `URL` mode: builds a QR code for a website or page link without generating a contact file.

After a QR code is created, the app lets you:

- download the QR code as a PNG
- copy a hosted image URL example
- copy hosted embed HTML
- copy an inline embed snippet for quick use

## Features

- Two generator modes from one home screen
- vCard QR generation from name, email, and phone
- URL QR generation for any valid link
- PNG download for generated QR codes
- Automatic `.vcf` download for contact cards
- Copy-to-clipboard helpers for embed workflows
- Responsive layout with a styled result screen
- Font Awesome icons and Google Fonts integration

## Tech Stack

- React 19
- TypeScript
- Vite
- `qrcode`
- Font Awesome React packages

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

## Available Scripts

- `npm run dev` starts the Vite dev server
- `npm run build` runs TypeScript checks and creates a production build
- `npm run lint` runs ESLint
- `npm run preview` previews the built app locally

## How It Works

### vCard Mode

Users enter:

- name
- email
- phone number

The app converts that data into `VCARD` text, generates a QR code from it, and downloads a `.vcf` file for direct contact import.

### URL Mode

Users enter:

- an optional label
- a destination URL

The app generates a QR code directly from the URL and prepares PNG/export options without downloading a `.vcf`.

### Result Screen

Once a QR code is generated, the shared result view provides:

- QR preview
- QR PNG download
- upload guidance
- hosted image URL example
- hosted embed HTML example
- inline embed copy option

## Project Structure

```text
src/
  components/
    QRCodeResult.tsx
    UrlForm.tsx
    VCardForm.tsx
    qrHelpers.ts
  App.tsx
  App.css
  main.tsx
public/
  favicon.png
```

## Notes

- The social links in the footer currently use generic platform URLs. Replace them with your real profile links if needed.
- The hosted image URL and embed examples use placeholder domains like `https://your-domain.com/...`. Replace those with your real public image path after uploading the PNG.

## Future Ideas

- custom QR colors
- logo overlay support
- downloadable SVG output
- more complete vCard fields
- saved QR history

## License

This project is private unless you choose to add a license.
