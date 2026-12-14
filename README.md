# QR Studio 📱

**In one sentence:** QR Studio is a free, privacy-friendly website that turns
links, messages, Wi-Fi networks, contacts, events and other information into
QR codes you can verify, download, copy and print without a subscription.

![QR Studio 3 showing a verified club registration QR code](screenshot.png)

You pick what you're sharing, type it in, and a QR code appears. Give it a
color, a name, and a size that fits your poster, then download it or add it
to a print queue. The code is yours to keep.

The idea came from a friend who regularly makes school posters and kept
running into QR code websites that wanted a subscription. QR Studio grew
out of the author's earlier [WiFi QR Code Generator](https://github.com/SVerma2696/WiFi_QRCode),
expanding that project's Wi-Fi, privacy and printing features into a more
general tool for students, educators and clubs.

---

## ✨ New in QR Studio 3

* **Verify before sharing.** Read the rendered QR image back and compare
  the recovered text with what you entered. Use the browser's native
  barcode detector where available, otherwise a bundled clean-image reader.
* **Five new QR types.** Calendar events, contact cards, phone calls,
  text messages (SMS), and map locations join the original four types.
* **CSV import.** Fill the existing 60-card queue from a spreadsheet.
* **Print layouts.** Choose 1, 2, 4 or 6 cards per sheet, Letter or A4,
  and optional dashed cut lines.
* **Better exports.** Copy a PNG directly, use a transparent background,
  give files meaningful names, or choose rounded or dot modules.
* **Installable website.** A manifest, app icons and service worker let
  supported browsers install the hosted app and use it offline after caching.
* **Smaller codes for some inputs.** The encoder now chooses numeric,
  alphanumeric or UTF-8 byte mode for the entire payload.
* **A safer Wi-Fi template.** Network names are limited by UTF-8 bytes,
  not JavaScript character count.
* **Engineering checks.** Automated tests exercise the actual encoding
  and decoding logic, and GitHub Actions runs the suite on pushes and PRs.

---

## 🌐 How to Access

