# La Otra Sala - Cultural Coworking Space Website

## 🎨 Overview

A vibrant, modern React website for **La Otra Sala**, Barcelona's premier cultural coworking space where creativity meets community. The site combines artist studios, workshops, events, and traditional coworking in a unique collaborative environment.

## 🚀 Features

### Pages Implemented

1. **Home** (`/`) 
   - Animated hero with rotating words in Italian
   - Statistics showcase (150+ artists, 50+ events/month, 500m² space)
   - Feature cards with hover effects
   - Upcoming events preview
   - Newsletter signup

2. **Events** (`/eventi`)
   - Category filtering system
   - Event cards with date, time, price, and availability
   - Emoji icons for visual appeal
   - Newsletter integration

3. **Programs** (`/programmi`)
   - 4 main programs: Coworking, Artist Residency, Workshops, Event Space
   - Detailed feature lists
   - Animated cards with gradient backgrounds

4. **Pricing** (`/prezzi`)
   - 3 pricing tiers: Explorer, Creator (Popular), Studio
   - Monthly/Yearly toggle with 15% discount
   - Feature comparison
   - Call-to-action buttons

5. **Artists** (`/artisti`)
   - Artist showcase grid
   - Specialty badges
   - Collapsible application form
   - Social links integration

6. **Contact** (`/contatti`)
   - Contact form with type selection
   - Interactive map section
   - Contact information cards
   - FAQ accordion
   - Social media links

### Design Features

- **Color Palette**: Vibrant gradients using coral pink, electric blue, sunny yellow, deep purple, vibrant green, and warm orange
- **Typography**: Bebas Neue (display), DM Sans (body), Playfair Display (accent)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Responsive Design**: Mobile-first approach with hamburger menu
- **Visual Effects**: Animated blobs, floating shapes, gradient overlays

## 🛠️ Technology Stack

- **React** 18.2.0
- **React Router DOM** 6.21.1 - SPA routing
- **Framer Motion** 10.16.16 - Animations
- **Swiper** 11.0.5 - Carousel components
- **React Intersection Observer** 9.5.3 - Scroll-triggered animations

## 📦 Installation

```bash
# Clone the repository
git clone [repository-url]

# Navigate to project directory
cd la-otra-sala

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🚀 Deployment

The project is ready for deployment. After building:

```bash
npm run build
```

The `build` folder contains the optimized production files that can be deployed to:
- Netlify (drag & drop the build folder)
- Vercel (connect GitHub repo)
- GitHub Pages
- Any static hosting service

### Quick Deploy with Serve

```bash
# Install serve globally
npm install -g serve

# Serve the production build
serve -s build
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #FF6B6B;
  --secondary-color: #4ECDC4;
  --accent-color: #FFE66D;
  /* ... */
}
```

### Adding Events

Edit the events array in `src/pages/Events.js`:

```javascript
const events = [
  {
    id: 1,
    title: 'Your Event Title',
    category: 'workshop',
    date: '2024-01-20',
    // ...
  }
];
```

### Modifying Pricing

Update the pricing tiers in `src/pages/Pricing.js`:

```javascript
const pricingTiers = [
  {
    name: 'Explorer',
    monthlyPrice: 29,
    yearlyPrice: 296,
    // ...
  }
];
```

## 📁 Project Structure

```
la-otra-sala/
├── public/
│   └── index.html
├── src/
│   ├── App.js              # Main routing
│   ├── App.css             # Global styles
│   ├── components/
│   │   ├── Navbar.js       # Navigation component
│   │   ├── Navbar.css
│   │   ├── Footer.js       # Footer component
│   │   └── Footer.css
│   └── pages/
│       ├── Home.js         # Homepage
│       ├── Home.css
│       ├── Events.js       # Events page
│       ├── Events.css
│       ├── Programs.js     # Programs page
│       ├── Programs.css
│       ├── Pricing.js      # Pricing page
│       ├── Pricing.css
│       ├── Artists.js      # Artists page
│       ├── Artists.css
│       ├── Contact.js      # Contact page
│       └── Contact.css
├── package.json
└── README.md
```

## 🔧 Development Notes

### Form Handling
Currently, forms are set up with local state management. To connect to a backend:

1. Replace the `handleSubmit` functions with API calls
2. Add proper validation
3. Implement error handling

### Image Assets
The project uses emoji placeholders for images. Replace with actual images by:

1. Add images to `public/images/`
2. Update image paths in components
3. Optimize images for web (WebP format recommended)

### API Integration
To connect with a backend:

1. Install axios: `npm install axios`
2. Create an `api` folder with service files
3. Update components to fetch real data

## 🌟 Features to Add

- [ ] Blog section
- [ ] Member portal
- [ ] Online booking system
- [ ] Payment integration
- [ ] Multi-language support (Italian/English/Spanish/Catalan)
- [ ] Event calendar view
- [ ] Gallery lightbox
- [ ] Virtual tour
- [ ] Member testimonials

## 📝 License

Copyright © 2024 La Otra Sala. All rights reserved.

## 🤝 Contact

**La Otra Sala**
- 📍 Carrer de Villarroel, 45, 08011 Barcelona
- 📧 info@laotrasala.com
- 📱 +34 123 456 789
- 🌐 www.laotrasala.com

---

Built with ❤️ in Barcelona
