# SmileCare Dental Studio – Premium Dental Clinic Website

> **Tagline:** Your Smile, Our Priority.  
> **Target Audience:** Dental Clinics, Private Practitioners, Cosmetic Dentists, Healthcare Business Owners.  
> **Production Target:** Hostinger Shared Hosting (Static SPA Deployment via `dist` & Apache `.htaccess`).

---

## 🌟 Executive Summary

**SmileCare Dental Studio** is a commercial-grade, responsive website designed specifically for modern dental clinics and healthcare practices. Built using modern frontend architecture (React.js, Vite, Tailwind CSS, Lucide Icons, React Router DOM, and React Hook Form), it delivers a clinical experience that builds patient trust, drives appointment bookings, and showcases treatments.

---

## 🎨 Brand Identity & Design System

- **Brand Personality:** Trustworthy, Modern, Compassionate, High-End, Patient-Centric.
- **Color Palette:**
  - **Primary (Deep Teal):** `#087F8C` — Conveys clinical authority, hygiene, and calm.
  - **Secondary (Soft Mint):** `#E8F7F5` — Soft, welcoming, and sterile without feeling cold.
  - **Accent (Warm Gold):** `#D6A85F` — Premium aesthetic touch for credentials, badges, and primary booking CTAs.
  - **Text (Dark Navy):** `#172B3A` — High-contrast typography for readability.
  - **Background:** `#FFFFFF` — Clean, modern canvas.
- **Typography:**
  - **Headings:** `Poppins` (Google Fonts, weights 600, 700, 800)
  - **Body:** `Inter` (Google Fonts, weights 400, 500, 600)

---

## 🚀 Key Website Features

1. **Sticky Header & Announcement Bar:**
   - Operating hours, studio location, and 24/7 emergency hotline.
   - Quick "Book Appointment" CTA button and mobile responsive drawer menu.

2. **Hero Section with High-Converting Trust Badges:**
   - Large dental clinic imagery with 4 trust indicators (Experienced Dentists, Modern Tech, Patient Focus, Comfortable Treatment).
   - Floating patient satisfaction badge (4.9/5 stars) and emergency dental availability tag.

3. **12 Comprehensive Dental Services:**
   - General Dentistry, Teeth Cleaning & Hygiene, In-Office Teeth Whitening, Dental Implants, Root Canal Treatment, Braces & Orthodontics, Cosmetic Dentistry, Dental Crowns & Bridges, Pediatric Dentistry, Wisdom Tooth Removal, Porcelain Veneers, Emergency Dental Care.
   - Category filtering (`Preventative`, `Cosmetic`, `Restorative`, `Orthodontics`, `Surgical`, `Pediatric`).
   - Dynamic procedure detail pages (`/services/:slug`) with step-by-step expectations, benefits checklist, pricing, and embedded booking form.

4. **Interactive Before & After Smile Comparison Slider:**
   - Allows prospective patients to drag or slide horizontally to compare real cosmetic veneer transformations and clear aligner outcomes.

5. **Board-Certified Doctor Profiles:**
   - Doctor photographs, credentials (DDS, DMD, MS, FAGD), clinical specializations, years of experience, biographies, languages spoken, in-office days, and 1-click booking link pre-selected for that clinician.

6. **Interactive Appointment Booking Form:**
   - Full validation for patient name, email, phone number, treatment selection, preferred doctor, date picker (disabling past dates), and time slot selector.
   - Submissions are logged in local state and `localStorage` with a custom confirmation screen displaying a unique reference number (`SCD-XXXXXX`).

