# Hospital pharmacy website, design 2

React + Vite + Tailwind CSS v4 + React Router. White and blue, card-style medicine list, bottom menu on phones.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # finished site in dist/
npm run preview  # check the finished site
```

## Folder structure

```
public/
  data/stock.csv      weekly medicine stock
  img/                photos
  .htaccess           page URLs on Hostinger / Apache
src/
  main.jsx            starts the app
  App.jsx             all page routes
  index.css           Tailwind theme: colours and fonts
  data/               site.json (client details), guides, policies, navigation
  context/            loads stock.csv and shares it with every page
  hooks/  lib/        page title, CSV reading, links
  components/
    layout/           Header, BottomTabs, HelpBanner, Footer
    home/             HomeHero, OverviewTiles, CategoryCircles, ShelfPreview
    guide/            MedicineGuide with its three tabs
    stock/            MedicineCard, StockFilters, PriceBars, ...
    ui/               Button, Tile, Section, SearchPill, Field, ...
  pages/              one file per page
```

## New pharmacy

1. `src/data/site.json`: name, licence numbers, holder, address, phone, WhatsApp (with 91), pharmacists, services, returns. Set `url` to the real domain, because the QR code is made from it. Set `sampleNote` to `""` once the details are real.
2. `public/data/stock.csv`: replace the sample medicines.
3. `src/index.css`: change the brand colours. `public/icon.svg`: change the logo.
4. Pharmacist photo: put it in `public/photos/` and set `"photo": "photos/name.jpg"`. Get the pharmacist's consent.
5. Run `npm run build`.

## Weekly stock update (no rebuild)

Open `stock.csv` in Excel, change the date in cell B1 and the rows, save as CSV UTF-8 and upload it to `data/stock.csv` on the hosting. Keep the column order. Every brand name must be different.
An optional 9th column `Photo` (for example `photos/dolnav.jpg`) shows a real pack photo.

## Hosting

- **Hostinger:** upload everything inside `dist/` to `public_html`, including the hidden `.htaccess` file. Without it, pages such as `/licence` give a 404 on refresh.
- **Vercel / Netlify:** connect the repository. The redirect files are already here.
- **Sub-folder:** set `base` in `vite.config.js`, and change `index.html` in the last line of `.htaccess` to the same folder path.

## Photos

Adobe Stock free-collection photos, file numbers: 383465757, 485711999, 331175275, 331265291, 570873695, 719030237, 526409588, 641582054, 282731750, 269992895, 281117823, 327131072, 484490931, 697966151.