**[Open QR Studio](https://sverma2696.github.io/QR-Studio/)**

Once GitHub Pages is deployed, no account, installation, payment or API key
is needed. Open the link in a modern browser on a computer, phone or tablet.
You can also download the repository and open `index.html` locally.

### 📲 Install it (optional)

1. Open the hosted website while connected to the internet.
2. In Chrome or Edge, use the install icon in the address bar or the browser
   menu's **Install app** / **Install QR Studio** option, if available.
3. On iPhone or iPad, use Safari → Share → **Add to Home Screen**.
4. On Android, use the browser's **Install app** or **Add to Home screen**.
5. After the first successful load and service worker installation, the
   app files can be served from the local cache. Test by opening the app
   while offline.

Installation, storage and offline behavior depend on the browser and its
settings. A local HTML file can generate QR codes offline without a service
worker; installation and clipboard image support require an appropriate
secure browser context.

---

## 📱 How to Use

### 1. Pick what you're sharing

| Type | What you enter | What a compatible scanner offers |
| --- | --- | --- |
| Link | Website URL, event sign-up or Google Form | Open the website |
| Text | Plain text | Display the message |
| Wi-Fi | SSID, security, password and hidden status | Join a network |
| Email | Address, optional subject and body | Compose an email |
| Event | Title, start, end and optional location | Add a calendar event |
| Contact | Name, optional phone, email and role | Save a contact |
| Call | Phone number | Open the dialer |
| SMS | Phone number and optional message | Compose a text message |
| Map | Address or place name | Open a Google Maps search |

The calendar form interprets the entered times in your device's time zone
and encodes them in UTC. Check your device's time zone before making an event
poster. Different phone cameras and apps support different QR payloads; some
will display raw text rather than offer an automatic action.

### 2. Make it yours

Choose foreground and background colors, PNG resolution (512, 1024, 2048 or
4096 pixels), error correction (L, M, Q or H), and a module shape.
Square modules on a light background are the recommended choice for printed
posters. Rounded and dot styles keep the three finder patterns solid, but
may be harder for some scanners to read.

Transparent exports omit the background in PNG and SVG. Put them on a solid,
light surface and preserve the four-module quiet zone. Print cards always
use an opaque background (white if transparent export is selected).

Your appearance settings and light/dark mode are remembered locally. Use
**Reset appearance** to restore the defaults.

### 3. Verify and download

1. Click **Verify scan** to read the rendered image. A successful check
   means the recovered payload exactly matches the original.
2. Optionally enter a **Card title / download name**, such as `Club Fair RSVP`.
3. Click **Download PNG**, **Download SVG**, or **Copy image**.
4. Put the image on your poster and scan-test the final design at its actual
   printed size and viewing distance.

| Format | Best for |
| --- | --- |
| PNG | Canva, slides, documents and everyday designs |
| SVG | Vector editing and large prints |
| Copy image | Pasting directly into a supported application |

The verification uses the same raster rendering as PNG export. Transparent
codes are checked on white; the actual poster background can still affect
scanning. A successful digital check is not a guarantee of physical scanning.
If the browser denies image clipboard access, download the PNG instead.

### 🔍 Decode an existing QR image

In section 05, choose a PNG, JPEG or WebP image. The app displays the decoded
text without opening it or following links automatically. The native
BarcodeDetector API is used when supported. The bundled fallback reads clean,
straight, square images with intact modules and common encoding modes. It
checks Reed–Solomon parity but does not repair damaged data or correct angled
photographs. No image is uploaded to a remote service.

### 🖨️ Print cards and import a CSV

Enter a card title and click **Add to queue**. Repeat until you have the
cards you need. You can remove individual cards, clear the queue, or choose
**Print all cards**. The queue is temporary and is cleared on reload.

For bulk creation, click **Download example CSV** or make a UTF-8 CSV with
exactly these three columns:

```csv
type,title,data
url,Club registration,https://example.com/club
text,Room 101,"Welcome, everyone!"
phone,Club office,+15551234567
map,Meeting location,Campus Center
email,Contact us,club@example.com
```

The import accepts `url` (or `link`), `text`, `wifi`, `email`, `event`,
`contact`, `phone`, `sms`, and `map`. For Wi-Fi, event and contact, the data
column must contain the already formatted WIFI, iCalendar or vCard payload.
Use **Copy QR data** to obtain that payload; quote multiline or comma-containing
values in the CSV and double any embedded quote characters. Imported raw
payloads receive basic format checks, not full semantic validation. Duplicate
payloads and invalid rows are skipped, and a summary shows why.

Select 1, 2, 4 or 6 cards per page, Letter or A4, and optionally cut lines.
Use the corresponding paper size in the browser print dialog and disable
browser-added headers/footers if needed. Print or save as PDF. Always
check the print preview before sending a large batch to a printer.

### 🎨 Putting a QR code on a Canva poster

1. Paste your club sign-up link into **Link**.
2. Keep a dark foreground and light background.
3. Select 2048 px, give the file a recognizable title and verify the code.
4. Download the PNG or copy it into your design where supported.
5. Preserve the quiet border and don't stretch the code.
6. Scan the finished poster and check that the destination is public.

---

## ⚙️ Features

* Nine QR payload types, live preview and validation.
* Unlimited, static QR codes with no QR service expiration.
* PNG, SVG, image clipboard and raw payload clipboard exports.
* Color contrast warnings, four error correction levels, three module styles,
  transparent exports and title-based filenames.
* Local verification and image decoding with a native/fallback architecture.
* Persistent appearance preferences, light/dark mode, opt-in Wi-Fi settings,
  show/hide password, hidden network support and password-free templates.
* A 60-card temporary queue, CSV import, duplicate detection, individual
  removal, readable Wi-Fi password opt-in, and flexible print layouts.
* Installable app shell, offline cache, bundled encoder and reader.
* No third-party runtime CDN, backend, analytics or accounts.
* Dependency-free Node.js tests and a GitHub Actions test workflow.

---

## 📂 Project Structure

Already using the website? This is a map of the code for developers.

```text
QR-Studio/
├── index.html               Entire generator UI, styles, encoder and reader.
├── manifest.webmanifest      Installable app metadata.
├── sw.js                    App-shell service worker and offline cache.
├── icon-192.png              App icon and favicon.
├── icon-512.png              Large app / maskable icon.
├── screenshot.png           Real browser screenshot for this README.
├── qr-logic.test.cjs         Tests actual input and formatting logic.
├── qr-e2e.test.cjs           Encoder → raster → decoder tests.
├── .github/workflows/
│   └── tests.yml            Runs node --test on pushes and pull requests.
├── README.md                This guide.
├── LICENSE                  MIT license for the project's own code.
├── THIRD-PARTY-LICENSE.txt    Existing bundled encoder license notices.
└── .nojekyll                Serve files directly on GitHub Pages.
```

The generator still has no build step. The core HTML works as a local file.
The PWA assets are separate because service workers and manifests need to be
served as web resources.

---

## 🚀 How to Run

### 1. Clone this repository

```bash
git clone https://github.com/SVerma2696/QR-Studio.git
cd QR-Studio
```

Or choose **Code → Download ZIP** on GitHub and extract the files.

### 2. Open it

Double-click `index.html` to use the generator locally. To develop with
service worker support, serve the folder using VS Code Live Server or, if
Python is installed, run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/` in your browser. No Python or Node.js is
required for the hosted website itself.

### 3. Check your changes

With Node.js 22 installed, run:

```bash
node --test
```

The suite contains 31 tests (18 pure logic and 13 encoder/decoder tests).
It loads the actual named scripts from `index.html`, rather than copying
application functions into the tests. The raster tests cover all nine QR
types at all four error-correction levels, Unicode, numeric/alphanumeric
modes, dot modules and corruption rejection. These are deterministic
synthetic-image tests; they are not a full physical scanner test.

GitHub runs the same command automatically in `.github/workflows/tests.yml`.
Before release, also test real PNG/SVG downloads, CSV import, print preview,
mobile layouts, image clipboard and offline reloads in your own browser.

---

## 🚀 Hosting on GitHub Pages

Keep the files at the repository root, commit and push them to `main`.
Under **Settings → Pages**, select **Deploy from a branch → main → / (root)**.
The website address stays the same:

**<https://sverma2696.github.io/QR-Studio/>**

To publish updates from your local repository:

```bash
git status
git add .
git commit -m "Update QR Studio"
git push origin main
```

The test workflow is separate from GitHub Pages deployment. The service
worker fetches the canonical HTML online and falls back to the cached copy
offline. Bump its cache name when changing app assets. If an older installed
version persists, reload online; if necessary clear the site's cached data
or unregister the service worker in browser developer tools.

---

## 🔌 System Integrations (Data Flow)

### Generation and verification

```text
Form input → QRLogic.build() → UTF-8 payload
                              ↓
                  QREngine (numeric / alpha / byte)
                              ↓
                Error correction + mask + QR matrix
                              ↓
                     SVG preview / PNG canvas
                              ↓
             BarcodeDetector or local QRRead reader
                              ↓
                     Exact payload comparison
```

### Batch printing

```text
Current form or CSV → validation → encoding → temporary queue
                                               ↓
                         layout + paper + cut lines → print / PDF
```

### Offline app shell

```text
HTTPS / localhost → service worker → cache HTML, manifest and icons
                                ↓
                 online: refresh HTML; offline: cached HTML
```

The service worker caches only app assets, not entered QR content or CSV
files. Navigation requests use the canonical HTML cache key without query
parameters. The original URL may still be visible in browser history or
server logs when a template is opened.

---

## 📘 Concepts Demonstrated

* **Protocol formatting:** URL, WIFI, mailto, iCalendar, vCard, tel and SMS
  payloads, with escaping and UTF-8 validation.
* **QR encoding:** Numeric mode packs three digits into ten bits;
  alphanumeric mode packs two characters into eleven bits; byte mode
  stores eight bits per byte. The encoder picks the appropriate single
  mode for the whole input, not a globally optimized mixed-mode sequence.
* **Error correction and masking:** Reed–Solomon parity, version selection,
  interleaving and mask scoring turn text into a valid QR matrix.
* **Raster decoding:** Sample a clean grid, recover format bits, identify
  function modules, reverse the mask, deinterleave, check parity and decode
  the original characters. The local reader does not correct corruption.
* **Raster/vector graphics:** One matrix powers PNG and SVG exports with
  integer-pixel raster rendering and an intact quiet zone.
* **Data processing:** Quoted CSV parsing, batch validation, deduplication
  and paginated print layout.
* **Progressive enhancement:** Optional native barcode and clipboard APIs,
  local fallbacks, service worker, and application manifest.
* **Automated tests:** Test actual application code and end-to-end raster
  round trips without external test libraries.

---

## 🔧 Requirements

* A modern JavaScript-enabled browser.
* HTTPS or localhost for PWA registration and secure browser APIs.
* Node.js 22 (or a compatible modern Node version) only for development tests.
* No npm install, backend, API key or paid service for everyday use.

---

## How the QR codes actually work

QR Studio generates **static codes**. They encode the actual destination
or information, not a managed redirect. A downloaded code does not expire
when the website closes, but a linked webpage can disappear or become private.

| Error correction | Approximate codeword recovery |
| --- | --- |
| L | 7% |
| M | 15% |
| Q | 25% |
| H | 30% |

Higher error correction usually makes a code denser. Keep a four-module quiet
zone, use high contrast, and test at the final printing size. These figures
refer to QR error-correction capability, not guaranteed damage tolerance.

---

## 🔒 Privacy & Security

Generation, scanning, imports and downloads run locally in your browser.
Wi-Fi passwords are not intentionally saved in preferences or template URLs.
The print queue is held in memory and discarded on reload. Anyone with a
Wi-Fi QR image can recover the credentials, so share it only with the
intended audience. Copying data or images may put it in your OS clipboard
history; downloaded files and print jobs can also contain sensitive data.
QR Studio does not automatically open decoded links. Treat unknown QR
contents as untrusted, and avoid publishing private information in posters.

---

## Known limits

* BarcodeDetector availability varies by browser and operating system.
  The offline reader is not a general-purpose photo scanner; it handles
  intact, straight, square QR images with supported modes. It is a small
  project-specific implementation, not jsQR.
* Calendar/contact/SMS support varies by camera app. Check on target devices.
* Transparent or decorative codes need more careful testing. No center logo
  is added; this keeps finder and data modules unobstructed.
* CSV import is capped at 60 unique queued cards and 1 MB per file. Raw
  Wi-Fi, calendar and contact payloads should be validated by their creator.
* PWA installation, actual offline cache behavior, clipboard and printer
  output depend on device/browser support. No analytics, dynamic redirects,
  synchronization or server-side storage are provided.
* The encoder optimizes entire numeric or alphanumeric inputs, not mixed
  segments or Kanji/ECI modes. The bundled reader supports modes 1, 2 and 4.

---

## 🎓 Credits & Professional Attributions

* **Author:** Saksham Verma.
* **Original project:** [WiFi_QRCode](https://github.com/SVerma2696/WiFi_QRCode).
* **QR encoder:** QRCode for JavaScript, Kazuhiko Arase, MIT; bundled from
  qrcode-terminal 0.12.0, with local changes for numeric/alphanumeric encoding
  explicit zero padding in the polynomial calculation, and a corrected
  version 15-H Reed–Solomon block table entry.
* **QR reader:** QR Studio's local clean-image decoder, built on the bundled
  QR format/block/mask helpers. Browser BarcodeDetector is optional.
* **Testing:** Node.js built-in test runner.

---

## License

The project's own code is available under the [MIT License](LICENSE).
Existing third-party components retain their own notices in
[THIRD-PARTY-LICENSE.txt](THIRD-PARTY-LICENSE.txt).