7. **Gallery with Lightbox:**
   - Filterable by Clinic Interior, Treatment Rooms, Technology, Smile Makeovers, and Dental Team.
   - Click-to-open lightbox with keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`).

8. **Patient Testimonials & Reviews:**
   - Star ratings, treatment tags, verified patient badges, and an interactive "Leave a Review" modal.

9. **Contact & Location:**
   - Opening hours with weekend availability, full address, phone numbers, validated contact form, and interactive Google Maps iframe.

10. **Global Floating Helpers:**
    - Floating WhatsApp button with instant chat options.
    - Smooth scroll-to-top button.

11. **SEO & Structured Data:**
    - Open Graph & Twitter Cards.
    - Schema.org JSON-LD structured data for `Dentist` and `LocalBusiness`.
    - `robots.txt` and `sitemap.xml` in `public/` directory.

---

## 📁 Project Architecture

```text
├── public/
│   ├── .htaccess             # Apache rewrite rules & caching for Hostinger
│   ├── favicon.svg           # Custom dental studio SVG icon
│   ├── robots.txt            # Search engine crawler instructions
│   └── sitemap.xml           # XML sitemap for SEO indexing
├── src/
│   ├── assets/               # Static assets & media
│   ├── components/           # Reusable UI elements
│   │   ├── AppointmentForm.jsx     # Form with validation & confirmation modal
│   │   ├── BackToTop.jsx           # Floating scroll-to-top button
│   │   ├── BeforeAfterSlider.jsx   # Interactive before/after drag comparison
│   │   ├── DoctorCard.jsx          # Clinician profile card
│   │   ├── FaqAccordion.jsx        # Smooth accordion for FAQs
│   │   ├── Footer.jsx              # Footer with links, hours, credentials
│   │   ├── Lightbox.jsx            # High-res photo viewer
│   │   ├── Navbar.jsx              # Sticky header with mobile drawer
│   │   ├── PageHeader.jsx          # Uniform page hero with breadcrumbs
│   │   ├── ServiceCard.jsx         # Card for dental treatments
│   │   ├── TestimonialCard.jsx     # Card for patient reviews
│   │   └── WhatsAppButton.jsx      # Floating WhatsApp chat widget
│   ├── data/                 # Modular mock data models
│   │   ├── clinicInfo.js     # Address, phone numbers, hours, stats
│   │   ├── doctors.js        # Doctor bios, credentials, availability
│   │   ├── faq.js            # General clinic FAQs
│   │   ├── gallery.js        # Clinic photos & categories
│   │   ├── services.js       # All 12 dental treatments & procedures
│   │   └── testimonials.js   # Patient reviews & ratings
│   ├── layouts/
│   │   └── MainLayout.jsx    # Top-level shell (Navbar, ScrollToTop, Outlet, Footer)
│   ├── pages/                # Route view components
│   │   ├── About.jsx         # Heritage, philosophy, modern tech, team
│   │   ├── Appointment.jsx   # Scheduling page with checklist & form
│   │   ├── Contact.jsx       # Location, hours, map, contact form
│   │   ├── Doctors.jsx       # Doctor roster & academic qualifications
│   │   ├── Gallery.jsx       # Virtual tour & smile transformations
│   │   ├── Home.jsx          # Comprehensive homepage
│   │   ├── NotFound.jsx      # 404 error handler
│   │   ├── ServiceDetails.jsx# Dynamic single treatment page
│   │   ├── Services.jsx      # All 12 services with category filter
│   │   └── Testimonials.jsx  # Reviews, ratings breakdown & review modal
│   ├── App.jsx               # React Router DOM route hierarchy
│   ├── index.css             # Tailwind base, utilities, custom components
│   └── main.jsx              # React 18 DOM mount point
├── index.html                # HTML5 root with SEO metadata & JSON-LD
├── package.json              # Scripts and production dependencies
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.js        # Tailwind theme tokens & color definitions
├── vite.config.js            # Vite build configuration (base: '/')
└── README.md                 # Complete documentation & deployment guide
```

---

## 💻 Local Development Instructions

### 1. Prerequisites
- Node.js (version 18.x, 20.x, or 22+)
- npm (version 9+)

### 2. Installation
```bash
# Clone or navigate to the project directory
cd "Dental Clinic"

# Install dependencies
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Create Production Build
```bash
npm run build
```
This produces an optimized, minified `dist` directory ready for deployment.

---

## 🌐 Hostinger Deployment Guide (Step-by-Step)

The project is pre-configured specifically for **Hostinger Shared Web Hosting** (Single, Premium, or Business Web Hosting).

### Why Hostinger?
Hostinger runs on LiteSpeed/Apache web servers that support `.htaccess` files. Because this is a Single Page Application (SPA) using React Router, any direct navigation (e.g. `https://yourdomain.com/services/dental-implants`) or page refresh requires the server to redirect the request to `index.html`. Our included `.htaccess` file handles this automatically!

---

### Step 1: Run the Production Build
Before uploading, build the application locally:
```bash
npm run build
```
Verify that the `dist` directory has been created and contains:
- `assets/` (bundled JS and CSS)
- `index.html`
- `.htaccess` *(Crucial: hidden files on some systems; ensure it is present)*
- `robots.txt`
- `sitemap.xml`
- `favicon.svg`

