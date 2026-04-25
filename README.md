# Lumière — Hair Salon & Academy

A complete, production-ready React website for a premium hair salon and professional hair academy.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 + Vite |
| Styling | Tailwind CSS (custom design system) |
| Routing | React Router v6 |
| Backend / DB | Firebase Firestore |
| Authentication | Firebase Auth (Email/Password) |
| Icons | Lucide React |
| Fonts | Playfair Display · Cormorant Garamond · DM Sans |

---

## Project Structure

```
hair-salon/
├── .env.example               ← Copy to .env and fill credentials
├── .gitignore
├── firestore.rules            ← Paste into Firebase Console → Rules
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx                ← All routes + layout wrappers
    ├── main.jsx
    ├── index.css              ← Global styles, design tokens, animations
    ├── components/
    │   ├── Badge.jsx          ← Status badge (gold / green / amber / red)
    │   ├── Footer.jsx         ← Site-wide footer with links & contact
    │   ├── Lightbox.jsx       ← Full-screen before/after image viewer
    │   ├── Loader.jsx         ← Branded loading spinner
    │   ├── Navbar.jsx         ← Sticky responsive navigation
    │   ├── PageHeader.jsx     ← Dark hero header for inner pages
    │   ├── ProtectedRoute.jsx ← Auth guard for admin routes
    │   ├── ScrollToTopBtn.jsx ← Floating scroll-to-top button
    │   ├── SectionWrapper.jsx ← Consistent section padding/max-width
    │   ├── ServiceCard.jsx    ← Service card (2 variants: full / compact)
    │   ├── TestimonialCard.jsx← Client review card with star rating
    │   └── WhatsAppButton.jsx ← Floating WhatsApp CTA with tooltip
    ├── context/
    │   ├── AuthContext.jsx    ← Firebase Auth provider + login/logout
    │   └── ToastContext.jsx   ← Toast notification system (success/error/warn)
    ├── data/
    │   └── dummyData.js       ← Services, portfolio, bookings, testimonials
    ├── firebase/
    │   └── config.js          ← Firebase init (reads from .env)
    ├── hooks/
    │   ├── useBookings.js     ← Fetch/add bookings (Firestore + demo fallback)
    │   └── useScrollAnimation.js ← IntersectionObserver scroll reveals
    └── pages/
        ├── Home.jsx           ← Hero, stats, services, story, testimonials, CTA
        ├── Services.jsx       ← Full services + academy table + process steps
        ├── Portfolio.jsx      ← Before/after gallery with filter + lightbox
        ├── Pricing.jsx        ← Value packages + à la carte + academy fees
        ├── Booking.jsx        ← Appointment form → Firestore + toast feedback
        ├── Contact.jsx        ← Contact info, message form, FAQ accordion
        ├── AdminLogin.jsx     ← Secure admin sign-in
        ├── AdminDashboard.jsx ← Bookings table, stats, CSV export, modal
        └── NotFound.jsx       ← 404 page
```

---

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, stats bar, services, brand story, testimonials, gallery strip, CTA |
| `/services` | Services | Full service cards, why us, academy table, process steps |
| `/portfolio` | Portfolio | Category filter, before/after hover, fullscreen lightbox |
| `/pricing` | Pricing | Tiered packages, à la carte price list, academy course fees |
| `/booking` | Booking | Appointment form with validation, sidebar info, WhatsApp link |
| `/contact` | Contact | Contact cards, message form, FAQ accordion |
| `/admin` | Admin Login | Secure login (Firebase Auth + demo fallback) |
| `/admin/dashboard` | Admin Dashboard | Bookings table, stats, revenue, top services chart |
| `/*` | 404 | Branded not-found page with navigation links |

---

## Quick Start

### 1 — Install dependencies
```bash
npm install
```

### 2 — Configure Firebase
```bash
cp .env.example .env
# Edit .env with your Firebase credentials
```

Get credentials from: **Firebase Console → Project Settings → Your Apps → Web App → SDK config**

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 3 — Enable Firebase services
In **Firebase Console**:
1. **Authentication** → Sign-in method → Email/Password → Enable
2. Create admin user: `admin@lumiere.com` / `admin123` (or your own)
3. **Firestore Database** → Create database → Start in test mode
4. Deploy `firestore.rules` (paste into Rules tab or run `firebase deploy --only firestore:rules`)

### 4 — Run dev server
```bash
npm run dev
# → http://localhost:5173
```

---

## Demo Mode

Works **fully without Firebase**. When Firebase is not configured:

- **Booking form**: saves locally, shows success + toast confirmation
- **Admin dashboard**: displays 6 sample bookings with all features
- **Admin login**: use `admin@lumiere.com` / `admin123`
- All interactions (confirm, cancel, delete, export) work on sample data

---

## Customisation Guide

### Brand & Business Info
- **Name**: Find/replace `Lumière` throughout
- **Phone**: Replace `+91 98765 43210` and `919876543210`
- **Address**: Update in `Footer.jsx`, `Booking.jsx`, `Contact.jsx`
- **Email**: Update in `Footer.jsx`, `Contact.jsx`
- **Social links**: Update Instagram/Facebook URLs in `Footer.jsx`, `Portfolio.jsx`

### Services & Pricing
Edit `src/data/dummyData.js`:
- `services[]` — 4 main service cards (icon, title, description, price, features)
- `portfolioItems[]` — before/after gallery (swap in real photo URLs)
- `testimonials[]` — client reviews
- `serviceOptions[]` — dropdown options in booking form
- `timeSlots[]` — available appointment times

### Colors & Fonts
Edit `tailwind.config.js` → `theme.extend`:
- `colors.gold` — primary accent colour
- `colors.cream` — background tone
- `colors.charcoal` — dark colour
- `fontFamily` — swap Google Fonts in `index.html` + config

---

## Build & Deploy

```bash
npm run build        # outputs to /dist
npm run preview      # preview production build locally
```

### Deploy Options
| Platform | Command |
|---|---|
| **Vercel** | `vercel --prod` or connect GitHub repo |
| **Netlify** | `netlify deploy --prod --dir=dist` |
| **Firebase Hosting** | `firebase deploy --only hosting` |

For Firebase Hosting, add to `firebase.json`:
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{ "source": "**", "destination": "/index.html" }]
  }
}
```

---

## Admin Dashboard Features

- **Stats cards**: Total, Confirmed, Pending, Today's bookings + Estimated revenue
- **Top services bar chart**: Visual breakdown of most-booked services
- **Search**: Live search across name, phone, service
- **Filters**: Status filter (All / Pending / Confirmed / Cancelled)
- **Tabs**: All / Today / Pending quick-switch
- **Actions**: Confirm ✓ · Cancel ✕ · Delete 🗑 · View detail 👁
- **Booking modal**: Full detail view with click-to-call
- **CSV Export**: Download all filtered bookings as `.csv`
- **Sticky header**: Always-visible logout and identity

---

Built with ✦ for Lumière Hair Salon & Academy, Vadodara, Gujarat
