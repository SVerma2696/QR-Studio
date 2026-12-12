# QR Studio 📱

**In one sentence:** QR Studio is a free website that turns links, text,
Wi-Fi details, and email addresses into downloadable QR codes without
making you pay for a subscription or sign up for an account.

You pick what you want to share, type or paste it in, and a QR code
appears as you go. Change the colors if you want it to match your poster,
pick an image size, and download it. That's it — the code is yours to
keep, print, and share.

The idea came from a friend who regularly makes school posters and kept
running into QR code websites that wanted a subscription. QR Studio was
built to make that one everyday job simple and free.

Under the hood, it's also an exercise in browser-side data encoding,
image generation, error correction, and responsive web design. All of
it lives in one HTML file, with no server to maintain and no outside
service needed to generate a code.

---

## ✨ New in QR Studio 2

QR Studio is the next step after the original
[WiFi QR Code Generator](https://github.com/SVerma2696/WiFi_QRCode).
It brings the original project's useful printing and Wi-Fi tools into
one generator for school posters, clubs, guest networks, and more.

- **Print one card or many.** Give a card a title and print it directly,
  or collect up to 60 different codes in a queue and print them together.
  The queue supports every QR type, not just Wi-Fi.
- **Light and dark mode.** Your interface theme, QR colors, PNG size,
  and error correction choice are remembered in your browser when storage
  is available. Changing the interface theme never changes your QR colors.
- **Optional Wi-Fi memory.** Remember the network name, security, and
  hidden-network setting only if you tick the checkbox. Passwords are
  never intentionally stored in browser preferences.
- **Safer template links.** Copy a template containing the network name,
  security type, and hidden status. Passwords are neither included nor
  read from the URL. A template may still reveal the network name.
- **Better Wi-Fi validation.** Missing credentials and oversized SSIDs
  are errors; unusual WPA or WEP key lengths are warnings, so the preview
  remains available. You can show or hide your password while editing.
- **Copy QR data and clear inputs.** Wi-Fi copying asks for confirmation
  because the encoded data can contain the password.
- **Tests against the actual app logic.** The Node test file reads the
  pure logic script inside `index.html`, instead of keeping a second
  copy that can drift out of sync.

The bundled encoder still needs no CDN, subscription, or backend. The
original Wi-Fi center logo was intentionally left out of QR Studio's
QR matrices to avoid obscuring modules; printed cards can have their own
readable title instead.

---

## 🌐 How to Access

You don't need to download an app, install anything, or type any code.
All you need is a web browser.

**[Open QR Studio](https://sverma2696.github.io/QR-Studio/)**

The link works once GitHub Pages has been enabled for this repository.

| Your device | What to do |
| --- | --- |
| Windows, Mac, or Linux | Open the website in your browser. |
| iPhone or iPad | Open the website in Safari or another modern browser. |
| Android phone or tablet | Open the website in Chrome or another modern browser. |

Bookmark the page if you make QR codes often. You can also add it to
your phone's home screen using your browser's menu.

Want a copy that you can open without internet access? See
[How to Run](#-how-to-run) below.

---

## 📱 How to Use

### 1. Pick what you're sharing

At the top of the generator, choose one of the four tabs:

| Type | What you enter | What happens when someone scans it |
| --- | --- | --- |
| Link | A website address, Google Form, event sign-up, or social profile | Their phone offers to open the link. |
| Text | A message or other plain text | Their scanner displays the text. |
| Wi-Fi | Network name, security type, and password (if needed) | Compatible phones offer to join the network. |
| Email | Recipient, optional subject, and optional message | A compatible email app opens a new draft. |

For a link, you can paste the whole address or just type the website's
name with its domain (like `example.com`). QR Studio adds `https://`
when you leave out the protocol.

Not sure where to start? Click **Try an example link** on the Link tab.

### 2. Make it yours

The QR code appears automatically as you enter your information.

- **QR color** — the color of the little squares that hold your data.
- **Background** — the color behind those squares and around the edge.
- **PNG resolution** — how many pixels wide and tall the downloaded PNG
  will be. Pick 512, 1024, 2048, or 4096.
- **Error correction** — how much extra information the code carries
  to help a scanner recover from damage or poor printing.

The defaults are a dark QR color, a white background, 2048 × 2048
pixels, and medium error correction. Click **Reset appearance** to get
those settings back without clearing what you typed.

### 3. Preview and download

Look at the live preview on the right (or farther down on a smaller
screen). When your code is ready, pick a download format:

| Format | Best for |
| --- | --- |
| PNG | Canva, school posters, slides, documents, and most everyday designs. |
| SVG | Large prints and design software that supports vector images. It stays sharp at any size. |

Click **Download PNG** or **Download SVG**. Your browser saves the image
just like any other download.

### 🖨️ Print a card or a whole sheet

1. Generate a QR code as usual.
2. Optionally enter a **Print card title** (for example, Club Fair).
3. Click **Print card** for one card, or **Add to queue** to collect more.
4. Change the input or type and add another card. Duplicate encoded data
   is rejected; remove the existing card first if you want to replace it.
5. Click **Print all cards**. Pick a printer or Save as PDF in the browser's
   print dialog. The interface is hidden from the printed output.

The queue holds up to 60 cards in memory and is cleared when the page
reloads. You can remove any card individually or clear the entire queue.
For Wi-Fi, a readable password is excluded from the card text unless you
explicitly opt in. The QR image itself still contains the password.

### 🎨 Putting your QR code on a Canva poster

1. Copy the link you want people to open (for example, an event RSVP
   form).
2. Paste it into QR Studio's **Link** tab.
3. Keep the default colors, or pick a dark color and a light background.
4. Pick **2048 × 2048 px** and click **Download PNG**.
5. Open your poster in Canva and go to **Uploads → Upload files**.
6. Pick the QR code image and place it on your poster.
7. Resize it without stretching, cropping, or covering its border.
8. Scan the finished poster with your phone before printing or sharing.

**One small but important thing:** if you're using a Google Form or
shared document, check that the people scanning the code actually have
permission to open it. A working QR code can't change a private file's
sharing settings.

---

## ⚙️ Features

* **Light and dark modes** — the interface theme is independent of QR colors.
* **Optional Wi-Fi preferences and password visibility** — remember
  non-password network details and reveal the password only when needed.
* **Password-free Wi-Fi template links** — reuse network settings without
  putting the password into a URL.
* **Single and batch printing** — up to 60 titled cards across all four
  QR types; duplicate detection and individual removal.
* **Copy encoded data** — inspect or reuse the payload with an explicit
  confirmation for Wi-Fi codes.

* **Four kinds of QR codes** — links, plain text, Wi-Fi credentials,
  and email drafts, all from the same page.
* **Unlimited generation** — no daily quota, account, subscription,
  paid upgrade, or API key.
* **Live preview** — the code updates as you type and change its
  appearance. There's no separate Generate button.
* **Custom colors** — change both the QR squares and the background.
  A warning appears when the colors are too similar or reversed.
* **Four PNG sizes** — 512, 1024, 2048, and 4096 pixels square.
* **Scalable SVG exports** — vector shapes rather than a fixed grid of
  image pixels, so they stay sharp when resized.
* **Four error correction levels** — choose between a simpler code and
  more redundancy for recovering damaged data.
* **A built-in quiet zone** — four small squares' worth of empty space
  around every code, so scanners can find its edges.
* **Input validation** — checks for invalid links, invalid email
  addresses, missing Wi-Fi passwords, and content that is too long.
* **A layout that fits your screen** — usable on desktop and mobile,
  with keyboard-accessible type tabs.
* **Private by design** — generation and downloads happen in your
  browser rather than on a QR code server.

---

## 📂 Project Structure

Already using the website? You can skip this part — it's a map of the
code for anyone curious about how it works.

```
QR-Studio/
│
├── index.html               The entire website.
│                            HTML: page layout and input fields.
│                            CSS: colors, cards, and responsive layout.
│                            JavaScript: QR encoding, validation,
│                            live preview, and image downloads.
│
├── qr-logic.test.cjs         Node tests of the actual embedded logic.
├── README.md                This guide.
├── THIRD-PARTY-LICENSE.txt  License notices for the bundled QR encoder.
└── .nojekyll                Tells GitHub Pages to serve the files as-is.
```

The QR encoder is bundled inside `index.html`, not fetched from a CDN.
There is no separate server, database, `node_modules` folder, or build
output to manage.

---

## 🚀 How to Run

### 1. Clone this repository

Open a terminal (the one inside VS Code works too) and run:

```bash
git clone https://github.com/SVerma2696/QR-Studio.git
cd QR-Studio
```

Don't have Git? On the repository's main page, click **Code → Download
ZIP**, then extract the ZIP file into a folder.

### 2. Open it

Double-click `index.html`. Your browser opens the full QR generator.

That's all — there are no dependencies to install and no build command.

### 3. Make changes (optional)

Open the project folder in VS Code and edit `index.html`. Save it, then
refresh your browser to see your changes.

If you prefer automatic refreshes, you can install the optional
**Live Server** extension in VS Code, right-click `index.html`, and
select **Open with Live Server**.

### Checking your changes

Before pushing a change to GitHub, try these checks in your browser:

- Generate a Link QR code and scan it with your phone. Make sure the
  destination is the same one you entered.
- Try the Text, Wi-Fi, and Email tabs with sample data.
- Download a PNG and SVG and check that both open correctly.
- Change the PNG resolution and check the downloaded image dimensions.
- Try two similar colors and check that the contrast warning appears.
- Clear the input, or enter an invalid address, and check that the
  download buttons are disabled.
- Resize the browser window to a phone-sized width and check that all
  controls remain usable.
- Open the local `index.html` file while offline and generate a code.

### Automated logic tests

Install Node.js 18 or newer if you want to run the tests (not needed for
website users). From the project folder:

```bash
node --test qr-logic.test.cjs
```

The 12 tests exercise the same pure `QRLogic` script the website runs:
URL validation, Unicode, Wi-Fi escaping and warnings, email formatting,
settings validation, password exclusion, safe templates, contrast, and
duplicate detection. No npm install is needed. Browser and physical
scan checks are still useful. There is no custom Actions test workflow.

---

## 🚀 Hosting on GitHub Pages

**In plain words:** GitHub Pages takes the files in this repository and
makes them available as an ordinary website. Because QR Studio doesn't
need a backend, a static site is all it needs.

### First-time setup

1. Create a public repository called `QR-Studio` on GitHub.
2. Put the project files in the root of the repository and commit
   them to the `main` branch.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**.
5. Pick `main` and `/ (root)`, then click **Save**.
6. When deployment succeeds, open the website link shown in Settings.

For this repository, the expected address is:

**<https://sverma2696.github.io/QR-Studio/>**

### 🔄 Getting new versions

The website doesn't have an installer or an auto-updater. When new code
is pushed to the publishing branch, GitHub Pages redeploys it. Visitors
can refresh the website to get the new version.

To publish an update from VS Code, run these commands one at a time:

```bash
git status
git add .
git commit -m "Update QR Studio"
git push
```

This assumes you've already connected your local repository to GitHub
and set up the upstream branch.

---

## 🔌 System Integrations (Data Flow)

This section is for developers who want to see how the pieces fit
together.

**In plain words:** QR Studio takes your input, turns it into the right
kind of text, asks the bundled QR encoder to turn that text into a grid
of squares, and then draws the grid as an image.

### Generation loop

```
User input (Link / Text / Wi-Fi / Email)
                    |
                    v
          QRLogic.build() [index.html]
      Format and validate the input
                    |
                    v
          TextEncoder (UTF-8 bytes)
                    |
                    v
          QREngine + QRLevels
      Select a QR version and build
       the error-corrected matrix
                    |
                    v
          update() [index.html]
       Build SVG paths and preview
```

### Download loop

```
Generated QR matrix + selected colors
                 |
       +---------+---------+
       |                   |
       v                   v
  Canvas rendering     svgMarkup()
       |                   |
       v                   v
   PNG Blob             SVG Blob
       |                   |
       +---------+---------+
                 |
                 v
         save() -> Browser download
```

No entered content needs to travel through a remote API for either
loop. GitHub Pages serves the website files; your browser does the
actual generation.

---

## 📘 Concepts Demonstrated

This section is a quick tour of the engineering ideas inside the
project, for anyone reading the code rather than just using it.

* **Data representation.** Links, text, Wi-Fi details, and email
  drafts become strings, which the browser converts into UTF-8 bytes.
  The bundled encoder converts those bytes into QR code data.
* **Error correction.** The encoder uses Reed–Solomon error correction,
  a mathematical way to recover information when some encoded data
  has been damaged.
* **QR version and mask selection.** The encoder chooses a code size
  that fits the data, then compares mask patterns to avoid awkward
  arrangements of dark and light squares.
* **Raster and vector graphics.** PNG exports use an HTML canvas;
  SVG exports describe the QR shapes using paths. Both come from the
  same matrix.
* **Integer pixel rendering.** PNG modules are drawn at whole-pixel
  widths with a centered border instead of being blurred by fractional
  scaling.
* **Event-driven programming.** Browser input events update the preview;
  changes while typing are briefly debounced to avoid unnecessary work.
* **Input validation and accessibility.** Inputs are checked before
  encoding, color contrast is measured, and the type tabs support
  keyboard navigation.
* **Static web architecture.** HTML, CSS, JavaScript, and the bundled
  encoder are enough to deliver the entire application without a
  server-side program.

---

## 🔧 Requirements

* A modern web browser with JavaScript enabled (Chrome, Edge, Firefox,
  Safari, or another compatible browser).
* Internet access to open the hosted website for the first time.
  A downloaded copy of `index.html` can run offline.
* Git and VS Code are optional, and only needed if you want to work
  on the source using those tools.
* No Python, Node.js, npm, database, API key, or paid service is needed
  to run the website.

---

## How the QR codes actually work

**In plain words:** a QR code is a little grid that stores information
in its dark and light squares. A camera reads the grid and turns those
squares back into the original information.

### Static vs. dynamic QR codes

| | Static (QR Studio) | Dynamic (redirect-based) |
| --- | --- | --- |
| What is encoded? | The original information or destination. | A redirect link managed elsewhere. |
| Can the destination be changed after printing? | Not the encoded address itself. | Often, if the redirect service supports it. |
| Does it depend on a QR service after creation? | No. | Yes. |
| Does QR Studio charge for it? | No. | QR Studio does not generate managed dynamic codes. |

QR Studio makes **static QR codes**. The code itself does not have an
expiration date. If QR Studio goes offline, a code you've already
downloaded still contains the same information.

A link can still stop working if its destination is deleted, expires,
changes address, or becomes private. QR Studio can't control that.

### Error correction

Think of error correction as adding spare information so a scanner
can work out what some damaged parts of a QR code were supposed to say.

| Level | Approximate codeword recovery | When to use it |
| --- | --- | --- |
| Low (L) | 7% | Clean digital displays and longer content. |
| Medium (M) | 15% | Everyday use; the default. |
| High (Q) | 25% | Printed material where extra redundancy is useful. |
| Maximum (H) | 30% | When extra redundancy is worth a potentially denser code. |

These percentages describe approximate recoverable codewords, not a
guarantee that you can cover that percentage of the picture. Damage
location, printing quality, and the scanner all matter.

A higher level can make the grid denser for the same information.
Don't assume the highest setting is always the easiest one to scan.

### The quiet zone

The empty border is part of the code's design. Scanners use it to
separate the grid from everything around it.

QR Studio adds a four-module quiet zone to every export. Keep it
intact when placing the code on a flyer or poster.

---

## 🔒 Privacy & Security

QR Studio does not have an account system, analytics scripts, a persistent QR
history, or a backend that receives the information you enter. The
encoder is bundled in the page, and image files are generated locally.

A few things to keep in mind:

- **Wi-Fi passwords are not encrypted by the QR code.** Anyone with
  the image can read the credentials. Only share networks you have
  permission to share.
- **Private text isn't private once you print it.** The same goes for
  personal links, tokens, and email contents. A QR code is a format for
  storing data, not a way to hide it.
- **Scanning a link is a separate action.** The destination website
  may have its own analytics, login requirements, or privacy policy.
- **Hosting is separate from generation.** GitHub may process ordinary
  request information when someone loads the hosted page. The
  generator itself does not send entered QR payloads to GitHub.

The app intentionally saves only appearance preferences and, if you
opt in, Wi-Fi SSID, security, and hidden status in localStorage. It does
not intentionally save passwords, link/text/email content, or the print
queue. Queued QR payloads and any optional printed password are held in
memory until removed or the page reloads. Browser autofill, clipboard
history, downloads, printouts and template URLs are separate things to
consider. Your downloaded images remain wherever your browser saved them.

---

## Known limits

**Can I edit a link after printing the QR code?**

No. The link is stored inside the code. Create a new code if the
address changes, or update the content at the original address.

**Why won't my code scan?**

Try a dark QR color on a light background, make sure the border isn't
cropped, and test it at the final printed size. Long content makes a
denser grid, so it may need to be printed larger.

**Why does it say my content is too long?**

QR codes only have so much room. The amount depends on the UTF-8
byte length and the error correction level. Shorten the text or use
a lower correction level. For long information, consider linking to a
public document instead.

**Does every phone understand Wi-Fi and email QR codes?**

Not necessarily. Different scanners handle these formats differently.
Unicode text and emoji interpretation can also vary between scanners.
Try the actual phone or scanner you'll be using.

**Can it track how many people scanned my poster?**

No. There is no redirect server or scan analytics built into QR Studio.

**Can it add logos, generate a CSV of codes, or manage dynamic links?**

No. QR Studio supports a manually assembled batch print queue, but not
CSV bulk import or managed dynamic links. Logos inside the QR matrix are
not supported, to avoid obscuring the encoded data.

---

## 🎓 Credits & Professional Attributions

QR Studio is a personal project by **Saksham Verma**, created to solve
an everyday problem for students and creators while demonstrating
client-side web development.

The QR encoding implementation uses **QRCode for JavaScript** by
**Kazuhiko Arase** (MIT license), bundled from
[`qrcode-terminal` 0.12.0](https://github.com/gtanner/qrcode-terminal).
The QR mathematics are provided by that library; the website supplies
the interface, payload formatting, validation, preview, and export
logic.

The term "QR Code" is a registered trademark of DENSO WAVE
INCORPORATED.

---

## License

The bundled third-party code and its license notices are documented in
[`THIRD-PARTY-LICENSE.txt`](THIRD-PARTY-LICENSE.txt).

The supplied project does not currently contain a separate license for
the original QR Studio website code. The third-party notices do not
automatically license the rest of the project.