---

### Step 2: Access Hostinger hPanel
1. Go to [https://hostinger.com](https://hostinger.com) and log in to your account.
2. In the **hPanel** dashboard, navigate to **Websites** and click **Manage** next to your domain name.

---

### Step 3: Open the File Manager
1. In the sidebar or search bar, locate **File Manager** (Files -> File Manager).
2. Choose **Access files of [your-domain]**.
3. Open the `public_html` directory:
   - Path: `/home/uXXXXXXX/public_html/`
4. If `public_html` contains a default Hostinger placeholder file (`default.php` or `index.php`), **delete or rename** it so it does not conflict with `index.html`.

---

### Step 4: Upload the Contents of `dist`
> **Important:** Do NOT upload the `dist` folder itself. Upload the **contents** inside `dist` directly into `public_html`.

**Method A: Using Hostinger File Manager (Quickest)**
1. On your computer, open the `dist` folder.
2. Compress all files inside `dist` into a `.zip` archive (e.g., `dist-files.zip`).
3. In Hostinger File Manager inside `public_html`, click the **Upload** icon in the top toolbar and select **File**.
4. Select `dist-files.zip`.
5. Once uploaded, right-click `dist-files.zip` in File Manager and select **Extract**.
6. Set the extraction destination to `/public_html`.
7. Delete the uploaded `.zip` file after extraction.

**Method B: Using FTP (FileZilla / WinSCP)**
1. In Hostinger hPanel, search for **FTP Accounts** to find your FTP host, username, and password.
2. Connect using FileZilla or your preferred client.
3. Open `/public_html` on the remote server.
4. Drag and drop all files from your local `dist` folder into `/public_html`.

---

### Step 5: Verify the `.htaccess` File
Confirm that `.htaccess` exists in `/public_html`. If your system hid the file during zip creation, create a new file named `.htaccess` in `public_html` with these exact contents:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Force HTTPS
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Existing files/directories served directly
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # Fallback to index.html for client-side routing
  RewriteRule ^ index.html [L]
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 month"
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json image/svg+xml
</IfModule>
```

---

### Step 6: Verify SSL & Domain Setup
1. In hPanel, navigate to **Security -> SSL**.
2. Ensure **Let's Encrypt SSL** is active and marked as **Installed**.
3. Clear your browser cache and visit `https://yourdomain.com`.

---

### Step 7: Post-Deployment Verification Checklist
- [x] Homepage loads with all high-resolution imagery and fonts.
- [x] Navigation bar transitions smoothly between sections.
- [x] Direct navigation to internal routes works without 404 (e.g. test refreshing `https://yourdomain.com/services/dental-implants`).
- [x] Appointment request form validates required fields and generates a confirmation reference (`SCD-XXXXXX`).
- [x] Before & After interactive slider drags smoothly across desktop and mobile.
- [x] Lightbox modal opens when clicking gallery photos.
- [x] WhatsApp button opens WhatsApp Web or mobile app with custom inquiry message.
- [x] Click-to-call link triggers dialer with clinic phone number.
- [x] Google Maps embed displays accurately.
- [x] Mobile drawer navigation functions cleanly on smartphones and tablets.

---

## 🛠️ Customization Guide for Real Dental Clients

To adapt this website for an actual dental clinic client:

1. **Clinic Name & Details:** Edit `src/data/clinicInfo.js` to change the clinic name, address, phone number, emergency number, and WhatsApp link.
2. **Dentist Team:** Edit `src/data/doctors.js` with real physician photos, names, degrees, and bios.
3. **Services & Pricing:** Edit `src/data/services.js` to add, update, or remove treatments, prices, and procedure descriptions.
4. **Gallery Photos:** Update `src/data/gallery.js` with genuine photos of the clinic interior, operatory rooms, and certified before/after cases.
5. **Google Maps Embed:** In `src/pages/Home.jsx` and `src/pages/Contact.jsx`, replace the `src` attribute of the `<iframe>` with the embed URL generated from Google Maps for the client's actual address.

---

## 📄 License & Attribution

Designed and developed by the **Senior Healthcare Web Development & UI/UX Team**.  
All sample imagery is provided via high-resolution Unsplash medical photography under the Unsplash License. Suitable for commercial customization and production deployment.
