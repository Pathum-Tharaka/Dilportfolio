# Dilki Karunarathna — Pharmacy Portfolio Website

A static, accessible, print-ready personal portfolio website for **H. W. Dilki Karunarathna**, a **BPharm (Hons)** graduate based in Brisbane, Queensland, seeking **Pharmacy Assistant** and **Dispensary Technician** roles.

Built purely with semantic HTML5, modern CSS, and vanilla JavaScript — with no build tools, no frameworks, and relative paths throughout for effortless hosting on GitHub Pages.

## Folder Structure

```text
.
├── index.html                          # Main single-page portfolio with SEO & Person JSON-LD
├── .nojekyll                           # Ensures GitHub Pages serves static files directly
├── README.md                           # Documentation & deployment guide
└── assets/
    ├── favicon.svg                     # Brand DK monogram favicon
    ├── Dilki_Karunarathna_Resume.pdf   # 2-page CV PDF for viewing & download
    ├── css/
    │   └── style.css                   # Healthcare editorial styles, responsive & print CSS
    ├── images/
    │   ├── profile.jpg                 # Hero arch portrait (from DSC07873.jpg)
    │   ├── DSC07873.jpg                # Gallery photo 1 (Convocation portrait)
    │   ├── DSC07898.jpg                # Gallery photo 2 (Academic regalia)
    │   ├── DSC07902.jpg                # Gallery photo 3 (BPharm Hons scroll)
    │   ├── DSC07916.jpg                # Gallery photo 4 (Convocation atrium)
    │   └── DSC08027.jpg                # Gallery photo 5 (Convocation celebration)
    └── js/
        └── main.js                     # Mobile menu, scroll-spy, reveal, lightbox & copy-email
```

## Updating the Profile Photo, Gallery, and CV

All photos and your 2-page resume PDF are already included in `assets/`:

1. **Profile Photo (`assets/images/profile.jpg`)**
   - Currently populated with `DSC07873.jpg` (your KDU graduation portrait).
   - To switch to another portrait, copy your preferred 4:5 photo to **`assets/images/profile.jpg`**.
   - If `assets/images/profile.jpg` is removed or fails to load, the hero arch automatically displays an editorial **DK** monogram fallback.

2. **Graduation Gallery (`assets/images/DSC07873.jpg`, `DSC07898.jpg`, `DSC07902.jpg`, `DSC07916.jpg`, `DSC08027.jpg`)**
   - Displayed in the **Bachelor of Pharmacy (Hons) Graduation Gallery** mosaic with an interactive full-size lightbox.

3. **Resume / CV PDF (`assets/Dilki_Karunarathna_Resume.pdf`)**
   - Contains your complete 2-page CV and powers the **View CV** and **Download CV** buttons.
   - To update it later, overwrite **`assets/Dilki_Karunarathna_Resume.pdf`** with the updated PDF file.

## Preview Locally

Because this is a pure static site, you can run any lightweight local HTTP server from the project root:

**Using Node.js (built-in / npx):**
```bash
npx serve .
```

**Or using Python (if installed):**
```bash
python -m http.server 8080
```

Then open the local URL printed in your terminal (e.g. `http://localhost:3000` or `http://localhost:8080`).

## Deploy to GitHub Pages

1. **Create a GitHub repository**
   - Sign in to GitHub and create a new public repository (for example, `dilki-karunarathna-portfolio` or `<your-username>.github.io`).

2. **Push your files**
   ```bash
   git add .
   git commit -m "Build pharmacy portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. **Open repository Settings > Pages**
   - In your GitHub repository, click **Settings** in the top navigation bar, then select **Pages** in the left sidebar.

4. **Deploy from the `main` branch root**
   - Under **Build and deployment > Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.

5. **Open the published URL**
   - Wait 1–2 minutes for the Pages deployment to finish, then visit the live URL shown at the top of **Settings > Pages**:
     - Project site: `https://<your-username>.github.io/<your-repo>/`
     - User site (`<username>.github.io`): `https://<your-username>.github.io/`

## Checklist for Updating Contact Details & Content

- [ ] **Profile photo**: Replaced `assets/images/profile.jpg` with a real portrait photo.
- [ ] **Resume PDF**: Replaced `assets/Dilki_Karunarathna_Resume.pdf` with your current CV.
- [ ] **Email address**: Check all `dilamanda24@gmail.com` occurrences in `index.html` (mailto links, `data-email` on the Copy button, and the JSON-LD `<script type="application/ld+json">` block).
- [ ] **LinkedIn URL**: Confirm `https://www.linkedin.com/in/dilki-karunarathna/` in the hero button, contact CTA button, and JSON-LD `sameAs` array.
- [ ] **Experience & Education dates**: Update timeline entries or current study status in `index.html` whenever roles or qualifications progress.
- [ ] **Social preview metadata**: Update `<title>`, `<meta name="description">`, and Open Graph (`og:*`) tags in `index.html` if your target role changes.
