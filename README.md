# Xen64 Technologies

Extract the full ZIP before opening START.html. This local directory links to the landing page, brand guide, original artwork, 3D models, templates, print materials, and social assets. LAUNCH.md contains suggested campaign copy and a demonstration plan.

## Website

Open index.html in a modern browser. All fonts and scripts are local. The 3D viewer requires WebGL and loads when opened. Both 3D models are downloadable by visitors. If you prefer to keep the models private, remove the download link and public GLBs and disable the viewer before publishing.

The form uses the visitor’s mail app and offers a copy option. There is no backend, inbox connection or automatic submission. Test a draft on your own phone and laptop before launch. Phone links initiate a call in a compatible device.

Publish only the extracted Xen64-Website.zip contents to a static host. Keep index.html, projects.html, contact.html, site.css, site.js, contact.js and assets together. No domain or hosting is configured. Once you have an address, set og:image in index.html to the full HTTPS URL of assets/preview.jpg and add a canonical URL. Do not publish the entire working folder.

## Editing

- Update contact.js for the company phone, email and leadership directory. A role without a direct phone number uses the company inbox. Edit index.html for on-page copy, address, navigation and metadata. Edit site.js for the project examples and service descriptions. The examples are suggestions. Confirm the proposed scope and FAQ before publishing.
- Logo files are redrawn from the supplied PNG. Compare artwork against brand/source/original.png before large-format fabrication. Use SVG for production. The GLBs are display assets. They have overlapping layers and are unsuitable for direct manufacturing.
- brand/source/prompts.md records the built-in ImageGen prompts for the four renders. The PNGs in brand/renders are visual concepts. Use the flat logos in brand/logos for production.
- The HTML guide uses desktop-sized pages. Use the PDF for scaled viewing. The print files use RGB. Confirm colour, stock and trim with your printer. The 95 × 57 mm business card includes 3 mm bleed on each edge around an 89 × 51 mm finished card. All dimensions are nominal. Check a physical proof and QR scan. Other print files have no added bleed.
- The Word and PowerPoint files use Arial for portability. Replace bracketed fields and verify pricing, pagination and slide 5 before sharing. Review contact details throughout the documents when changing the business information.

## Regenerate assets

The site works without build tools. To rebuild from the included source, install Node.js and Python. Run npm ci, then npm run build. This rebuilds the logos, viewer, document templates and print layouts from the source files. Keep copies of any customised outputs before rebuilding. The PNG renders remain unchanged.

With Google Chrome installed and the Python playwright package available, run npm run print for the PDFs and social image exports. The checks in npm test additionally use pymupdf, opencv-python and numpy. Run npm run pack:kit to refresh the two ZIP files. The website archive excludes the brand source, editable collateral and QA files.
