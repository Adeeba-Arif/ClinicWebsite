# Ali Homeopathic Clinic website

A fast, one-page clinic website built with [Astro](https://astro.build).
All clinic details (name, doctor, phone, WhatsApp, hours, services) live in **one file: `src/data/site.js`**.

## Folder structure

```
ali-homeopathic-clinic/
├── package.json            project settings and commands
├── astro.config.mjs        set your live website address here
├── public/                 favicon.svg, robots.txt
└── src/
    ├── data/site.js        EDIT THIS: all clinic content
    ├── layouts/Layout.astro   page head, SEO tags, Google clinic data
    ├── pages/index.astro   the home page
    ├── components/         Header, Footer, WhatsApp icon and floating button
    └── styles/global.css   colors, fonts, layout
```

## Step by step

### 1. Install Node.js (once)
Download the **LTS** version from https://nodejs.org (version 20 or newer) and install it.
Check it worked by opening a terminal and running `node -v`.

### 2. Open the project
Unzip the folder, open it in VS Code (or any editor), and open the terminal inside that folder.

### 3. Install the dependencies
```
npm install
```

### 4. Run the site on your computer
```
npm run dev
```
Open http://localhost:4321 in your browser. Changes you save appear automatically.

### 5. Add the missing details
Open `src/data/site.js` and fill in:
- `doctor.qualifications` (for example `'DHMS'`) and `doctor.experience`
- `about` (the clinic's story)
- `services` (change to what the clinic really offers)
- `whatsappMessage` (the text that is pre-filled when someone taps the WhatsApp icon)

The WhatsApp icon in the header and the floating button both open a chat with `whatsappNumber`.

### 6. Build the final site
```
npm run build
```
This creates a `dist/` folder, which is your finished website.

### 7. Put it online for free (pick one)

**Option A: Netlify drag and drop (easiest)**
1. Go to https://app.netlify.com/drop and sign up for free.
2. Drag the `dist` folder onto the page.
3. You get an address like `https://something.netlify.app`. In Site settings you can rename it to something like `ali-homeopathic-clinic`.

**Option B: Cloudflare Pages with GitHub (updates automatically)**
1. Upload this project to a GitHub repository.
2. In Cloudflare, go to Workers & Pages, then Create, then Pages, then connect your repository.
3. Build command: `npm run build`. Output directory: `dist`.
4. You get an address like `https://your-name.pages.dev`.

### 8. Set your real address
Open `astro.config.mjs`, replace the `site:` value with your live address, then run `npm run build` and upload again. This makes search engines show the correct link.

### 9. Add the website to Google Maps
1. Go to https://business.google.com and open the clinic's profile (claim and verify it if you haven't).
2. Choose **Edit profile**, then **Business information**, then **Contact**.
3. Paste your website address in the **Website** field and save.
It can take a few hours to a few days to appear on the listing.

## Later upgrades
- Buy a custom domain (such as `aliclinic.com`) and connect it in Netlify or Cloudflare.
- Add a CMS so staff can write blog posts without code.
- Add online booking or a patient login.
